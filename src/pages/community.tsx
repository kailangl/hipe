"use client";

import { useMemo, useState } from "react";
import Head from "next/head";
import Link from "next/link";
import Header from "@/components/header";
import {
  ArrowUp,
  BadgeCheck,
  ExternalLink,
  MessageSquare,
  Search,
  Sparkles,
  Wand2,
} from "lucide-react";

type ProfileCardItem = {
  id: string;
  displayName: string;
  username: string;
  bio: string;
  status?: string;
  isVerified?: boolean;
  themeLabel: "Cyber Neon" | "Minimal Clean" | "Brutalist Pop" | "Forest Glass";
  layout: "bento" | "grid" | "list";
  tags: string[];
  hypes: number;
  comments: number;
  createdAt: string; // para ordenação simples
  // Estilo visual do mini-preview
  bgStyle: React.CSSProperties;
  textClass: string;
  accent: string;
  secondaryAccent: string;
  cardClass: string;
  radiusClass: string;
  patternStyle?: React.CSSProperties;
  sampleLinks: string[];
};

const MOCK_PROFILES: ProfileCardItem[] = [
  {
    id: "p-1",
    displayName: "Alex Silva",
    username: "alex.studio",
    bio: "Product Designer & Creative Engineer. Construindo interfaces interativas.",
    status: "🟢 Disponível para projetos",
    isVerified: true,
    themeLabel: "Cyber Neon",
    layout: "bento",
    tags: ["Dev", "Design", "Bento"],
    hypes: 142,
    comments: 18,
    createdAt: "2026-12-30",
    bgStyle: {
      background: "linear-gradient(160deg, #09090b 0%, #2e1065 100%)",
    },
    textClass: "text-white",
    accent: "#a855f7",
    secondaryAccent: "#ec4899",
    cardClass: "bg-white/10 border-white/15 backdrop-blur-md",
    radiusClass: "rounded-xl",
    patternStyle: {
      backgroundImage:
        "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
      backgroundSize: "16px 16px",
    },
    sampleLinks: ["Portfólio Interativo", "GitHub", "YouTube"],
  },
  {
    id: "p-2",
    displayName: "Clara Mendes",
    username: "clara.min",
    bio: "Arquitetura minimalista, café preto e cadernos em branco.",
    isVerified: false,
    themeLabel: "Minimal Clean",
    layout: "list",
    tags: ["Minimal", "Portfólio"],
    hypes: 98,
    comments: 9,
    createdAt: "2026-12-29",
    bgStyle: { backgroundColor: "#f4f4f5" },
    textClass: "text-zinc-900",
    accent: "#18181b",
    secondaryAccent: "#52525b",
    cardClass: "bg-white border-zinc-200",
    radiusClass: "rounded-lg",
    sampleLinks: ["Obras Recentes", "Contato", "Behance"],
  },
  {
    id: "p-3",
    displayName: "Café do Centro",
    username: "cafedocentro",
    bio: "Torrefação artesanal e pedidos direto no WhatsApp.",
    status: "☕ Aberto até 20h",
    isVerified: true,
    themeLabel: "Brutalist Pop",
    layout: "grid",
    tags: ["Comércio", "Brutalist"],
    hypes: 121,
    comments: 14,
    createdAt: "2026-12-31",
    bgStyle: { backgroundColor: "#fef3c7" },
    textClass: "text-zinc-900",
    accent: "#f59e0b",
    secondaryAccent: "#ef4444",
    cardClass: "bg-white border-2 border-zinc-900 shadow-[3px_3px_0px_#18181b]",
    radiusClass: "rounded-none",
    patternStyle: {
      backgroundImage: "radial-gradient(rgba(0,0,0,0.12) 1px, transparent 1px)",
      backgroundSize: "14px 14px",
    },
    sampleLinks: ["Cardápio", "WhatsApp", "Localização"],
  },
  {
    id: "p-4",
    displayName: "Léo Duarte",
    username: "leoduarte.dev",
    bio: "Backend em Go, Linux e projetos open-source na madrugada.",
    isVerified: false,
    themeLabel: "Forest Glass",
    layout: "bento",
    tags: ["Dev", "Open Source"],
    hypes: 87,
    comments: 6,
    createdAt: "2026-12-27",
    bgStyle: {
      background: "linear-gradient(160deg, #022c22 0%, #064e3b 100%)",
    },
    textClass: "text-emerald-50",
    accent: "#10b981",
    secondaryAccent: "#34d399",
    cardClass: "bg-white/10 border-white/15 backdrop-blur-md",
    radiusClass: "rounded-xl",
    patternStyle: {
      backgroundImage:
        "radial-gradient(rgba(255,255,255,0.14) 1px, transparent 1px)",
      backgroundSize: "14px 14px",
    },
    sampleLinks: ["Repositórios", "Blog Técnico", "Email"],
  },
];

