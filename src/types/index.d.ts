export type LayoutVariant = "grid" | "list" | "bento";
export type EditorTab = "media" | "profile" | "appearance" | "links";
export type PreviewDevice = "mobile" | "desktop";
export type BorderRadiusPreset = "rounded-none" | "rounded-lg" | "rounded-2xl" | "rounded-full";
export type CardStylePreset = "solid" | "glass" | "outline" | "brutalist";
export type BackgroundPreset = "dark" | "light" | "gradient" | "grid" | "custom" | "custom-gradient";
export type BackgroundPatternPreset = "none" | "dots" | "grid";
export type FontFamilyPreset = "font-sans" | "font-serif" | "font-mono";
export type HorizontalAlignment = "left" | "center" | "right";
export type AvatarShapePreset = "rounded-full" | "rounded-2xl" | "rounded-none";
export type BannerPositionPreset = "top" | "card" | "background" | "hidden";
export type NameSizePreset = "text-base" | "text-lg" | "text-xl" | "text-2xl";
export type CardDensityPreset = "compact" | "normal" | "spacious";
export type LinkIconKey = "globe" | "github" | "youtube" | "instagram" | "mail" | "briefcase" | "code" | "music";
export type LinkAnimationPreset = "none" | "pulse" | "glow" | "lift";

export interface ImageTransformConfig {
  imageUrl: string | null;
  focalPointX: number;
  focalPointY: number;
  zoomScale: number;
  rotationDeg: number;
  isFlippedHorizontal: boolean;
  blurPx: number;
  brightnessPercent: number;
  contrastPercent: number;
  saturationPercent: number;
  grayscalePercent: number;
}

export interface BannerConfig extends ImageTransformConfig {
  position: BannerPositionPreset;
  heightPx: number;
  borderRadiusPx: number;
  overlayOpacityPercent: number;
  hasBottomFade: boolean;
}

export interface AvatarConfig extends ImageTransformConfig {
  alignment: HorizontalAlignment;
  shape: AvatarShapePreset;
  sizePx: number;
  borderWidthPx: number;
  verticalOffsetPx: number;
  hasAccentRing: boolean;
}

export interface ProfileLinkItem {
  id: string;
  label: string;
  url: string;
  iconKey: LinkIconKey;
  isHighlighted: boolean;
  subtitle?: string;
  badgeText?: string;
  customBgColor?: string | null;
  customTextColor?: string | null;
  animationEffect?: LinkAnimationPreset;
  fullWidth?: boolean;
  isVisible?: boolean;
}

export interface ProfileEditorState {
  layoutVariant: LayoutVariant;
  displayName: string;
  username: string;
  biography: string;
  statusText: string;
  isVerified: boolean;
  nameSize: NameSizePreset;
  accentColorHex: string;
  backgroundPreset: BackgroundPreset;
  backgroundPattern: BackgroundPatternPreset;
  customBackgroundHex: string;
  customGradientEndHex: string;
  gradientAngleDeg: number;
  customTextColorHex: string;
  cardStylePreset: CardStylePreset;
  borderRadiusPreset: BorderRadiusPreset;
  cardDensity: CardDensityPreset;
  linksGapPx: number;
  fontFamilyPreset: FontFamilyPreset;
  banner: BannerConfig;
  avatar: AvatarConfig;
  links: ProfileLinkItem[];
}