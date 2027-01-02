"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowUp,
  BadgeCheck,
  ExternalLink,
  MessageSquare,
  Search,
  Sparkles,
  Wand2,
} from "lucide-react";
import {
  ActionButton,
  BadgePill,
  PageLayout,
  SegmentedControl,
} from "@/components/ui";
import {
  THEME_FILTER_OPTIONS,
  getShowcaseThemeByLabel,
  type ShowcaseLayout,
  type ShowcaseThemeLabel,
  type ThemeFilterOption,
} from "@/lib/themes";

type SortMode = "hypes" | "recentes";

type ProfileCardItem = {
  id: string;
  displayName: string;
  username: string;
  bio: string;
  status?: string;
  isVerified?: boolean;
  themeLabel: ShowcaseThemeLabel;
  layout: ShowcaseLayout;
  tags: string[];
  hypes: number;
  comments: number;
  createdAt: string;
  sampleLinks: string[];
};

const SORT_OPTIONS = [
  { id: "hypes", label: "Em alta" },
  { id: "recentes", label: "Recentes" },
] as const;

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
    sampleLinks: ["Repositórios", "Blog Técnico", "Email"],
  },
];

function CommunityProfileCard({
  profile,
  isHyped,
  onToggleHype,
}: {
  profile: ProfileCardItem;
  isHyped: boolean;
  onToggleHype: (id: string) => void;
}) {
  const theme = getShowcaseThemeByLabel(profile.themeLabel);
  const totalHypes = profile.hypes + (isHyped ? 1 : 0);

  return (
    <article className="group flex flex-col overflow-hidden rounded-[24px] border border-foreground/10 bg-foreground/[0.03] transition-all hover:border-foreground/20">
      {/* Mini Preview do Perfil */}
      <div
        style={theme.shellStyle}
        className={`relative flex flex-col items-center p-5 text-center ${theme.shellClass}`}
      >
        {theme.patternStyle && (
          <div
            className="pointer-events-none absolute inset-0"
            style={theme.patternStyle}
          />
        )}

        <div className="relative z-10 flex w-full flex-col items-center">
          <div
            className="flex h-12 w-12 items-center justify-center rounded-full text-sm font-bold text-white shadow-md"
            style={{
              background: `linear-gradient(135deg, ${theme.accent}, ${theme.secondaryAccent})`,
            }}
          >
            {profile.displayName.slice(0, 2).toUpperCase()}
          </div>

          <div className="mt-2.5 flex items-center gap-1">
            <h2 className="text-sm font-bold">{profile.displayName}</h2>
            {profile.isVerified && (
              <BadgeCheck
                className="h-3.5 w-3.5 shrink-0"
                style={{ color: theme.accent }}
              />
            )}
          </div>

          <span className="text-[11px] opacity-65">@{profile.username}</span>

          {profile.status && (
            <span className="mt-2 rounded-full border border-current/15 bg-black/15 px-2.5 py-0.5 text-[10px]">
              {profile.status}
            </span>
          )}

          <p className="mt-2 line-clamp-2 max-w-[240px] text-[11px] opacity-80">
            {profile.bio}
          </p>

          <div
            className={`mt-3.5 w-full gap-1.5 ${
              profile.layout === "list" ? "flex flex-col" : "grid grid-cols-2"
            }`}
          >
            {profile.sampleLinks.map((label, idx) => (
              <div
                key={label}
                className={`${theme.compactRadiusClass} ${theme.cardClass} ${
                  profile.layout === "bento" && idx === 0 ? "col-span-2" : ""
                } truncate border px-2.5 py-1.5 text-[10px] font-semibold`}
              >
                {label}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Rodapé do Card */}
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
              onClick={() => onToggleHype(profile.id)}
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
}

export default function CommunityPage() {
  const [search, setSearch] = useState("");
  const [activeTheme, setActiveTheme] = useState<ThemeFilterOption>("Todos");
  const [sortBy, setSortBy] = useState<SortMode>("hypes");
  const [likedIds, setLikedIds] = useState<string[]>([]);

  const toggleHype = (id: string) => {
    setLikedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filteredProfiles = useMemo(() => {
    const query = search.trim().toLowerCase();

    return MOCK_PROFILES.filter((profile) => {
      const matchesTheme =
        activeTheme === "Todos" || profile.themeLabel === activeTheme;
      const matchesQuery =
        !query ||
        profile.displayName.toLowerCase().includes(query) ||
        profile.username.toLowerCase().includes(query) ||
        profile.tags.some((tag) => tag.toLowerCase().includes(query));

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
    <PageLayout
      title="Comunidade"
      description="Descubra páginas criadas no Hipe, vote nos melhores visuais e aplique estilos direto no seu editor."
      className="space-y-8"
    >
      {/* Topo */}
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <BadgePill icon={<Sparkles className="h-3.5 w-3.5 text-roxo" />}>
            Fórum de Perfis
          </BadgePill>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Explorar perfis
          </h1>
          <p className="mt-1.5 max-w-xl text-sm text-foreground/65">
            Descubra páginas criadas no Hipe, dê seu voto nos melhores visuais
            ou copie o estilo direto para o seu editor.
          </p>
        </div>

        <ActionButton href="/editor" variant="primary">
          <Wand2 className="h-4 w-4" />
          Criar o meu
        </ActionButton>
      </div>

      {/* Busca e Filtros */}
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

          <SegmentedControl
            options={SORT_OPTIONS}
            value={sortBy}
            onChange={setSortBy}
            rounded="xl"
            className="self-start bg-background sm:self-auto"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {THEME_FILTER_OPTIONS.map((themeOption) => {
            const active = activeTheme === themeOption;
            return (
              <button
                key={themeOption}
                type="button"
                onClick={() => setActiveTheme(themeOption)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "border-roxo bg-roxo/15 text-roxo dark:text-white"
                    : "border-foreground/10 bg-background/60 text-foreground/65 hover:border-foreground/25 hover:text-foreground"
                }`}
              >
                {themeOption}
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
          {filteredProfiles.map((profile) => (
            <CommunityProfileCard
              key={profile.id}
              profile={profile}
              isHyped={likedIds.includes(profile.id)}
              onToggleHype={toggleHype}
            />
          ))}
        </div>
      )}
    </PageLayout>
  );
}