const THEME_FILTERS = [
  "Todos",
  "Cyber Neon",
  "Minimal Clean",
  "Brutalist Pop",
  "Forest Glass",
] as const;

export default function ExplorarPage() {
  const [search, setSearch] = useState("");
  const [activeTheme, setActiveTheme] =
    useState<(typeof THEME_FILTERS)[number]>("Todos");
  const [sortBy, setSortBy] = useState<"hypes" | "recentes">("hypes");
  const [likedIds, setLikedIds] = useState<string[]>([]);

  const toggleHype = (id: string) => {
    setLikedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filteredProfiles = useMemo(() => {
    const q = search.trim().toLowerCase();

    return MOCK_PROFILES.filter((profile) => {
      const matchesTheme =
        activeTheme === "Todos" || profile.themeLabel === activeTheme;
      const matchesQuery =
        !q ||
        profile.displayName.toLowerCase().includes(q) ||
        profile.username.toLowerCase().includes(q) ||
        profile.tags.some((t) => t.toLowerCase().includes(q));

      return matchesTheme && matchesQuery;
    }).sort((a, b) => {
      if (sortBy === "recentes") {
        return b.createdAt.localeCompare(a.createdAt);
      }
      const aScore = a.hypes + (likedIds.includes(a.id) ? 1 : 0);
      const bScore = b.hypes + (likedIds.includes(b.id) ? 1 : 0);
      return bScore - aScore;
    });
  }, [search, activeTheme, sortBy, likedIds]);

  return (
    <>
      <Head>
        <title>Explorar · Hipe</title>
      </Head>

      <Header />

      <main className="min-h-screen px-4 pb-20 pt-28 font-sans text-foreground sm:pt-32">
        <div className="mx-auto w-full max-w-6xl space-y-8">
          {/* Topo */}
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-foreground/10 bg-foreground/[0.04] px-3 py-1 text-xs font-medium text-foreground/75">
                <Sparkles className="h-3.5 w-3.5 text-roxo" />
                Fórum de Perfis
              </span>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                Explorar perfis
              </h1>
              <p className="mt-1.5 max-w-xl text-sm text-foreground/65">
                Descubra páginas criadas no Hipe, dê seu voto nos melhores
                visuais ou copie o estilo direto para o seu editor.
              </p>
            </div>

            <Link
              href="/editor"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-roxo px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              <Wand2 className="h-4 w-4" />
              Criar o meu
            </Link>
          </div>

          {/* Barra de Busca + Filtros */}
          <div className="flex flex-col gap-3 rounded-[24px] border border-foreground/10 bg-foreground/[0.03] p-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground/45" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Buscar por nome, @username ou tag..."
                  className="w-full rounded-xl border border-foreground/10 bg-background py-2.5 pl-10 pr-4 text-sm outline-none transition-colors focus:border-roxo"
                />
              </div>

              <div className="flex items-center gap-1 self-start rounded-xl border border-foreground/10 bg-background p-1 sm:self-auto">
                <button
                  type="button"
                  onClick={() => setSortBy("hypes")}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                    sortBy === "hypes"
                      ? "bg-roxo text-white"
                      : "text-foreground/65 hover:text-foreground"
                  }`}
                >
                  Em alta
                </button>
                <button
                  type="button"
                  onClick={() => setSortBy("recentes")}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                    sortBy === "recentes"
                      ? "bg-roxo text-white"
                      : "text-foreground/65 hover:text-foreground"
                  }`}
                >
                  Recentes
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {THEME_FILTERS.map((theme) => {
                const active = activeTheme === theme;
                return (
                  <button
                    key={theme}
                    type="button"
                    onClick={() => setActiveTheme(theme)}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? "border-roxo bg-roxo/15 text-roxo dark:text-white"
                        : "border-foreground/10 bg-background/60 text-foreground/65 hover:border-foreground/25 hover:text-foreground"
                    }`}
                  >
                    {theme}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Grid de Perfis */}
          {filteredProfiles.length === 0 ? (
            <div className="rounded-[24px] border border-dashed border-foreground/15 py-16 text-center text-sm text-foreground/55">
              Nenhum perfil encontrado com esse filtro.
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProfiles.map((profile) => {
                const isHyped = likedIds.includes(profile.id);
                const totalHypes = profile.hypes + (isHyped ? 1 : 0);

                return (
                  <article
                    key={profile.id}
                    className="group flex flex-col overflow-hidden rounded-[24px] border border-foreground/10 bg-foreground/[0.03] transition-all hover:border-foreground/20"
                  >
                    {/* Mini Preview do Perfil */}
                    <div
                      style={profile.bgStyle}
                      className={`relative flex flex-col items-center p-5 text-center ${profile.textClass}`}
                    >
                      {profile.patternStyle && (
                        <div
                          className="pointer-events-none absolute inset-0"
                          style={profile.patternStyle}
                        />
                      )}

                      <div className="relative z-10 flex w-full flex-col items-center">
                        <div
                          className="flex h-12 w-12 items-center justify-center rounded-full text-sm font-bold text-white shadow-md"
                          style={{
                            background: `linear-gradient(135deg, ${profile.accent}, ${profile.secondaryAccent})`,
                          }}
                        >
                          {profile.displayName.slice(0, 2).toUpperCase()}
                        </div>

                        <div className="mt-2.5 flex items-center gap-1">
                          <h2 className="text-sm font-bold">
                            {profile.displayName}
                          </h2>
                          {profile.isVerified && (
                            <BadgeCheck
                              className="h-3.5 w-3.5 shrink-0"
                              style={{ color: profile.accent }}
                            />
                          )}
                        </div>
                        <span className="text-[11px] opacity-65">
                          @{profile.username}
                        </span>

                        {profile.status && (
                          <span className="mt-2 rounded-full border border-current/15 bg-black/15 px-2.5 py-0.5 text-[10px]">
                            {profile.status}
                          </span>
                        )}

                        <p className="mt-2 line-clamp-2 max-w-[240px] text-[11px] opacity-80">
                          {profile.bio}
                        </p>

                        {/* Prévia dos links */}
                        <div
                          className={`mt-3.5 w-full gap-1.5 ${
                            profile.layout === "list"
                              ? "flex flex-col"
                              : "grid grid-cols-2"
                          }`}
                        >
                          {profile.sampleLinks.map((label, idx) => (
                            <div
                              key={label}
                              className={`${profile.radiusClass} ${profile.cardClass} ${
                                profile.layout === "bento" && idx === 0
                                  ? "col-span-2"
                                  : ""
                              } truncate border px-2.5 py-1.5 text-[10px] font-semibold`}
                            >
                              {label}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Rodapé de Fórum (Votos, Comentários, Ações) */}
                    <div className="flex flex-1 flex-col justify-between gap-3 p-4">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="rounded-md bg-roxo/10 px-2 py-0.5 text-[10px] font-semibold text-roxo dark:bg-roxo/20 dark:text-purple-300">
                          {profile.themeLabel}
                        </span>
                        {profile.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md bg-foreground/[0.06] px-2 py-0.5 text-[10px] text-foreground/65"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center justify-between border-t border-foreground/10 pt-3">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => toggleHype(profile.id)}
                            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-semibold transition-colors ${
                              isHyped
                                ? "border-roxo bg-roxo text-white"
                                : "border-foreground/15 text-foreground/75 hover:border-roxo/50 hover:text-foreground"
                            }`}
                          >
                            <ArrowUp className="h-3.5 w-3.5" />
                            {totalHypes}
                          </button>

                          <Link
                            href={`/${profile.username}#comentarios`}
                            className="inline-flex items-center gap-1 rounded-full border border-foreground/10 px-2.5 py-1 text-xs text-foreground/65 transition-colors hover:bg-foreground/5 hover:text-foreground"
                          >
                            <MessageSquare className="h-3.5 w-3.5" />
                            {profile.comments}
                          </Link>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <Link
                            href={`/editor?preset=${encodeURIComponent(profile.themeLabel)}`}
                            className="rounded-full border border-foreground/15 px-2.5 py-1 text-[11px] font-medium text-foreground/80 transition-colors hover:border-roxo hover:text-roxo"
                          >
                            Usar estilo
                          </Link>
                          <Link
                            href={`/${profile.username}`}
                            title="Ver perfil"
                            className="flex h-7 w-7 items-center justify-center rounded-full border border-foreground/10 text-foreground/65 transition-colors hover:bg-foreground/10 hover:text-foreground"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </main>
    </>
  );
}