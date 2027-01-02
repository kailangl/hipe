import type { NextApiRequest, NextApiResponse } from "next";
import { getServerSession } from "next-auth/next";
import { authOptions } from "./auth/[...nextauth]";
import {
  deserializeProfileFromDb,
  getSupabaseNextAuthClient,
  serializeProfileForDb,
  type NextAuthUserRow,
} from "@/lib/supabase";
import { mergeEditorState } from "@/lib/profile-state";
import type { ProfileEditorState } from "@/types";

export const config = {
  api: {
    bodyParser: {
      sizeLimit: "6mb",
    },
  },
};

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    const supabase = getSupabaseNextAuthClient();

    if (req.method === "GET") {
      const requestedUsername =
        typeof req.query.username === "string"
          ? req.query.username.trim().replace(/^@/, "").toLowerCase()
          : "";

      // Busca pública por ?username=...
      if (requestedUsername) {
        const { data: rows, error } = await supabase
          .from("users")
          .select("id, name, email, image, theme, bio, links")
          .limit(200);

        if (error) {
          return res.status(500).json({ error: error.message });
        }

        const matchedRow = (rows as NextAuthUserRow[] | null)?.find((row) => {
          const parsed = deserializeProfileFromDb(row);
          return (
            parsed.profile.username.trim().replace(/^@/, "").toLowerCase() ===
            requestedUsername
          );
        });

        if (!matchedRow) {
          return res.status(404).json({ error: "Perfil não encontrado" });
        }

        const deserialized = deserializeProfileFromDb(matchedRow);
        if (!deserialized.isPublic) {
          return res.status(403).json({ error: "Este perfil é privado" });
        }

        return res.status(200).json({
          profile: deserialized.profile,
          isPublic: deserialized.isPublic,
          updatedAt: deserialized.updatedAt,
          savedInDb: deserialized.savedInDb,
          user: {
            name: matchedRow.name,
            image: matchedRow.image,
          },
        });
      }

      // Busca do próprio usuário autenticado
      const session = await getServerSession(req, res, authOptions);
      const email = session?.user?.email;

      if (!email) {
        return res.status(401).json({ error: "Não autenticado" });
      }

      const { data: row, error } = await supabase
        .from("users")
        .select("id, name, email, image, theme, bio, links")
        .eq("email", email)
        .maybeSingle();

      if (error) {
        return res.status(500).json({ error: error.message });
      }

      if (!row) {
        return res
          .status(404)
          .json({ error: "Usuário não encontrado no banco de dados" });
      }

      const deserialized = deserializeProfileFromDb(row as NextAuthUserRow);

      return res.status(200).json({
        profile: deserialized.profile,
        isPublic: deserialized.isPublic,
        updatedAt: deserialized.updatedAt,
        savedInDb: deserialized.savedInDb,
        user: {
          name: row.name,
          email: row.email,
          image: row.image,
        },
      });
    }

    if (req.method === "PUT" || req.method === "POST") {
      const session = await getServerSession(req, res, authOptions);
      const email = session?.user?.email;

      if (!email) {
        return res.status(401).json({
          error: "Faça login com o Google para salvar seu perfil no banco.",
        });
      }

      const body = req.body as {
        editorState?: Partial<ProfileEditorState>;
        isPublic?: boolean;
      };

      if (!body || typeof body !== "object") {
        return res.status(400).json({ error: "Payload inválido" });
      }

      // Busca o estado atual para preservar campos caso só `isPublic` seja atualizado
      const { data: existingRow, error: fetchError } = await supabase
        .from("users")
        .select("id, name, email, image, theme, bio, links")
        .eq("email", email)
        .maybeSingle();

      if (fetchError) {
        return res.status(500).json({ error: fetchError.message });
      }

      if (!existingRow) {
        return res
          .status(404)
          .json({ error: "Usuário não encontrado no banco de dados" });
      }

      const current = deserializeProfileFromDb(existingRow as NextAuthUserRow);
      const nextState = body.editorState
        ? mergeEditorState(body.editorState)
        : current.profile;
      const nextIsPublic =
        typeof body.isPublic === "boolean" ? body.isPublic : current.isPublic;

      const serialized = serializeProfileForDb(nextState, nextIsPublic);

      const { error: updateError } = await supabase
        .from("users")
        .update({
          bio: serialized.bio,
          links: serialized.links,
          theme: serialized.theme,
        })
        .eq("id", existingRow.id);

      if (updateError) {
        return res.status(500).json({ error: updateError.message });
      }

      return res.status(200).json({
        ok: true,
        profile: nextState,
        isPublic: nextIsPublic,
        updatedAt: serialized.theme.updatedAt,
      });
    }

    res.setHeader("Allow", ["GET", "PUT", "POST"]);
    return res.status(405).json({ error: "Método não permitido" });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Erro interno ao acessar perfil";
    return res.status(500).json({ error: message });
  }
}
