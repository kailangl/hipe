export type LayoutVariant = "grid" | "list" | "bento";
export type EditorTab = "media" | "profile" | "appearance" | "links";
export type PreviewDevice = "mobile" | "desktop";
export type BorderRadiusPreset = "rounded-none" | "rounded-lg" | "rounded-2xl" | "rounded-full";
export type CardStylePreset = "solid" | "glass" | "outline" | "brutalist";
export type CardShadowPreset = "none" | "soft" | "hard" | "neon";
export type BackgroundPreset = "dark" | "light" | "gradient" | "grid" | "custom" | "custom-gradient";
export type BackgroundPatternPreset = "none" | "dots" | "grid";
export type FontFamilyPreset = "font-sans" | "font-serif" | "font-mono";
export type LetterSpacingPreset = "tracking-tight" | "tracking-normal" | "tracking-wide";
export type HorizontalAlignment = "left" | "center" | "right";
export type AvatarShapePreset = "rounded-full" | "rounded-2xl" | "rounded-none";
export type BannerPositionPreset = "top" | "card" | "background" | "hidden";
export type NameSizePreset = "text-base" | "text-lg" | "text-xl" | "text-2xl";
export type CardDensityPreset = "compact" | "normal" | "spacious";
export type LinkIconKey =
  | "globe"
  | "link"
  | "compass"
  | "location"
  | "calendar"
  | "clock"
  | "bookmark"
  | "search"
  | "home"
  | "sparkles"
  | "flame"
  | "star"
  | "heart"
  | "zap"
  | "award"
  | "trophy"
  | "crown"
  | "gift"
  | "mail"
  | "whatsapp"
  | "message"
  | "phone"
  | "telegram"
  | "share"
  | "bell"
  | "users"
  | "user"
  | "atsign"
  | "hash"
  | "briefcase"
  | "github"
  | "code"
  | "terminal"
  | "cpu"
  | "database"
  | "layers"
  | "grid"
  | "folder"
  | "file"
  | "book"
  | "education"
  | "rocket"
  | "trending"
  | "store"
  | "shop"
  | "cart"
  | "card"
  | "wallet"
  | "money"
  | "tag"
  | "ticket"
  | "discount"
  | "coffee"
  | "instagram"
  | "youtube"
  | "video"
  | "film"
  | "music"
  | "headphones"
  | "mic"
  | "podcast"
  | "radio"
  | "camera"
  | "image"
  | "palette"
  | "design"
  | "game"
  | "tv"
  | "rss"
  | "news"
  | "food"
  | "fitness"
  | "travel";
export type LinkAnimationPreset = "none" | "pulse" | "glow" | "lift";
export type LinkBlockType = "link" | "header";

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

export interface QuickSocialItem {
  id: string;
  iconKey: LinkIconKey;
  url: string;
}

export interface ProfileLinkItem {
  id: string;
  blockType?: LinkBlockType;
  label: string;
  url: string;
  iconKey: LinkIconKey;
  isHighlighted: boolean;
  subtitle?: string;
  badgeText?: string;
  customBgColor?: string | null;
  customTextColor?: string | null;
  customBorderColor?: string | null;
  textAlign?: "left" | "center";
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
  isNameGradient: boolean;
  hasProfileCard: boolean;
  nameSize: NameSizePreset;
  letterSpacing: LetterSpacingPreset;
  accentColorHex: string;
  secondaryAccentHex: string;
  backgroundPreset: BackgroundPreset;
  backgroundPattern: BackgroundPatternPreset;
  hasAmbientGlow: boolean;
  customBackgroundHex: string;
  customGradientEndHex: string;
  gradientAngleDeg: number;
  customTextColorHex: string;
  cardStylePreset: CardStylePreset;
  cardShadowPreset: CardShadowPreset;
  borderRadiusPreset: BorderRadiusPreset;
  cardDensity: CardDensityPreset;
  linksGapPx: number;
  contentMaxWidthPx: number;
  fontFamilyPreset: FontFamilyPreset;
  quickSocials: QuickSocialItem[];
  banner: BannerConfig;
  avatar: AvatarConfig;
  links: ProfileLinkItem[];
}