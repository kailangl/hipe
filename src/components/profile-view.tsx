"use client";

import type { CSSProperties, ReactNode } from "react";
import Markdown from "react-markdown";
import {
  AtSign,
  Award,
  BadgeCheck,
  Bell,
  BookOpen,
  Bookmark,
  Briefcase,
  Calendar,
  Camera,
  Clock,
  Code2,
  Coffee,
  Compass,
  Cpu,
  CreditCard,
  Crown,
  Database,
  DollarSign,
  Dumbbell,
  ExternalLink,
  FileText,
  Film,
  Flame,
  FolderOpen,
  Gamepad2,
  Gift,
  Globe,
  GraduationCap,
  Hash,
  Headphones,
  Heart,
  Home,
  Image as ImageIcon,
  Layers,
  LayoutGrid,
  Link2,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquare,
  Mic,
  Music,
  Newspaper,
  Palette,
  PenTool,
  Percent,
  Phone,
  Plane,
  Play,
  Podcast,
  Radio,
  Rocket,
  Rss,
  Search,
  Send,
  Share2,
  ShoppingBag,
  ShoppingCart,
  Sparkles,
  Star,
  Store,
  Tag,
  Terminal,
  Ticket,
  TrendingUp,
  Trophy,
  Tv,
  User,
  Users,
  Utensils,
  Video,
  Wallet,
  Zap,
} from "lucide-react";
import type { LinkIconKey, ProfileEditorState } from "@/types";
import { buildImageInlineStyle } from "@/lib/profile-state";

const ICON_MAP: Record<LinkIconKey, ReactNode> = {
  globe: <Globe size={15} />,
  link: <Link2 size={15} />,
  compass: <Compass size={15} />,
  location: <MapPin size={15} />,
  calendar: <Calendar size={15} />,
  clock: <Clock size={15} />,
  bookmark: <Bookmark size={15} />,
  search: <Search size={15} />,
  home: <Home size={15} />,
  sparkles: <Sparkles size={15} />,
  flame: <Flame size={15} />,
  star: <Star size={15} />,
  heart: <Heart size={15} />,
  zap: <Zap size={15} />,
  award: <Award size={15} />,
  trophy: <Trophy size={15} />,
  crown: <Crown size={15} />,
  gift: <Gift size={15} />,
  mail: <Mail size={15} />,
  whatsapp: <MessageCircle size={15} />,
  message: <MessageSquare size={15} />,
  phone: <Phone size={15} />,
  telegram: <Send size={15} />,
  share: <Share2 size={15} />,
  bell: <Bell size={15} />,
  users: <Users size={15} />,
  user: <User size={15} />,
  atsign: <AtSign size={15} />,
  hash: <Hash size={15} />,
  briefcase: <Briefcase size={15} />,
  github: <Code2 size={15} />,
  code: <Code2 size={15} />,
  terminal: <Terminal size={15} />,
  cpu: <Cpu size={15} />,
  database: <Database size={15} />,
  layers: <Layers size={15} />,
  grid: <LayoutGrid size={15} />,
  folder: <FolderOpen size={15} />,
  file: <FileText size={15} />,
  book: <BookOpen size={15} />,
  education: <GraduationCap size={15} />,
  rocket: <Rocket size={15} />,
  trending: <TrendingUp size={15} />,
  store: <Store size={15} />,
  shop: <ShoppingBag size={15} />,
  cart: <ShoppingCart size={15} />,
  card: <CreditCard size={15} />,
  wallet: <Wallet size={15} />,
  money: <DollarSign size={15} />,
  tag: <Tag size={15} />,
  ticket: <Ticket size={15} />,
  discount: <Percent size={15} />,
  coffee: <Coffee size={15} />,
  instagram: <Camera size={15} />,
  youtube: <Play size={15} />,
  video: <Video size={15} />,
  film: <Film size={15} />,
  music: <Music size={15} />,
  headphones: <Headphones size={15} />,
  mic: <Mic size={15} />,
  podcast: <Podcast size={15} />,
  radio: <Radio size={15} />,
  camera: <Camera size={15} />,
  image: <ImageIcon size={15} />,
  palette: <Palette size={15} />,
  design: <PenTool size={15} />,
  game: <Gamepad2 size={15} />,
  tv: <Tv size={15} />,
  rss: <Rss size={15} />,
  news: <Newspaper size={15} />,
  food: <Utensils size={15} />,
  fitness: <Dumbbell size={15} />,
  travel: <Plane size={15} />,
};

