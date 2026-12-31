"use client";

import { useState } from "react";
import Link from "next/link";
import { signIn } from "next-auth/react";
import Header from "@/components/header";
import  Image from "next/image";
import {
  BadgeCheck,
  Briefcase,
  Code2,
  ExternalLink,
  Globe,
  Layers,
  LayoutGrid,
  Mail,
  Music,
  Palette,
  Sliders,
  Sparkles,
  Wand2,
  History,
  ArrowRight,
  Crosshair,
} from "lucide-react";

type ShowcaseLayout = "bento" | "list" | "grid";

type ShowcaseTheme = {
  id: string;
  label: string;
  subtitle: string;
  previewBg: string;
  shellClass: string;
  shellStyle: React.CSSProperties;
  patternStyle?: React.CSSProperties;
  accent: string;
  secondaryAccent: string;
  isNameGradient: boolean;
  hasAmbientGlow: boolean;
  cardClass: string;
  radiusClass: string;
  highlightShadow?: string;
  isLight?: boolean;
};

const SHOWCASE_THEMES: ShowcaseTheme[] = [
  {
    id: "cyber",
    label: "Cyber Neon",
    subtitle: "Glass + Glow + Grid",
    previewBg: "linear-gradient(135deg, #09090b, #4c1d95)",
    shellClass: "text-white",
    shellStyle: {
      background: "linear-gradient(160deg, #09090b 0%, #2e1065 100%)",
    },
    patternStyle: {
      backgroundImage:
        "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
      backgroundSize: "18px 18px",
    },
    accent: "#a855f7",
    secondaryAccent: "#ec4899",
    isNameGradient: true,
    hasAmbientGlow: true,
    cardClass: "bg-white/10 border-white/15 backdrop-blur-md shadow-md",
    radiusClass: "rounded-2xl",
    highlightShadow: "0 0 18px rgba(168,85,247,0.45)",
  },
  {
    id: "minimal",
    label: "Minimal Clean",
    subtitle: "Sólido + Claro",
    previewBg: "#f4f4f5",
    shellClass: "bg-zinc-100 text-zinc-900",
    shellStyle: {},
    accent: "#18181b",
    secondaryAccent: "#52525b",
    isNameGradient: false,
    hasAmbientGlow: false,
    cardClass: "bg-white border-zinc-200 shadow-sm",
    radiusClass: "rounded-xl",
    isLight: true,
  },
  {
    id: "brutal",
    label: "Brutalist Pop",
    subtitle: "Borda Dura + Sombra",
    previewBg: "#fef3c7",
    shellClass: "text-zinc-900",
    shellStyle: {
      backgroundColor: "#fef3c7",
    },
    patternStyle: {
      backgroundImage: "radial-gradient(rgba(0,0,0,0.12) 1px, transparent 1px)",
      backgroundSize: "14px 14px",
    },
    accent: "#f59e0b",
    secondaryAccent: "#ef4444",
    isNameGradient: false,
    hasAmbientGlow: false,
    cardClass:
      "bg-white border-2 border-zinc-900 shadow-[4px_4px_0px_#18181b]",
    radiusClass: "rounded-none",
    isLight: true,
  },
  {
    id: "emerald",
    label: "Forest Glass",
    subtitle: "Degradê + Pontos",
    previewBg: "linear-gradient(135deg, #022c22, #065f46)",
    shellClass: "text-emerald-50",
    shellStyle: {
      background: "linear-gradient(160deg, #022c22 0%, #064e3b 100%)",
    },
    patternStyle: {
      backgroundImage:
        "radial-gradient(rgba(255,255,255,0.14) 1px, transparent 1px)",
      backgroundSize: "15px 15px",
    },
    accent: "#10b981",
    secondaryAccent: "#34d399",
    isNameGradient: true,
    hasAmbientGlow: true,
    cardClass: "bg-white/10 border-white/15 backdrop-blur-md shadow-md",
    radiusClass: "rounded-2xl",
    highlightShadow: "0 0 18px rgba(16,185,129,0.4)",
  },
];

