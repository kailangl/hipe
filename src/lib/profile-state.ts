import type { CSSProperties } from "react";
import type { ImageTransformConfig, ProfileEditorState } from "@/types";

export const EDITOR_STORAGE_KEY = "profile_studio_editor_state_v4";

export const DEFAULT_IMAGE_TRANSFORM: ImageTransformConfig = {
  imageUrl: null,
  focalPointX: 50,
  focalPointY: 50,
  zoomScale: 1,
  rotationDeg: 0,
  isFlippedHorizontal: false,
  blurPx: 0,
  brightnessPercent: 100,
  contrastPercent: 100,
  saturationPercent: 100,
  grayscalePercent: 0,
};

export const DEFAULT_EDITOR_STATE: ProfileEditorState = {
  layoutVariant: "bento",
  displayName: "Alex Silva",
  username: "alex.studio",
  biography:
    "Product Designer & Creative Engineer. Construindo interfaces interativas.",
  statusText: "🟢 Disponível para projetos",
  isVerified: true,
  isNameGradient: false,
  hasProfileCard: false,
  nameSize: "text-lg",
  letterSpacing: "tracking-normal",
  accentColorHex: "#8b5cf6",
  secondaryAccentHex: "#ec4899",
  backgroundPreset: "dark",
  backgroundPattern: "none",
  hasAmbientGlow: true,
  customBackgroundHex: "#0f172a",
  customGradientEndHex: "#3b0764",
  gradientAngleDeg: 160,
  customTextColorHex: "#ffffff",
  cardStylePreset: "glass",
  cardShadowPreset: "soft",
  borderRadiusPreset: "rounded-2xl",
  cardDensity: "normal",
  linksGapPx: 10,
  contentMaxWidthPx: 460,
  fontFamilyPreset: "font-sans",
  quickSocials: [
    { id: "soc-1", iconKey: "github", url: "https://github.com" },
    { id: "soc-2", iconKey: "instagram", url: "https://instagram.com" },
    { id: "soc-3", iconKey: "mail", url: "mailto:contato@studio.dev" },
  ],
  banner: {
    ...DEFAULT_IMAGE_TRANSFORM,
    position: "top",
    heightPx: 160,
    borderRadiusPx: 16,
    overlayOpacityPercent: 20,
    hasBottomFade: true,
  },
  avatar: {
    ...DEFAULT_IMAGE_TRANSFORM,
    alignment: "center",
    shape: "rounded-full",
    sizePx: 96,
    borderWidthPx: 4,
    verticalOffsetPx: -48,
    hasAccentRing: true,
  },
  links: [
    {
      id: "link-1",
      blockType: "link",
      label: "Portfólio Interativo",
      subtitle: "Projetos recentes e estudos de caso",
      badgeText: "NOVO",
      url: "https://portfolio.dev",
      iconKey: "briefcase",
      isHighlighted: true,
      animationEffect: "glow",
      isVisible: true,
    },
    {
      id: "header-1",
      blockType: "header",
      label: "Redes & Contato",
      url: "",
      iconKey: "globe",
      isHighlighted: false,
      isVisible: true,
    },
    {
      id: "link-2",
      blockType: "link",
      label: "GitHub",
      url: "https://github.com",
      iconKey: "github",
      isHighlighted: false,
      isVisible: true,
    },
    {
      id: "link-3",
      blockType: "link",
      label: "YouTube",
      url: "https://youtube.com",
      iconKey: "youtube",
      isHighlighted: false,
      isVisible: true,
    },
    {
      id: "link-4",
      blockType: "link",
      label: "Contato Comercial",
      url: "mailto:contato@studio.dev",
      iconKey: "mail",
      isHighlighted: false,
      fullWidth: true,
      isVisible: true,
    },
  ],
};

export function mergeEditorState(
  partial?: Partial<ProfileEditorState> | null
): ProfileEditorState {
  if (!partial || typeof partial !== "object") {
    return DEFAULT_EDITOR_STATE;
  }

  return {
    ...DEFAULT_EDITOR_STATE,
    ...partial,
    banner: {
      ...DEFAULT_EDITOR_STATE.banner,
      ...(partial.banner ?? {}),
    },
    avatar: {
      ...DEFAULT_EDITOR_STATE.avatar,
      ...(partial.avatar ?? {}),
    },
    quickSocials: Array.isArray(partial.quickSocials)
      ? partial.quickSocials
      : DEFAULT_EDITOR_STATE.quickSocials,
    links: Array.isArray(partial.links)
      ? partial.links
      : DEFAULT_EDITOR_STATE.links,
  };
}

export function buildImageInlineStyle(
  transform: ImageTransformConfig
): CSSProperties {
  const scaleX = transform.isFlippedHorizontal
    ? -transform.zoomScale
    : transform.zoomScale;
  const scaleY = transform.zoomScale;

  return {
    objectPosition: `${transform.focalPointX}% ${transform.focalPointY}%`,
    transformOrigin: `${transform.focalPointX}% ${transform.focalPointY}%`,
    transform: `scale(${scaleX}, ${scaleY}) rotate(${transform.rotationDeg}deg)`,
    filter: [
      `blur(${transform.blurPx}px)`,
      `brightness(${transform.brightnessPercent}%)`,
      `contrast(${transform.contrastPercent}%)`,
      `saturate(${transform.saturationPercent}%)`,
      `grayscale(${transform.grayscalePercent}%)`,
    ].join(" "),
  };
}

export function loadLocalEditorState(): ProfileEditorState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(EDITOR_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ProfileEditorState>;
    return mergeEditorState(parsed);
  } catch {
    return null;
  }
}