function getBackgroundConfig(state: ProfileEditorState): {
  className: string;
  style: CSSProperties;
  isLight: boolean;
  fadeColor: string;
} {
  switch (state.backgroundPreset) {
    case "light":
      return {
        className: "bg-zinc-100 text-zinc-900",
        style: {},
        isLight: true,
        fadeColor: "#f4f4f5",
      };
    case "gradient":
      return {
        className: "text-white",
        style: {
          background:
            "linear-gradient(160deg, #09090b 0%, #2e1065 55%, #09090b 100%)",
        },
        isLight: false,
        fadeColor: "#09090b",
      };
    case "grid":
      return {
        className: "bg-zinc-950 text-white",
        style: {
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        },
        isLight: false,
        fadeColor: "#09090b",
      };
    case "custom":
      return {
        className: "",
        style: {
          backgroundColor: state.customBackgroundHex,
          color: state.customTextColorHex,
        },
        isLight: state.customTextColorHex.toLowerCase() === "#18181b",
        fadeColor: state.customBackgroundHex,
      };
    case "custom-gradient":
      return {
        className: "",
        style: {
          background: `linear-gradient(${state.gradientAngleDeg}deg, ${state.customBackgroundHex} 0%, ${state.customGradientEndHex} 100%)`,
          color: state.customTextColorHex,
        },
        isLight: state.customTextColorHex.toLowerCase() === "#18181b",
        fadeColor: state.customBackgroundHex,
      };
    case "dark":
    default:
      return {
        className: "bg-zinc-950 text-white",
        style: {},
        isLight: false,
        fadeColor: "#09090b",
      };
  }
}

function getPatternStyle(
  pattern: ProfileEditorState["backgroundPattern"],
  isLight: boolean
): CSSProperties | undefined {
  const color = isLight ? "rgba(0,0,0,0.09)" : "rgba(255,255,255,0.08)";
  if (pattern === "dots") {
    return {
      backgroundImage: `radial-gradient(${color} 1px, transparent 1px)`,
      backgroundSize: "16px 16px",
    };
  }
  if (pattern === "grid") {
    return {
      backgroundImage: `linear-gradient(to right, ${color} 1px, transparent 1px), linear-gradient(to bottom, ${color} 1px, transparent 1px)`,
      backgroundSize: "20px 20px",
    };
  }
  return undefined;
}

function getCardClasses(state: ProfileEditorState, isLight: boolean): string {
  const densityMap = {
    compact: "px-3.5 py-2.5",
    normal: "px-4 py-3.5",
    spacious: "px-5 py-4",
  };

  const shadowMap = {
    none: "",
    soft: "shadow-md",
    hard: "shadow-[4px_4px_0px_#18181b]",
    neon: "shadow-[0_0_20px_rgba(139,92,246,0.35)]",
  };

  const styleMap = {
    solid: isLight
      ? "bg-white border-zinc-200 text-zinc-900"
      : "bg-zinc-900 border-zinc-800 text-white",
    glass: isLight
      ? "bg-white/75 border-black/10 backdrop-blur-md text-zinc-900"
      : "bg-white/10 border-white/15 backdrop-blur-md text-white",
    outline: isLight
      ? "bg-transparent border-zinc-900/30 text-zinc-900"
      : "bg-transparent border-white/25 text-white",
    brutalist: "bg-white border-2 border-zinc-900 text-zinc-900",
  };

  return [
    state.borderRadiusPreset,
    densityMap[state.cardDensity],
    styleMap[state.cardStylePreset],
    shadowMap[state.cardShadowPreset],
  ].join(" ");
}