const SHOWCASE_FEATURES = [
  {
    icon: <Wand2 className="h-5 w-5 text-roxo" />,
    title: "Temas prontos em 1 clique",
    description:
      "Alterne entre Cyber Neon, Minimal Clean, Brutalist Pop e Forest Glass ou crie seu próprio degradê, ângulo, textura e luz ambiente.",
  },
  {
    icon: <LayoutGrid className="h-5 w-5 text-roxo" />,
    title: "Bento, Grid ou Lista",
    description:
      "Estruture sua página do jeito que faz sentido pro seu conteúdo, com largura total por botão, divisores de seção e arrastar para reordenar.",
  },
  {
    icon: <Crosshair className="h-5 w-5 text-roxo" />,
    title: "Engine de imagem completa",
    description:
      "Banner no topo, em card flutuante ou fundo total. Ajuste ponto focal arrastando, zoom, rotação, brilho, contraste, saturação e desfoque.",
  },
  {
    icon: <Sliders className="h-5 w-5 text-roxo" />,
    title: "Cada botão sob medida",
    description:
      "Cor de fundo, texto e borda individuais, subtítulo, badge de destaque (NOVO, LIVE), alinhamento e animações de pulso, brilho ou flutuar.",
  },
  {
    icon: <Layers className="h-5 w-5 text-roxo" />,
    title: "Preview em tempo real",
    description:
      "Veja cada mudança instantaneamente no modo Mobile e Desktop enquanto edita, com suporte a Markdown na bio e ícones rápidos.",
  },
  {
    icon: <History className="h-5 w-5 text-roxo" />,
    title: "Desfazer, refazer e backup",
    description:
      "Histórico de alterações com auto-save local, além de exportar e importar toda a configuração do seu perfil em JSON.",
  },
];

function GoogleButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={() => signIn("google")}
      className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-roxo px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-roxo/40 sm:w-auto"
    >
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
        <path
          fill="#ffffff"
          d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.47a5.53 5.53 0 0 1-2.4 3.63v3h3.87c2.27-2.09 3.55-5.17 3.55-8.66Z"
        />
        <path
          fill="#ffffff"
          d="M12 24c3.24 0 5.95-1.07 7.94-2.9l-3.87-3c-1.08.72-2.46 1.15-4.07 1.15-3.13 0-5.78-2.11-6.73-4.96H1.27v3.1A12 12 0 0 0 12 24Z"
        />
        <path
          fill="#ffffff"
          d="M5.27 14.29a7.2 7.2 0 0 1 0-4.58v-3.1H1.27a12 12 0 0 0 0 10.78l4-3.1Z"
        />
        <path
          fill="#ffffff"
          d="M12 4.75c1.76 0 3.34.6 4.58 1.79l3.44-3.44C17.94 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.27 6.61l4 3.1C6.22 6.86 8.87 4.75 12 4.75Z"
        />
      </svg>
      {label}
    </button>
  );
}

