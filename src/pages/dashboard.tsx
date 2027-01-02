"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { signIn, signOut, useSession } from "next-auth/react";
import {
  ArrowUpRight,
  BadgeCheck,
  Check,
  CheckCircle2,
  CloudUpload,
  Compass,
  Copy,
  Crown,
  Eye,
  Flame,
  Globe,
  Link2,
  Loader2,
  LogOut,
  MousePointerClick,
  RefreshCw,
  ShieldCheck,
  Sliders,
  Sparkles,
  UserCheck,
  Wand2,
} from "lucide-react";
import {
  ActionButton,
  BadgePill,
  GoogleAuthButton,
  GradientCtaCard,
  PageLayout,
} from "@/components/ui";
import { getShowcaseThemeById } from "@/lib/themes";
import { EDITOR_STORAGE_KEY, loadLocalEditorState } from "@/lib/profile-state";
import type { ProfileEditorState } from "@/types";

type EditorSummary = {
  displayName?: string;
  username?: string;
  biography?: string;
  statusText?: string;
  isVerified?: boolean;
  linksCount?: number;
  hasLocalDraft: boolean;
};

type DbProfileResponse = {
  profile: ProfileEditorState;
  isPublic: boolean;
  updatedAt: string | null;
  savedInDb: boolean;
};

const EMPTY_SUMMARY: EditorSummary = { hasLocalDraft: false };
const emptySubscribe = () => () => {};

let cachedRawEditorState: string | null = null;
let cachedEditorSummary: EditorSummary = EMPTY_SUMMARY;

function getEditorSummarySnapshot(): EditorSummary {
  if (typeof window === "undefined") return EMPTY_SUMMARY;
  try {
    const raw = window.localStorage.getItem(EDITOR_STORAGE_KEY);
    if (!raw) {
      cachedRawEditorState = null;
      cachedEditorSummary = EMPTY_SUMMARY;
      return EMPTY_SUMMARY;
    }
    if (raw === cachedRawEditorState) {
      return cachedEditorSummary;
    }
    const parsed = JSON.parse(raw) as Partial<ProfileEditorState>;
    cachedRawEditorState = raw;
    cachedEditorSummary = {
      displayName: parsed.displayName,
      username: parsed.username,
      biography: parsed.biography,
      statusText: parsed.statusText,
      isVerified: parsed.isVerified,
      linksCount: Array.isArray(parsed.links)
        ? parsed.links.filter((item) => item.blockType !== "header").length
        : undefined,
      hasLocalDraft: true,
    };
    return cachedEditorSummary;
  } catch {
    return EMPTY_SUMMARY;
  }
}

function getServerEditorSummarySnapshot(): EditorSummary {
  return EMPTY_SUMMARY;
}

function GoogleMark({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.47a5.53 5.53 0 0 1-2.4 3.63v3h3.87c2.27-2.09 3.55-5.17 3.55-8.66Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.07 7.94-2.9l-3.87-3c-1.08.72-2.46 1.15-4.07 1.15-3.13 0-5.78-2.11-6.73-4.96H1.27v3.1A12 12 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29a7.2 7.2 0 0 1 0-4.58v-3.1H1.27a12 12 0 0 0 0 10.78l4-3.1Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.76 0 3.34.6 4.58 1.79l3.44-3.44C17.94 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.27 6.61l4 3.1C6.22 6.86 8.87 4.75 12 4.75Z"
      />
    </svg>
  );
}

