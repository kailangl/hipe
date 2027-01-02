import { createClient } from "@supabase/supabase-js";
import type { ProfileEditorState, ProfileLinkItem } from "@/types";
import { mergeEditorState } from "./profile-state";

export interface StoredThemePayload {
  version?: number;
  isPublic?: boolean;
  updatedAt?: string;
  editorState?: Partial<ProfileEditorState>;
}

export interface NextAuthUserRow {
  id: string;
  name: string | null;
  email: string | null;
  image: string | null;
  theme: StoredThemePayload | Record<string, unknown> | null;
  bio: string | null;
  links: ProfileLinkItem[] | null;
}

export function getSupabaseNextAuthClient() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !key) {
    throw new Error(
      "SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY precisam estar configurados no .env"
    );
  }

  return createClient(url, key, {
    db: { schema: "next_auth" },
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export function serializeProfileForDb(
  state: ProfileEditorState,
  isPublic = true
): {
  bio: string;
  links: ProfileLinkItem[];
  theme: StoredThemePayload;
} {
  const { biography, links, ...visualAndMeta } = state;

  return {
    bio: biography ?? "",
    links: Array.isArray(links) ? links : [],
    theme: {
      version: 4,
      isPublic,
      updatedAt: new Date().toISOString(),
      editorState: visualAndMeta,
    },
  };
}

export function deserializeProfileFromDb(row: NextAuthUserRow): {
  profile: ProfileEditorState;
  isPublic: boolean;
  updatedAt: string | null;
  savedInDb: boolean;
} {
  const rawTheme = row.theme as StoredThemePayload | null;
  const hasStudioState = Boolean(
    rawTheme &&
      typeof rawTheme === "object" &&
      rawTheme.editorState &&
      typeof rawTheme.editorState === "object"
  );

  const fallbackHandle = (row.email?.split("@")[0] ?? row.name ?? "seuperfil")
    .toLowerCase()
    .replace(/[^a-z0-9._-]/g, "");

  if (hasStudioState && rawTheme?.editorState) {
    const profile = mergeEditorState({
      ...rawTheme.editorState,
      biography:
        typeof row.bio === "string"
          ? row.bio
          : rawTheme.editorState.biography,
      links: Array.isArray(row.links) ? row.links : rawTheme.editorState.links,
    });

    return {
      profile,
      isPublic: rawTheme.isPublic ?? true,
      updatedAt: rawTheme.updatedAt ?? null,
      savedInDb: true,
    };
  }

  // Fallback para usuário novo ou formato legado da coluna `theme`
  const profile = mergeEditorState({
    displayName: row.name || undefined,
    username: fallbackHandle || undefined,
    biography: row.bio || undefined,
    avatar: row.image
      ? {
          ...mergeEditorState().avatar,
          imageUrl: row.image,
        }
      : undefined,
    links:
      Array.isArray(row.links) && row.links.length > 0 ? row.links : undefined,
  });

  return {
    profile,
    isPublic: true,
    updatedAt: null,
    savedInDb: false,
  };
}