export default function Home() {
  const [selectedThemeId, setSelectedThemeId] = useState("cyber");
  const [layout, setLayout] = useState<ShowcaseLayout>("bento");

  const theme =
    SHOWCASE_THEMES.find((item) => item.id === selectedThemeId) ??
    SHOWCASE_THEMES[0];

  return (
    <>
      <Header />

      <div className="min-h-screen font-sans text-foreground">
        {/* HERO SECTION */}
        <section className="mx-auto grid w-full max-w-6xl gap-12 px-4 pb-16 pt-28 sm:pt-32 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* LEFT: COPY + THEME & LAYOUT SWITCHER */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-foreground/10 bg-foreground/[0.04] px-3 py-1 text-xs font-medium text-foreground/80">
              <Sparkles className="h-3.5 w-3.5 text-roxo" />
              Editor visual completo em tempo real
            </div>

            <h1 className="mt-5 text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
              Não é só uma lista de links.{" "}
              <span className="text-roxo">É o seu estúdio.</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-7 text-foreground/70">
              Monte uma página com a sua cara usando Bento Grid, temas prontos,
              controle de ponto focal e filtros em imagens, seções, badges e
              efeitos visuais   tudo ao vivo no editor do Hipe.
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <GoogleButton label="Começar com Google" />
              <Link
                href="/editor"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl border border-foreground/15 bg-foreground/[0.03] px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-foreground/[0.08]"
              >
                Abrir o editor
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* SHOWCASE CONTROLS (PREVIEW DO QUE O EDITOR FAZ) */}
            <div className="mt-10 space-y-4 rounded-[24px] border border-foreground/10 bg-foreground/[0.035] p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-foreground/50">
                  Teste estilos do editor
                </span>

                {/* Layout switcher */}
                <div className="flex items-center gap-1 rounded-full border border-foreground/10 bg-background/70 p-1">
                  {(
                    [
                      { id: "bento", label: "Bento" },
                      { id: "grid", label: "Grid" },
                      { id: "list", label: "Lista" },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setLayout(opt.id)}
                      className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                        layout === opt.id
                          ? "bg-roxo text-white"
                          : "text-foreground/65 hover:text-foreground"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Theme presets */}
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {SHOWCASE_THEMES.map((item) => {
                  const active = item.id === theme.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedThemeId(item.id)}
                      className={`rounded-2xl border p-2.5 text-left transition-all ${
                        active
                          ? "border-roxo bg-roxo/10 ring-1 ring-roxo/30"
                          : "border-foreground/10 bg-background/50 hover:border-foreground/25"
                      }`}
                    >
                      <div
                        className="h-8 w-full rounded-xl border border-black/10"
                        style={{ background: item.previewBg }}
                      />
                      <p className="mt-2 truncate text-xs font-semibold text-foreground">
                        {item.label}
                      </p>
                      <p className="truncate text-[10px] text-foreground/55">
                        {item.subtitle}
                      </p>
                    </button>
                  );
                })}
              </div>

              <p className="flex items-center gap-1.5 text-xs text-foreground/55">
                <Palette className="h-3.5 w-3.5 text-roxo" />
                Isso é só 4 presets. Dentro do editor você personaliza cada cor,
                sombra, fonte, imagem e botão.
              </p>
            </div>
          </div>

          {/* RIGHT: LIVE PHONE SHOWCASE */}
          <div className="flex justify-center lg:col-span-5">
            <div
              style={theme.shellStyle}
              className={`relative w-full max-w-[330px] overflow-hidden rounded-[2.5rem] border-[6px] border-zinc-800 shadow-[0_30px_70px_-20px_rgba(0,0,0,0.45)] transition-all duration-300 ${theme.shellClass}`}
            >
              {/* Ambient glow */}
              {theme.hasAmbientGlow && (
                <>
                  <div
                    className="pointer-events-none absolute -left-16 -top-16 h-48 w-48 rounded-full opacity-30 blur-3xl transition-colors duration-300"
                    style={{ backgroundColor: theme.accent }}
                  />
                  <div
                    className="pointer-events-none absolute -bottom-20 -right-16 h-52 w-52 rounded-full opacity-25 blur-3xl transition-colors duration-300"
                    style={{ backgroundColor: theme.secondaryAccent }}
                  />
                </>
              )}

              {/* Texture overlay */}
              {theme.patternStyle && (
                <div
                  className="pointer-events-none absolute inset-0"
                  style={theme.patternStyle}
                />
              )}

              {/* Banner */}
              <div className="relative z-10 h-28 w-full overflow-hidden">
                <img
                  src="https://picsum.photos/seed/hipe-banner/600/240"
                  alt=""
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-black/25" />
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-14"
                  style={{
                    background: `linear-gradient(to top, ${
                      theme.isLight
                        ? theme.id === "brutal"
                          ? "#fef3c7"
                          : "#f4f4f5"
                        : theme.id === "emerald"
                          ? "#022c22"
                          : "#09090b"
                    }, transparent)`,
                  }}
                />
              </div>

              {/* Profile Content */}
              <div className="relative z-10 -mt-11 px-5 pb-7">
                <div className="flex flex-col items-center text-center">
                  {/* Avatar */}
                  <div
                    className="flex h-20 w-20 items-center justify-center rounded-full border-4 bg-zinc-800 text-lg font-bold text-white shadow-lg"
                    style={{
                      borderColor: theme.isLight
                        ? theme.id === "brutal"
                          ? "#fef3c7"
                          : "#f4f4f5"
                        : "#09090b",
                      boxShadow: `0 0 0 2px ${theme.accent}`,
                      background: `linear-gradient(135deg, ${theme.accent}, ${theme.secondaryAccent})`,
                    }}
                  >
                    AS
                  </div>

                  <div className="mt-2.5 flex items-center gap-1.5">
                    <p
                      className={`text-lg font-bold ${
                        theme.isNameGradient
                          ? "bg-clip-text text-transparent"
                          : ""
                      }`}
                      style={
                        theme.isNameGradient
                          ? {
                              backgroundImage: `linear-gradient(90deg, ${theme.accent}, ${theme.secondaryAccent})`,
                            }
                          : undefined
                      }
                    >
                      Alex Silva
                    </p>
                    <BadgeCheck
                      className="h-4 w-4 shrink-0"
                      style={{ color: theme.accent }}
                    />
                  </div>

                  <span className="text-xs opacity-60">@alex.studio</span>

                  <span
                    className={`mt-2 rounded-full border px-2.5 py-0.5 text-[10px] font-medium ${
                      theme.isLight
                        ? "border-black/10 bg-black/5"
                        : "border-white/15 bg-white/10 backdrop-blur-sm"
                    }`}
                  >
                    🟢 Disponível para projetos
                  </span>

                  <p className="mt-2 max-w-[230px] text-[11px] leading-relaxed opacity-80">
                    Product Designer & Creative Engineer. Construindo interfaces
                    interativas.
                  </p>

                  {/* Quick social icons */}
                  <div className="mt-3 flex items-center gap-2">
                    {[
                      { icon: <Code2 size={13} />, key: "gh" },
                      { icon: <Globe size={13} />, key: "web" },
                      { icon: <Mail size={13} />, key: "mail" },
                    ].map((s) => (
                      <div
                        key={s.key}
                        className={`flex h-7 w-7 items-center justify-center rounded-full border ${
                          theme.isLight
                            ? "border-black/10 bg-black/5"
                            : "border-white/15 bg-white/10"
                        }`}
                      >
                        {s.icon}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Links Showcase */}
                <div
                  className={`mt-5 gap-2.5 ${
                    layout === "list" ? "flex flex-col" : "grid grid-cols-2"
                  }`}
                >
                  {/* Hero card */}
                  <div
                    className={`${theme.radiusClass} ${
                      layout !== "list" ? "col-span-2" : ""
                    } flex items-center justify-between gap-2 border border-transparent px-3.5 py-3 text-white transition-all duration-300`}
                    style={{
                      backgroundColor: theme.accent,
                      boxShadow: theme.highlightShadow,
                    }}
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <Briefcase size={14} className="shrink-0" />
                      <div className="min-w-0 text-left">
                        <div className="flex items-center gap-1.5">
                          <span className="truncate text-xs font-semibold">
                            Portfólio Interativo
                          </span>
                          <span className="rounded-full bg-black/25 px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wider">
                            NOVO
                          </span>
                        </div>
                        <p className="truncate text-[10px] opacity-80">
                          Projetos recentes e estudos
                        </p>
                      </div>
                    </div>
                    <ExternalLink size={12} className="shrink-0 opacity-75" />
                  </div>

                  {/* Section header */}
                  <div
                    className={`${
                      layout !== "list" ? "col-span-2" : ""
                    } flex items-center gap-2 pt-1 opacity-60`}
                  >
                    <span className="text-[9px] font-bold uppercase tracking-widest">
                      Redes & Contato
                    </span>
                    <div className="h-px flex-1 bg-current opacity-25" />
                  </div>

                  {/* GitHub */}
                  <div
                    className={`${theme.radiusClass} ${theme.cardClass} flex items-center justify-between gap-2 border px-3 py-2.5 text-xs font-semibold transition-all duration-300`}
                  >
                    <span className="flex items-center gap-2 truncate">
                      <Code2 size={13} className="shrink-0 opacity-80" />
                      GitHub
                    </span>
                    <ExternalLink size={11} className="shrink-0 opacity-50" />
                  </div>

                  {/* YouTube */}
                  <div
                    className={`${theme.radiusClass} ${theme.cardClass} flex items-center justify-between gap-2 border px-3 py-2.5 text-xs font-semibold transition-all duration-300`}
                  >
                    <span className="flex items-center gap-2 truncate">
                      <Music size={13} className="shrink-0 opacity-80" />
                      YouTube
                    </span>
                    <ExternalLink size={11} className="shrink-0 opacity-50" />
                  </div>

                  {/* Full width contact */}
                  <div
                    className={`${theme.radiusClass} ${theme.cardClass} ${
                      layout !== "list" ? "col-span-2" : ""
                    } flex items-center justify-between gap-2 border px-3.5 py-2.5 text-xs font-semibold transition-all duration-300`}
                  >
                    <span className="flex items-center gap-2 truncate">
                      <Mail size={13} className="shrink-0 opacity-80" />
                      Contato Comercial
                    </span>
                    <ExternalLink size={11} className="shrink-0 opacity-50" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURES SECTION */}
        <section className="mx-auto w-full max-w-6xl px-4 py-16">
          <div className="mb-10 max-w-xl">
            
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-roxo">
              Tudo dentro do editor
            </p>
            <h2 className="mt-2 text-2xl font-semibold sm:text-3xl">
              Personalização de verdade, sem escrever uma linha de código.
            </h2>
            <Image
           
            src="/gif.gif"
            alt="Logo do Hipe"
            width={1000}
            height={1000}
          
          />
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SHOWCASE_FEATURES.map((feat) => (
              <div
                key={feat.title}
                className="flex flex-col gap-3 rounded-3xl border border-foreground/10 ] p-5 transition-colors hover:border-foreground/20 "
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-roxo/10">
                  {feat.icon}
                </div>
                <h3 className="font-semibold text-foreground">
                  {feat.title}
                </h3>
                <p className="text-sm leading-relaxed text-foreground/65">
                  {feat.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="mx-auto w-full max-w-4xl px-4 pb-20 pt-4">
          <div className="overflow-hidden rounded-[28px] bg-gradient-to-r from-violet-600 via-fuchsia-500 to-amber-400 p-[1.5px]">
            <div className="flex flex-col items-center gap-4 rounded-[27px] bg-background px-6 py-12 text-center">
              <h2 className="text-2xl font-semibold sm:text-3xl">
                Seu Hipe está a um clique de existir
              </h2>
              <p className="max-w-md text-sm text-foreground/70">
                Entre com sua conta do Google e abra o estúdio completo para
                montar e personalizar sua página.
              </p>
              <GoogleButton label="Continuar com Google" />
            </div>
          </div>
        </section>

        <footer className="border-t border-foreground/10 py-8 text-center text-xs text-foreground/50">
          © {new Date().getFullYear()} Hipe. Feito com{" "}
          <Link href="/" className="underline underline-offset-2">
            Hipe
          </Link>
          .
        </footer>
      </div>
    </>
  );
}