function PreferenceToggle({
  label,
  description,
  enabled,
  disabled = false,
  onToggle,
}: {
  label: string;
  description: string;
  enabled: boolean;
  disabled?: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-2.5">
      <div className="min-w-0">
        <p className="text-sm font-medium text-foreground">{label}</p>
        <p className="text-xs text-foreground/60">{description}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={enabled}
        disabled={disabled}
        onClick={onToggle}
        className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors disabled:opacity-50 ${
          enabled
            ? "bg-gradient-to-r from-violet-600 via-fuchsia-500 to-orange-500"
            : "bg-foreground/15"
        }`}
      >
        <span
          className={`inline-block h-4 w-4 rounded-full bg-white shadow-sm transition-transform ${
            enabled ? "translate-x-6" : "translate-x-1"
          }`}
        />
      </button>
    </div>
  );
}

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const editorSummary = useSyncExternalStore(
    emptySubscribe,
    getEditorSummarySnapshot,
    getServerEditorSummarySnapshot
  );

  const [demoMode, setDemoMode] = useState(false);
  const [copied, setCopied] = useState(false);
  const [dbData, setDbData] = useState<DbProfileResponse | null>(null);
  const [isPublic, setIsPublic] = useState(true);
  const [showInCommunity, setShowInCommunity] = useState(true);
  const [notifyHypes, setNotifyHypes] = useState(true);
  const [syncState, setSyncState] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [syncError, setSyncError] = useState<string | null>(null);

  const isAuthenticated = status === "authenticated" && Boolean(session?.user);
  const showDashboard = isAuthenticated || demoMode;

  useEffect(() => {
    if (!isAuthenticated) return;

    let active = true;
    fetch("/api/profile")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: DbProfileResponse | null) => {
        if (!active || !data) return;
        setDbData(data);
        setIsPublic(data.isPublic);
      })
      .catch(() => {
        // Mantém fallback local
      });

    return () => {
      active = false;
    };
  }, [isAuthenticated]);

  const userProfile = useMemo(() => {
    const googleName = session?.user?.name ?? "Alex Silva";
    const googleEmail = session?.user?.email ?? "alex.studio@gmail.com";
    const googleImage = session?.user?.image ?? null;

    const fallbackHandle = googleEmail
      .split("@")[0]
      .replace(/[^a-zA-Z0-9._-]/g, "")
      .toLowerCase();

    const dbProfile = dbData?.savedInDb ? dbData.profile : null;

    const displayName =
      dbProfile?.displayName || editorSummary.displayName || googleName;
    const username = (
      dbProfile?.username ||
      editorSummary.username ||
      fallbackHandle ||
      "seuperfil"
    ).replace(/^@/, "");
    const biography =
      dbProfile?.biography ||
      editorSummary.biography ||
      "Criador no Hipe. Personalize sua bio, links e estilo visual no estúdio.";
    const statusText =
      dbProfile?.statusText ||
      editorSummary.statusText ||
      "🟢 Disponível para projetos";
    const linksCount = dbProfile
      ? dbProfile.links.filter((item) => item.blockType !== "header").length
      : (editorSummary.linksCount ?? 4);
    const avatarImage = dbProfile?.avatar.imageUrl || googleImage;

    const initials = displayName
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join("");

    return {
      googleName,
      googleEmail,
      googleImage,
      avatarImage,
      firstName: googleName.split(" ")[0] || "Criador",
      displayName,
      username,
      biography,
      statusText,
      linksCount,
      initials: initials || "HP",
      isVerified: dbProfile?.isVerified ?? editorSummary.isVerified ?? true,
      hasLocalDraft: editorSummary.hasLocalDraft,
      savedInDb: Boolean(dbData?.savedInDb),
      updatedAt: dbData?.updatedAt ?? null,
    };
  }, [session, editorSummary, dbData]);

  const previewTheme = getShowcaseThemeById("cyber");
  const publicUrl = `hipe.app/@${userProfile.username}`;

  const handleCopyUrl = async () => {
    try {
      const origin =
        typeof window !== "undefined" ? window.location.origin : "https://hipe.app";
      await navigator.clipboard.writeText(`${origin}/profile`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSyncDraftToDb = async () => {
    if (!isAuthenticated) {
      signIn("google");
      return;
    }

    const localState = loadLocalEditorState();
    if (!localState) return;

    setSyncState("saving");
    setSyncError(null);
    try {
      const res = await fetch("/api/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ editorState: localState, isPublic }),
      });
      const payload = await res.json();
      if (!res.ok) {
        throw new Error(payload?.error || "Não foi possível sincronizar.");
      }

      setDbData({
        profile: payload.profile,
        isPublic: payload.isPublic,
        updatedAt: payload.updatedAt,
        savedInDb: true,
      });
      setSyncState("saved");
      setTimeout(() => setSyncState("idle"), 2500);
    } catch (err) {
      setSyncState("error");
      setSyncError(
        err instanceof Error ? err.message : "Erro ao salvar no banco."
      );
    }
  };

  const handleTogglePublic = async () => {
    const nextValue = !isPublic;
    setIsPublic(nextValue);

    if (!isAuthenticated) return;
    try {
      await fetch("/api/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isPublic: nextValue }),
      });
    } catch {
      setIsPublic(!nextValue);
    }
  };

  if (status === "loading") {
    return (
      <PageLayout title="Painel" className="space-y-6">
        <div className="h-10 w-64 animate-pulse rounded-2xl bg-foreground/10" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="h-28 animate-pulse rounded-[24px] border border-foreground/10 bg-foreground/[0.04]"
            />
          ))}
        </div>
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="h-80 animate-pulse rounded-[24px] border border-foreground/10 bg-foreground/[0.04] lg:col-span-7" />
          <div className="h-80 animate-pulse rounded-[24px] border border-foreground/10 bg-foreground/[0.04] lg:col-span-5" />
        </div>
      </PageLayout>
    );
  }

  if (!showDashboard) {
    return (
      <PageLayout
        title="Painel"
        description="Acesse seu painel no Hipe para gerenciar seu perfil e sua conta Google."
        maxWidthClass="max-w-3xl"
        className="flex flex-col justify-center py-12"
      >
        <GradientCtaCard
          title="Entre para acessar seu painel"
          description="Conecte sua conta do Google para visualizar seu perfil, salvar alterações no banco de dados e publicar sua página no Hipe."
        >
          <GoogleAuthButton label="Entrar com Google" />
          <ActionButton
            variant="secondary"
            onClick={() => setDemoMode(true)}
            className="min-h-12"
          >
            <Eye className="h-4 w-4" />
            Ver prévia do painel
          </ActionButton>
        </GradientCtaCard>
      </PageLayout>
    );
  }

  const stats = [
    {
      label: "Visualizações",
      value: "1.284",
      hint: "+18% esta semana",
      icon: <Eye className="h-4 w-4" />,
    },
    {
      label: "Cliques nos links",
      value: "412",
      hint: "Taxa de 32%",
      icon: <MousePointerClick className="h-4 w-4" />,
    },
    {
      label: "Hypes recebidos",
      value: "142",
      hint: "Na comunidade",
      icon: <Flame className="h-4 w-4" />,
    },
    {
      label: "Links ativos",
      value: String(userProfile.linksCount),
      hint: userProfile.savedInDb
        ? "Salvo no banco de dados"
        : userProfile.hasLocalDraft
          ? "Rascunho local"
          : "No perfil",
      icon: <Link2 className="h-4 w-4" />,
    },
  ];

  return (
    <PageLayout
      title="Painel"
      description="Gerencie seu perfil, links e status da sua conta Google no Hipe."
      className="space-y-8"
    >
      {/* Banner de modo demonstração */}
      {!isAuthenticated && demoMode && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs text-foreground/85">
          <span className="flex items-center gap-2 font-medium">
            <Sparkles className="h-4 w-4 text-amber-500" />
            Você está vendo uma prévia do painel. Entre com o Google para conectar sua conta real.
          </span>
          <button
            type="button"
            onClick={() => signIn("google")}
            className="rounded-full bg-gradient-to-r from-violet-600 via-fuchsia-500 to-orange-500 px-3.5 py-1.5 font-semibold text-white transition-opacity hover:opacity-90"
          >
            Conectar Google
          </button>
        </div>
      )}

      {/* Cabeçalho do Painel */}
      <section className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div>
          <BadgePill icon={<Sparkles className="h-3.5 w-3.5 text-roxo" />}>
            Painel do Criador
          </BadgePill>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Olá,{" "}
            <span className="bg-gradient-to-r from-violet-600 via-fuchsia-500 to-orange-500 bg-clip-text text-transparent dark:from-violet-400 dark:via-fuchsia-400 dark:to-amber-400">
              {userProfile.firstName}
            </span>
          </h1>
          <p className="mt-1.5 text-sm text-foreground/65">
            Acompanhe seu perfil público, status da conta Google e sincronização do estúdio.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleCopyUrl}
            className="inline-flex min-h-11 items-center gap-2 rounded-2xl border border-foreground/15 bg-foreground/[0.03] px-4 py-2.5 text-xs font-medium text-foreground/80 transition-colors hover:bg-foreground/[0.08]"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-emerald-500" />
            ) : (
              <Copy className="h-3.5 w-3.5 text-foreground/60" />
            )}
            <span>{copied ? "Link copiado!" : publicUrl}</span>
          </button>

          <ActionButton href="/profile" variant="secondary">
            Ver perfil
            <ArrowUpRight className="h-4 w-4" />
          </ActionButton>

          <ActionButton href="/editor" variant="gradient">
            <Wand2 className="h-4 w-4" />
            Abrir editor
          </ActionButton>
        </div>
      </section>

      {/* Cards de Métricas */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col justify-between gap-3 rounded-[24px] border border-foreground/10 bg-foreground/[0.03] p-5 transition-colors hover:border-foreground/20"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-foreground/60">
                {stat.label}
              </span>
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-roxo/10 text-roxo">
                {stat.icon}
              </span>
            </div>
            <div>
              <p className="text-2xl font-bold tracking-tight text-foreground">
                {stat.value}
              </p>
              <p className="mt-0.5 text-xs text-foreground/55">{stat.hint}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Conteúdo Principal */}
      <section className="grid gap-6 lg:grid-cols-12">
        {/* Coluna Esquerda: Meu Perfil + Atalhos */}
        <div className="space-y-6 lg:col-span-7">
          {/* Card Meu Perfil */}
          <div className="overflow-hidden rounded-[26px] border border-foreground/10 bg-foreground/[0.03]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-foreground/10 px-6 py-4">
              <div className="flex items-center gap-2.5">
                <UserCheck className="h-4 w-4 text-roxo" />
                <h2 className="text-base font-semibold">Seu Perfil Público</h2>
              </div>

              <div className="flex items-center gap-2">
                {userProfile.savedInDb && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-violet-500/30 bg-violet-500/10 px-2.5 py-0.5 text-[11px] font-medium text-violet-600 dark:text-violet-300">
                    <CheckCircle2 className="h-3 w-3" />
                    Salvo na nuvem
                  </span>
                )}
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${
                    isPublic
                      ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                      : "border-foreground/15 bg-foreground/5 text-foreground/65"
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      isPublic ? "bg-emerald-500" : "bg-foreground/40"
                    }`}
                  />
                  {isPublic ? "Online" : "Rascunho"}
                </span>
              </div>
            </div>

            <div className="grid gap-6 p-6 sm:grid-cols-12 sm:items-center">
              {/* Mini Preview Visual */}
              <div
                style={previewTheme.shellStyle}
                className={`relative overflow-hidden rounded-2xl border border-white/15 p-5 text-center sm:col-span-5 ${previewTheme.shellClass}`}
              >
                {previewTheme.patternStyle && (
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={previewTheme.patternStyle}
                  />
                )}
                <div className="relative z-10 flex flex-col items-center">
                  {userProfile.avatarImage ? (
                    <img
                      src={userProfile.avatarImage}
                      alt={userProfile.displayName}
                      className="h-14 w-14 rounded-full border-2 border-violet-400 object-cover shadow-md"
                    />
                  ) : (
                    <div
                      className="flex h-14 w-14 items-center justify-center rounded-full text-sm font-bold text-white shadow-md"
                      style={{
                        background: `linear-gradient(135deg, ${previewTheme.accent}, ${previewTheme.secondaryAccent})`,
                      }}
                    >
                      {userProfile.initials}
                    </div>
                  )}

                  <div className="mt-2.5 flex items-center gap-1">
                    <p className="truncate text-sm font-bold">
                      {userProfile.displayName}
                    </p>
                    {userProfile.isVerified && (
                      <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-violet-400" />
                    )}
                  </div>
                  <span className="text-[11px] opacity-65">
                    @{userProfile.username}
                  </span>
                  <span className="mt-2 rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 text-[10px]">
                    {userProfile.statusText}
                  </span>
                </div>
              </div>

              {/* Detalhes do Perfil */}
              <div className="space-y-4 sm:col-span-7">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-foreground/45">
                    Bio atual
                  </p>
                  <p className="mt-1 line-clamp-3 text-sm leading-relaxed text-foreground/75">
                    {userProfile.biography}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 text-xs text-foreground/65">
                  <span className="rounded-lg border border-foreground/10 bg-background/60 px-2.5 py-1">
                    {userProfile.linksCount} links configurados
                  </span>
                  <span className="rounded-lg border border-foreground/10 bg-background/60 px-2.5 py-1">
                    {userProfile.savedInDb
                      ? "Sincronizado no Supabase"
                      : userProfile.hasLocalDraft
                        ? "Rascunho pendente no navegador"
                        : "Usando tema padrão"}
                  </span>
                </div>

                {syncError && (
                  <p className="text-xs text-rose-500">{syncError}</p>
                )}

                <div className="flex flex-wrap gap-2.5 pt-1">
                  <ActionButton
                    href="/editor"
                    variant="primary"
                    className="min-h-10 px-4 text-xs"
                  >
                    <Sliders className="h-3.5 w-3.5" />
                    Personalizar no editor
                  </ActionButton>
                  <ActionButton
                    href="/profile"
                    variant="secondary"
                    className="min-h-10 px-4 text-xs"
                  >
                    <Globe className="h-3.5 w-3.5" />
                    Abrir /profile
                  </ActionButton>
                  {isAuthenticated && userProfile.hasLocalDraft && (
                    <button
                      type="button"
                      onClick={handleSyncDraftToDb}
                      disabled={syncState === "saving"}
                      className="inline-flex min-h-10 items-center gap-1.5 rounded-2xl border border-violet-500/30 bg-violet-500/10 px-3.5 py-2 text-xs font-semibold text-violet-600 transition-colors hover:bg-violet-500/20 disabled:opacity-50 dark:text-violet-300"
                    >
                      {syncState === "saving" ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : syncState === "saved" ? (
                        <Check className="h-3.5 w-3.5 text-emerald-500" />
                      ) : (
                        <CloudUpload className="h-3.5 w-3.5" />
                      )}
                      {syncState === "saving"
                        ? "Salvando..."
                        : syncState === "saved"
                          ? "Salvo!"
                          : "Salvar rascunho no banco"}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Atalhos Rápidos */}
          <div className="grid gap-4 sm:grid-cols-2">
            <Link
              href="/editor"
              className="group flex items-start justify-between gap-4 rounded-[24px] border border-foreground/10 bg-foreground/[0.03] p-5 transition-colors hover:border-violet-500/40"
            >
              <div className="space-y-1.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-500/15 text-violet-500">
                  <Wand2 className="h-4 w-4" />
                </div>
                <h3 className="text-sm font-semibold">Estúdio Visual</h3>
                <p className="text-xs leading-relaxed text-foreground/60">
                  Edite cores, banner, ponto focal, fontes e ordem dos botões.
                </p>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-foreground/40 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
            </Link>

            <Link
              href="/community"
              className="group flex items-start justify-between gap-4 rounded-[24px] border border-foreground/10 bg-foreground/[0.03] p-5 transition-colors hover:border-orange-500/40"
            >
              <div className="space-y-1.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-500/15 text-orange-500">
                  <Compass className="h-4 w-4" />
                </div>
                <h3 className="text-sm font-semibold">Comunidade Hipe</h3>
                <p className="text-xs leading-relaxed text-foreground/60">
                  Veja perfis em alta, vote em estilos e copie presets prontos.
                </p>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-foreground/40 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
            </Link>
          </div>
        </div>

        {/* Coluna Direita: Conta Google + Plano + Preferências */}
        <div className="space-y-6 lg:col-span-5">
          {/* Status da Conta Google */}
          <div className="relative overflow-hidden rounded-[26px] border border-foreground/10 bg-foreground/[0.03] p-6">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-foreground/10 bg-background">
                  <GoogleMark className="h-4 w-4" />
                </div>
                <div>
                  <h2 className="text-base font-semibold">Conta Google</h2>
                  <p className="text-xs text-foreground/55">
                    Autenticação OAuth 2.0
                  </p>
                </div>
              </div>

              <span
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                  isAuthenticated
                    ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                    : "bg-amber-500/15 text-amber-600 dark:text-amber-400"
                }`}
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                {isAuthenticated ? "Conectada" : "Prévia"}
              </span>
            </div>

            <div className="mt-5 flex items-center gap-3.5 rounded-2xl border border-foreground/10 bg-background/60 p-3.5">
              {userProfile.googleImage ? (
                <Image
                  src={userProfile.googleImage}
                  alt={userProfile.googleName}
                  width={44}
                  height={44}
                  className="h-11 w-11 shrink-0 rounded-full object-cover"
                />
              ) : (
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-roxo/20 text-sm font-bold text-roxo">
                  {userProfile.initials}
                </div>
              )}

              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-foreground">
                  {userProfile.googleName}
                </p>
                <p className="truncate text-xs text-foreground/60">
                  {userProfile.googleEmail}
                </p>
              </div>
            </div>

            <div className="mt-4 space-y-2 text-xs text-foreground/70">
              <div className="flex items-center justify-between border-b border-foreground/10 py-2">
                <span className="flex items-center gap-1.5 text-foreground/55">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
                  Status da sessão
                </span>
                <span className="font-medium text-foreground">
                  {isAuthenticated ? "Ativa e verificada" : "Não autenticado"}
                </span>
              </div>
              <div className="flex items-center justify-between py-2">
                <span className="text-foreground/55">Provedor vinculado</span>
                <span className="font-medium text-foreground">Google</span>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => signIn("google")}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-foreground/15 bg-background/70 px-3 py-2 text-xs font-medium text-foreground/85 transition-colors hover:bg-foreground/10"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                {isAuthenticated ? "Trocar conta" : "Conectar conta"}
              </button>

              {isAuthenticated && (
                <button
                  type="button"
                  onClick={() => signOut({ callbackUrl: "/" })}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-rose-500/25 bg-rose-500/10 px-3.5 py-2 text-xs font-medium text-rose-600 transition-colors hover:bg-rose-500/20 dark:text-rose-400"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Sair
                </button>
              )}
            </div>
          </div>

          {/* Card de Plano */}
          <div className="relative overflow-hidden rounded-[26px] bg-gradient-to-r from-violet-600 via-fuchsia-500 to-amber-400 p-[1.5px]">
            <div className="flex items-center justify-between gap-4 rounded-[25px] bg-background p-5">
              <div className="space-y-1">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-600 dark:text-violet-400">
                  <Crown className="h-3.5 w-3.5" />
                  Plano Gratuito
                </span>
                <p className="text-sm font-semibold text-foreground">
                  Desbloqueie domínio próprio e analytics avançado
                </p>
                <p className="text-xs text-foreground/60">
                  Explore os recursos do Hipe Pro quando quiser evoluir.
                </p>
              </div>
              <ActionButton
                href="/planos"
                variant="secondary"
                className="min-h-9 shrink-0 px-3.5 py-1.5 text-xs"
              >
                Ver planos
              </ActionButton>
            </div>
          </div>

          {/* Preferências Rápidas */}
          <div className="rounded-[26px] border border-foreground/10 bg-foreground/[0.03] p-6">
            <h2 className="text-base font-semibold">Preferências rápidas</h2>
            <div className="mt-3 divide-y divide-foreground/10">
              <PreferenceToggle
                label="Perfil público"
                description="Permite que qualquer pessoa acesse seu perfil"
                enabled={isPublic}
                onToggle={handleTogglePublic}
              />
              <PreferenceToggle
                label="Exibir na Comunidade"
                description="Mostra seu perfil no fórum de descoberta"
                enabled={showInCommunity}
                onToggle={() => setShowInCommunity((prev) => !prev)}
              />
              <PreferenceToggle
                label="Notificações de Hypes"
                description="Avise quando alguém votar no seu visual"
                enabled={notifyHypes}
                onToggle={() => setNotifyHypes((prev) => !prev)}
              />
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
