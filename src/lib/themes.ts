import type { CSSProperties } from "react";
import type { LayoutVariant } from "@/types";

export type ShowcaseLayout = LayoutVariant;

export type ShowcaseThemeLabel =
  | "Cyber Neon"
  | "Minimal Clean"
  | "Brutalist Pop"
  | "Forest Glass";

export interface ShowcaseTheme {
  id: string;
  label: ShowcaseThemeLabel;
  subtitle: string;
  previewBg: string;
  shellClass: string;
  shellStyle: CSSProperties;
  patternStyle?: CSSProperties;
  accent: string;
  secondaryAccent: string;
  isNameGradient: boolean;
  hasAmbientGlow: boolean;
  cardClass: string;
  radiusClass: string;
  compactRadiusClass: string;
  highlightShadow?: string;
  fadeBgColor: string;
  isLight?: boolean;
}

export const SHOWCASE_THEMES: ShowcaseTheme[] = [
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
    compactRadiusClass: "rounded-xl",
    highlightShadow: "0 0 18px rgba(168,85,247,0.45)",
    fadeBgColor: "#09090b",
  },
  {
    id: "minimal",
    label: "Minimal Clean",
    subtitle: "Sólido + Claro",
    previewBg: "#f4f4f5",
    shellClass: "bg-zinc-100 text-zinc-900",
    shellStyle: { backgroundColor: "#f4f4f5" },
    accent: "#18181b",
    secondaryAccent: "#52525b",
    isNameGradient: false,
    hasAmbientGlow: false,
    cardClass: "bg-white border-zinc-200 shadow-sm",
    radiusClass: "rounded-xl",
    compactRadiusClass: "rounded-lg",
    fadeBgColor: "#f4f4f5",
    isLight: true,
  },
  {
    id: "brutal",
    label: "Brutalist Pop",
    subtitle: "Borda Dura + Sombra",
    previewBg: "#fef3c7",
    shellClass: "text-zinc-900",
    shellStyle: { backgroundColor: "#fef3c7" },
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
    compactRadiusClass: "rounded-none",
    fadeBgColor: "#fef3c7",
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
    compactRadiusClass: "rounded-xl",
    highlightShadow: "0 0 18px rgba(16,185,129,0.4)",
    fadeBgColor: "#022c22",
  },
];

export const THEME_FILTER_OPTIONS = [
  "Todos",
  ...SHOWCASE_THEMES.map((theme) => theme.label),
] as const;

export type ThemeFilterOption = (typeof THEME_FILTER_OPTIONS)[number];

export function getShowcaseThemeById(id: string): ShowcaseTheme {
  return (
    SHOWCASE_THEMES.find((theme) => theme.id === id) ?? SHOWCASE_THEMES[0]
  );
}

export function getShowcaseThemeByLabel(
  label: ShowcaseThemeLabel
): ShowcaseTheme {
  return (
    SHOWCASE_THEMES.find((theme) => theme.label === label) ?? SHOWCASE_THEMES[0]
  );
}
