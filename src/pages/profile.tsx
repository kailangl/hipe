"use client";

import { useEffect, useState } from "react";
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { useSession } from "next-auth/react";
import { LayoutDashboard, Loader2, Pencil } from "lucide-react";
import { ProfileView } from "@/components/profile-view";
import {
  DEFAULT_EDITOR_STATE,
  loadLocalEditorState,
} from "@/lib/profile-state";
import type { ProfileEditorState } from "@/types";

type ProfileApiPayload = {
  profile: ProfileEditorState;
  isPublic: boolean;
  savedInDb: boolean;
  user?: {
    name?: string | null;
    image?: string | null;
  };
};

export default function ProfilePage() {
  const router = useRouter();
  const { data: session, status: sessionStatus } = useSession();
  const queryUsername =
    typeof router.query.u === "string" ? router.query.u.trim() : "";

  const [profile, setProfile] = useState<ProfileEditorState | null>(null);
  const [fallbackAvatar, setFallbackAvatar] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!router.isReady) return;
    if (!queryUsername && sessionStatus === "loading") return;

    let active = true;

    async function loadProfile() {
      setLoading(true);
      setErrorMessage(null);

      try {
        if (queryUsername) {
          const res = await fetch(
            `/api/profile?username=${encodeURIComponent(queryUsername)}`
          );
          if (!res.ok) {
            const err = await res.json().catch(() => null);
            throw new Error(err?.error || "Perfil não encontrado.");
          }
          const data = (await res.json()) as ProfileApiPayload;
          if (!active) return;
          setProfile(data.profile);
          setFallbackAvatar(data.user?.image ?? null);
          return;
        }

        if (sessionStatus === "authenticated") {
          const res = await fetch("/api/profile");
          if (res.ok) {
            const data = (await res.json()) as ProfileApiPayload;
            if (!active) return;
            if (data.savedInDb) {
              setProfile(data.profile);
              setFallbackAvatar(
                data.user?.image ?? session?.user?.image ?? null
              );
              return;
            }
          }
        }

        // Fallback para rascunho local do editor ou estado padrão
        const local = loadLocalEditorState();
        if (!active) return;
        setProfile(local ?? DEFAULT_EDITOR_STATE);
        setFallbackAvatar(session?.user?.image ?? null);
      } catch (err) {
        if (!active) return;
        setErrorMessage(
          err instanceof Error ? err.message : "Erro ao carregar perfil."
        );
      } finally {
        if (active) setLoading(false);
      }
    }

    loadProfile();
    return () => {
      active = false;
    };
  }, [router.isReady, queryUsername, sessionStatus, session?.user?.image]);

  if (loading) {
    return (
      <>
        <Head>
          <title>Carregando perfil · Hipe</title>
        </Head>
        <div className="flex min-h-screen items-center justify-center bg-background text-foreground">
          <div className="flex items-center gap-2.5 text-sm text-foreground/65">
            <Loader2 className="h-4 w-4 animate-spin text-roxo" />
            Carregando perfil...
          </div>
        </div>
      </>
    );
  }

  if (errorMessage || !profile) {
    return (
      <>
        <Head>
          <title>Perfil não encontrado · Hipe</title>
        </Head>
        <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background px-4 text-center text-foreground">
          <h1 className="text-2xl font-semibold">
            {errorMessage || "Perfil não encontrado"}
          </h1>
          <p className="max-w-sm text-sm text-foreground/65">
            Verifique o link ou crie sua própria página personalizada no editor
            do Hipe.
          </p>
          <Link
            href="/editor"
            className="rounded-2xl bg-roxo px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            Abrir o editor
          </Link>
        </div>
      </>
    );
  }

  const isOwnProfileView = !queryUsername;

  return (
    <>
      <Head>
        <title>
          {profile.displayName} (@{profile.username.replace(/^@/, "")}) · Hipe
        </title>
      </Head>

      <ProfileView state={profile} fallbackAvatarUrl={fallbackAvatar} />

      {isOwnProfileView && (
        <div className="fixed bottom-5 right-5 z-40 flex items-center gap-2">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-zinc-900/85 px-3.5 py-2 text-xs font-medium text-white shadow-lg backdrop-blur-md transition-colors hover:bg-zinc-800"
          >
            <LayoutDashboard className="h-3.5 w-3.5" />
            Painel
          </Link>
          <Link
            href="/editor"
            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-violet-600 via-fuchsia-500 to-orange-500 px-4 py-2 text-xs font-semibold text-white shadow-lg transition-opacity hover:opacity-95"
          >
            <Pencil className="h-3.5 w-3.5" />
            Editar perfil
          </Link>
        </div>
      )}
    </>
  );
}