export function ProfileView({
  state,
  fallbackAvatarUrl,
}: {
  state: ProfileEditorState;
  fallbackAvatarUrl?: string | null;
}) {
  const bg = getBackgroundConfig(state);
  const patternStyle = getPatternStyle(state.backgroundPattern, bg.isLight);
  const baseCardClass = getCardClasses(state, bg.isLight);

  const visibleLinks = state.links.filter((item) => item.isVisible !== false);
  const showTopBanner =
    state.banner.position === "top" || state.banner.position === "card";
  const showBgBanner =
    state.banner.position === "background" && Boolean(state.banner.imageUrl);

  const avatarUrl = state.avatar.imageUrl || fallbackAvatarUrl || null;
  const initials = state.displayName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

  const alignmentClass =
    state.avatar.alignment === "left"
      ? "items-start text-left"
      : state.avatar.alignment === "right"
        ? "items-end text-right"
        : "items-center text-center";

  const avatarMarginTop = showTopBanner
    ? state.avatar.verticalOffsetPx
    : Math.max(0, state.avatar.verticalOffsetPx + 56);

  return (
    <div
      style={bg.style}
      className={`relative min-h-screen w-full overflow-hidden pb-20 pt-20 ${state.fontFamilyPreset} ${state.letterSpacing} ${bg.className}`}
    >
      {/* Background Banner */}
      {showBgBanner && state.banner.imageUrl && (
        <div className="pointer-events-none fixed inset-0 z-0">
          <img
            src={state.banner.imageUrl}
            alt=""
            style={buildImageInlineStyle(state.banner)}
            className="h-full w-full object-cover"
          />
          <div
            className="absolute inset-0 bg-black"
            style={{ opacity: state.banner.overlayOpacityPercent / 100 }}
          />
        </div>
      )}

      {/* Ambient Glow */}
      {state.hasAmbientGlow && (
        <>
          <div
            className="pointer-events-none fixed -left-24 -top-24 z-0 h-80 w-80 rounded-full opacity-25 blur-3xl"
            style={{ backgroundColor: state.accentColorHex }}
          />
          <div
            className="pointer-events-none fixed -bottom-24 -right-24 z-0 h-96 w-96 rounded-full opacity-20 blur-3xl"
            style={{ backgroundColor: state.secondaryAccentHex }}
          />
        </>
      )}

      {/* Texture Pattern */}
      {patternStyle && (
        <div
          className="pointer-events-none fixed inset-0 z-0"
          style={patternStyle}
        />
      )}

      {/* Content Shell */}
      <div
        className="relative z-10 mx-auto w-full px-4"
        style={{ maxWidth: `${Math.max(state.contentMaxWidthPx, 420)}px` }}
      >
        {/* Top or Card Banner */}
        {showTopBanner && (
          <div
            className="relative w-full overflow-hidden"
            style={{
              height: `${state.banner.heightPx}px`,
              borderRadius:
                state.banner.position === "card"
                  ? `${state.banner.borderRadiusPx}px`
                  : "24px",
            }}
          >
            {state.banner.imageUrl ? (
              <img
                src={state.banner.imageUrl}
                alt="Banner do perfil"
                style={buildImageInlineStyle(state.banner)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div
                className="h-full w-full"
                style={{
                  background: `linear-gradient(135deg, ${state.accentColorHex}66, ${state.secondaryAccentHex}66)`,
                }}
              />
            )}

            <div
              className="absolute inset-0 bg-black"
              style={{ opacity: state.banner.overlayOpacityPercent / 100 }}
            />

            {state.banner.hasBottomFade && (
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20"
                style={{
                  background: `linear-gradient(to top, ${bg.fadeColor}, transparent)`,
                }}
              />
            )}
          </div>
        )}

        {/* Profile Header Block */}
        <div
          className={`relative z-10 flex flex-col ${alignmentClass} ${
            state.hasProfileCard
              ? `${state.borderRadiusPreset} border p-6 ${
                  bg.isLight
                    ? "border-black/10 bg-white/80 backdrop-blur-md"
                    : "border-white/15 bg-white/10 backdrop-blur-md"
                }`
              : "px-2"
          }`}
          style={{ marginTop: `${avatarMarginTop}px` }}
        >
          {/* Avatar */}
          <div
            className={`relative overflow-hidden shadow-lg ${state.avatar.shape}`}
            style={{
              width: `${state.avatar.sizePx}px`,
              height: `${state.avatar.sizePx}px`,
              borderWidth: `${state.avatar.borderWidthPx}px`,
              borderStyle: "solid",
              borderColor: bg.fadeColor,
              boxShadow: state.avatar.hasAccentRing
                ? `0 0 0 2px ${state.accentColorHex}`
                : undefined,
              background: `linear-gradient(135deg, ${state.accentColorHex}, ${state.secondaryAccentHex})`,
            }}
          >
            {avatarUrl ? (
              <img
                src={avatarUrl}
                alt={state.displayName}
                style={buildImageInlineStyle(state.avatar)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-xl font-bold text-white">
                {initials || "HP"}
              </div>
            )}
          </div>

          {/* Name & Verified */}
          <div className="mt-3 flex items-center gap-1.5">
            <h1
              className={`font-bold ${state.nameSize} ${
                state.isNameGradient ? "bg-clip-text text-transparent" : ""
              }`}
              style={
                state.isNameGradient
                  ? {
                      backgroundImage: `linear-gradient(90deg, ${state.accentColorHex}, ${state.secondaryAccentHex})`,
                    }
                  : undefined
              }
            >
              {state.displayName}
            </h1>
            {state.isVerified && (
              <BadgeCheck
                className="h-5 w-5 shrink-0"
                style={{ color: state.accentColorHex }}
              />
            )}
          </div>

          <span className="text-xs opacity-65">
            @{state.username.replace(/^@/, "")}
          </span>

          {state.statusText && (
            <span
              className={`mt-2.5 rounded-full border px-3 py-1 text-xs font-medium ${
                bg.isLight
                  ? "border-black/10 bg-black/5"
                  : "border-white/15 bg-white/10 backdrop-blur-sm"
              }`}
            >
              {state.statusText}
            </span>
          )}

          {state.biography && (
            <div className="prose prose-sm mt-3 max-w-md text-sm leading-relaxed opacity-85 prose-p:m-0 prose-a:underline">
              <Markdown>{state.biography}</Markdown>
            </div>
          )}

          {/* Quick Socials */}
          {state.quickSocials.length > 0 && (
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {state.quickSocials.map((social) => (
                <a
                  key={social.id}
                  href={social.url || "#"}
                  target="_blank"
                  rel="noreferrer"
                  className={`flex h-9 w-9 items-center justify-center rounded-full border transition-transform hover:scale-105 ${
                    bg.isLight
                      ? "border-black/10 bg-black/5 hover:bg-black/10"
                      : "border-white/15 bg-white/10 hover:bg-white/20"
                  }`}
                >
                  {ICON_MAP[social.iconKey] ?? <Globe size={15} />}
                </a>
              ))}
            </div>
          )}
        </div>

        {/* Links Grid / Bento / List */}
        <div
          className={`mt-7 ${
            state.layoutVariant === "list"
              ? "flex flex-col"
              : "grid grid-cols-2"
          }`}
          style={{ gap: `${state.linksGapPx}px` }}
        >
          {visibleLinks.map((item) => {
            const isMultiCol = state.layoutVariant !== "list";
            const spanFull =
              isMultiCol &&
              (item.blockType === "header" ||
                item.fullWidth ||
                (state.layoutVariant === "bento" && item.isHighlighted));

            if (item.blockType === "header") {
              return (
                <div
                  key={item.id}
                  className={`${
                    spanFull ? "col-span-2" : ""
                  } flex items-center gap-2.5 pt-2 opacity-65`}
                >
                  <span className="text-[10px] font-bold uppercase tracking-widest">
                    {item.label}
                  </span>
                  <div className="h-px flex-1 bg-current opacity-25" />
                </div>
              );
            }

            const animClass =
              item.animationEffect === "pulse"
                ? "animate-pulse"
                : item.animationEffect === "lift"
                  ? "hover:-translate-y-1"
                  : "";

            const inlineStyle: CSSProperties = {};
            if (item.customBgColor) {
              inlineStyle.backgroundColor = item.customBgColor;
            } else if (item.isHighlighted) {
              inlineStyle.backgroundColor = state.accentColorHex;
              inlineStyle.color = "#ffffff";
              inlineStyle.borderColor = "transparent";
            }

            if (item.customTextColor) {
              inlineStyle.color = item.customTextColor;
            }
            if (item.customBorderColor) {
              inlineStyle.borderColor = item.customBorderColor;
            }
            if (item.animationEffect === "glow" || item.isHighlighted) {
              inlineStyle.boxShadow = `0 0 20px ${state.accentColorHex}55`;
            }

            return (
              <a
                key={item.id}
                href={item.url || "#"}
                target="_blank"
                rel="noreferrer"
                style={inlineStyle}
                className={`${baseCardClass} ${animClass} ${
                  spanFull ? "col-span-2" : ""
                } flex items-center justify-between gap-3 border transition-all duration-200 hover:opacity-95`}
              >
                <div
                  className={`flex min-w-0 flex-1 items-center gap-3 ${
                    item.textAlign === "center"
                      ? "justify-center text-center"
                      : "text-left"
                  }`}
                >
                  <span className="shrink-0 opacity-85">
                    {ICON_MAP[item.iconKey] ?? <Globe size={15} />}
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="truncate text-sm font-semibold">
                        {item.label}
                      </span>
                      {item.badgeText && (
                        <span className="rounded-full bg-black/25 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white">
                          {item.badgeText}
                        </span>
                      )}
                    </div>
                    {item.subtitle && (
                      <p className="mt-0.5 truncate text-xs opacity-75">
                        {item.subtitle}
                      </p>
                    )}
                  </div>
                </div>
                <ExternalLink size={14} className="shrink-0 opacity-65" />
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
}
