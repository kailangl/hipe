import React, { useState, useRef, useEffect, useCallback } from "react";
import Link from "next/link";
import { signIn, useSession } from "next-auth/react";
import { Reorder } from "framer-motion";
import Markdown from "react-markdown";
import {
  CloudUpload,
  Loader2,
  AtSign,
  Image as ImageIcon,
  User,
  Palette,
  LayoutGrid,
  Link as LinkIcon,
  Smartphone,
  Monitor,
  Plus,
  Trash2,
  GripVertical,
  Sparkles,
  Check,
  RotateCcw,
  Upload,
  Download,
  X,
  ExternalLink,
  Type,
  Sliders,
  Crosshair,
  ZoomIn,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Undo2,
  Redo2,
  Layers,
  SunMedium,
  Droplets,
  RotateCw,
  FlipHorizontal2,
  Contrast,
  Globe,
  Link2,
  Compass,
  MapPin,
  Calendar,
  Clock,
  Bookmark,
  Search,
  Home,
  Flame,
  Star,
  Heart,
  Zap,
  Award,
  Trophy,
  Crown,
  Gift,
  Mail,
  MessageCircle,
  MessageSquare,
  Phone,
  Send,
  Share2,
  Bell,
  Users,
  Hash,
  Briefcase,
  Code2,
  Terminal,
  Cpu,
  Database,
  FolderOpen,
  FileText,
  BookOpen,
  GraduationCap,
  Rocket,
  TrendingUp,
  Store,
  ShoppingBag,
  ShoppingCart,
  CreditCard,
  Wallet,
  DollarSign,
  Tag,
  Ticket,
  Percent,
  Coffee,
  Play,
  Video,
  Film,
  Music,
  Headphones,
  Mic,
  Podcast,
  Radio,
  Camera,
  PenTool,
  Gamepad2,
  Tv,
  Rss,
  Newspaper,
  Utensils,
  Dumbbell,
  Plane,
  Copy,
  Eye,
  EyeOff,
  Paintbrush,
  ChevronDown,
  ChevronUp,
  BadgeCheck,
  Heading,
  Wand2,
} from "lucide-react";
import { useFilePicker } from "use-file-picker";
import {
  FileAmountLimitValidator,
  FileSizeValidator,
  FileTypeValidator,
} from "use-file-picker/validators";
import {
  EditorTab,
  ImageTransformConfig,
  LinkAnimationPreset,
  LinkIconKey,
  PreviewDevice,
  ProfileEditorState,
  ProfileLinkItem,
} from "@/types";
import Head from "next/head";

// ============================================================================
// CONSTANTS & DEFAULTS
// ============================================================================

const LOCAL_STORAGE_KEY = "profile_studio_editor_state_v4";
const MAX_HISTORY_ENTRIES = 30;
const AUTOSAVE_DEBOUNCE_MS = 500;

const ACCENT_COLOR_SWATCHES = [
  "#8b5cf6",
  "#ec4899",
  "#3b82f6",
  "#10b981",
  "#f59e0b",
  "#ef4444",
];

const BACKGROUND_COLOR_SWATCHES = [
  "#09090b",
  "#1e1b4b",
  "#0f172a",
  "#064e3b",
  "#4c0519",
  "#f4f4f5",
  "#fef3c7",
  "#e0f2fe",
];

const LINK_COLOR_SWATCHES = [
  "#8b5cf6",
  "#ec4899",
  "#2563eb",
  "#10b981",
  "#f59e0b",
  "#ef4444",
  "#18181b",
  "#ffffff",
];

const LINK_ICON_REGISTRY: Record<LinkIconKey, React.ReactNode> = {
  // Gerais / Web
  globe: <Globe size={14} />,
  link: <Link2 size={14} />,
  compass: <Compass size={14} />,
  location: <MapPin size={14} />,
  calendar: <Calendar size={14} />,
  clock: <Clock size={14} />,
  bookmark: <Bookmark size={14} />,
  search: <Search size={14} />,
  home: <Home size={14} />,

  // Destaque / Reações
  sparkles: <Sparkles size={14} />,
  flame: <Flame size={14} />,
  star: <Star size={14} />,
  heart: <Heart size={14} />,
  zap: <Zap size={14} />,
  award: <Award size={14} />,
  trophy: <Trophy size={14} />,
  crown: <Crown size={14} />,
  gift: <Gift size={14} />,

  // Contato & Social
  mail: <Mail size={14} />,
  whatsapp: <MessageCircle size={14} />,
  message: <MessageSquare size={14} />,
  phone: <Phone size={14} />,
  telegram: <Send size={14} />,
  share: <Share2 size={14} />,
  bell: <Bell size={14} />,
  users: <Users size={14} />,
  user: <User size={14} />,
  atsign: <AtSign size={14} />,
  hash: <Hash size={14} />,

  // Trabalho, Dev & Portfólio
  briefcase: <Briefcase size={14} />,
  github: <Code2 size={14} />,
  code: <Code2 size={14} />,
  terminal: <Terminal size={14} />,
  cpu: <Cpu size={14} />,
  database: <Database size={14} />,
  layers: <Layers size={14} />,
  grid: <LayoutGrid size={14} />,
  folder: <FolderOpen size={14} />,
  file: <FileText size={14} />,
  book: <BookOpen size={14} />,
  education: <GraduationCap size={14} />,
  rocket: <Rocket size={14} />,
  trending: <TrendingUp size={14} />,

  // Comércio, Loja & Pagamento
  store: <Store size={14} />,
  shop: <ShoppingBag size={14} />,
  cart: <ShoppingCart size={14} />,
  card: <CreditCard size={14} />,
  wallet: <Wallet size={14} />,
  money: <DollarSign size={14} />,
  tag: <Tag size={14} />,
  ticket: <Ticket size={14} />,
  discount: <Percent size={14} />,
  coffee: <Coffee size={14} />,

  // Mídia, Criadores & Entretenimento
  instagram: <Camera size={14} />,
  youtube: <Play size={14} />,
  video: <Video size={14} />,
  film: <Film size={14} />,
  music: <Music size={14} />,
  headphones: <Headphones size={14} />,
  mic: <Mic size={14} />,
  podcast: <Podcast size={14} />,
  radio: <Radio size={14} />,
  camera: <Camera size={14} />,
  image: <ImageIcon size={14} />,
  palette: <Palette size={14} />,
  design: <PenTool size={14} />,
  game: <Gamepad2 size={14} />,
  tv: <Tv size={14} />,
  rss: <Rss size={14} />,
  news: <Newspaper size={14} />,

  // Estilo de vida
  food: <Utensils size={14} />,
  fitness: <Dumbbell size={14} />,
  travel: <Plane size={14} />,
};

const QUICK_THEME_PRESETS: {
  id: string;
  label: string;
  previewBg: string;
  patch: Partial<ProfileEditorState>;
}[] = [
  {
    id: "cyber",
    label: "Cyber Neon",
    previewBg: "linear-gradient(135deg, #09090b, #4c1d95)",
    patch: {
      backgroundPreset: "custom-gradient",
      customBackgroundHex: "#09090b",
      customGradientEndHex: "#2e1065",
      customTextColorHex: "#ffffff",
      accentColorHex: "#a855f7",
      secondaryAccentHex: "#ec4899",
      cardStylePreset: "glass",
      cardShadowPreset: "neon",
      backgroundPattern: "grid",
      hasAmbientGlow: true,
      isNameGradient: true,
    },
  },
  {
    id: "minimal",
    label: "Minimal Clean",
    previewBg: "#f4f4f5",
    patch: {
      backgroundPreset: "light",
      accentColorHex: "#18181b",
      secondaryAccentHex: "#52525b",
      cardStylePreset: "solid",
      cardShadowPreset: "soft",
      backgroundPattern: "none",
      hasAmbientGlow: false,
      isNameGradient: false,
      borderRadiusPreset:
        "rounded-xl" as ProfileEditorState["borderRadiusPreset"],
    },
  },
  {
    id: "brutal",
    label: "Brutalist Pop",
    previewBg: "#fef3c7",
    patch: {
      backgroundPreset: "custom",
      customBackgroundHex: "#fef3c7",
      customTextColorHex: "#18181b",
      accentColorHex: "#f59e0b",
      secondaryAccentHex: "#ef4444",
      cardStylePreset: "brutalist",
      cardShadowPreset: "hard",
      backgroundPattern: "dots",
      hasAmbientGlow: false,
      isNameGradient: false,
      borderRadiusPreset: "rounded-none",
    },
  },
  {
    id: "emerald",
    label: "Forest Glass",
    previewBg: "linear-gradient(135deg, #022c22, #065f46)",
    patch: {
      backgroundPreset: "custom-gradient",
      customBackgroundHex: "#022c22",
      customGradientEndHex: "#064e3b",
      customTextColorHex: "#ecfdf5",
      accentColorHex: "#10b981",
      secondaryAccentHex: "#34d399",
      cardStylePreset: "glass",
      cardShadowPreset: "soft",
      backgroundPattern: "dots",
      hasAmbientGlow: true,
      isNameGradient: true,
    },
  },
];

const DEFAULT_IMAGE_TRANSFORM: ImageTransformConfig = {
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

const DEFAULT_EDITOR_STATE: ProfileEditorState = {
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

// ============================================================================
// PURE HELPER FUNCTIONS
// ============================================================================

function buildImageInlineStyle(
  transform: ImageTransformConfig,
): React.CSSProperties {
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

function loadSavedEditorState(): ProfileEditorState {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return DEFAULT_EDITOR_STATE;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_EDITOR_STATE,
      ...parsed,
      banner: { ...DEFAULT_EDITOR_STATE.banner, ...parsed.banner },
      avatar: { ...DEFAULT_EDITOR_STATE.avatar, ...parsed.avatar },
      quickSocials: parsed.quickSocials ?? DEFAULT_EDITOR_STATE.quickSocials,
    };
  } catch {
    return DEFAULT_EDITOR_STATE;
  }
}

// ============================================================================
// SUB-COMPONENTS
// ============================================================================

function IconPickerDropdown({
  value,
  onChange,
}: {
  value: LinkIconKey;
  onChange: (nextIcon: LinkIconKey) => void;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  const iconKeys = Object.keys(LINK_ICON_REGISTRY) as LinkIconKey[];
  const filteredKeys = iconKeys.filter((key) =>
    key.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <div ref={containerRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className={`flex items-center gap-1.5 bg-zinc-950 border rounded-lg px-2.5 py-1.5 text-xs text-zinc-200 transition-colors min-w-[110px] justify-between ${
          isOpen
            ? "border-purple-500"
            : "border-zinc-800 hover:border-zinc-700"
        }`}
      >
        <span className="flex items-center gap-1.5 truncate">
          <span className="text-purple-400 shrink-0">
            {LINK_ICON_REGISTRY[value] ?? <Globe size={14} />}
          </span>
          <span className="capitalize truncate">{value}</span>
        </span>
        <ChevronDown
          size={12}
          className={`text-zinc-500 transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isOpen && (
        <div className="absolute left-0 top-full mt-1.5 z-50 w-56 rounded-xl border border-zinc-700 bg-zinc-900 shadow-2xl overflow-hidden">
          <div className="p-2 border-b border-zinc-800">
            <div className="relative flex items-center">
              <Search
                size={12}
                className="absolute left-2.5 text-zinc-500 pointer-events-none"
              />
              <input
                type="text"
                autoFocus
                placeholder="Buscar ícone..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 focus:border-purple-500 rounded-lg pl-7 pr-2.5 py-1.5 text-[11px] text-zinc-200 outline-none"
              />
            </div>
          </div>

          <div className="max-h-56 overflow-y-auto p-1.5 space-y-0.5">
            {filteredKeys.length === 0 ? (
              <p className="text-[11px] text-zinc-500 text-center py-3">
                Nenhum ícone encontrado
              </p>
            ) : (
              filteredKeys.map((key) => {
                const selected = key === value;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      onChange(key);
                      setIsOpen(false);
                      setQuery("");
                    }}
                    className={`w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-xs transition-colors ${
                      selected
                        ? "bg-purple-500/20 text-purple-200 border border-purple-500/40"
                        : "text-zinc-300 hover:bg-zinc-800 border border-transparent"
                    }`}
                  >
                    <span
                      className={`shrink-0 ${
                        selected ? "text-purple-400" : "text-zinc-400"
                      }`}
                    >
                      {LINK_ICON_REGISTRY[key]}
                    </span>
                    <span className="capitalize truncate">{key}</span>
                    {selected && (
                      <Check
                        size={12}
                        className="ml-auto text-purple-400 shrink-0"
                      />
                    )}
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function FocalPointSelector({
  transform,
  accentColorHex,
  heightClass = "h-36",
  onFocalPointChange,
}: {
  transform: ImageTransformConfig;
  accentColorHex: string;
  heightClass?: string;
  onFocalPointChange: (focalPointX: number, focalPointY: number) => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const calculateCoordinatesFromPointer = (
    clientX: number,
    clientY: number,
  ) => {
    if (!containerRef.current) return;
    const bounds = containerRef.current.getBoundingClientRect();
    const clampedX = Math.round(
      Math.max(
        0,
        Math.min(100, ((clientX - bounds.left) / bounds.width) * 100),
      ),
    );
    const clampedY = Math.round(
      Math.max(
        0,
        Math.min(100, ((clientY - bounds.top) / bounds.height) * 100),
      ),
    );
    onFocalPointChange(clampedX, clampedY);
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-[11px] text-zinc-400">
        <span className="flex items-center gap-1.5 font-medium text-zinc-300">
          <Crosshair size={13} className="text-purple-400" /> Ponto Focal
          (Arraste)
        </span>
        <span className="font-mono text-zinc-500">
          X: {transform.focalPointX}% · Y: {transform.focalPointY}%
        </span>
      </div>

      <div
        ref={containerRef}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          setIsDragging(true);
          calculateCoordinatesFromPointer(e.clientX, e.clientY);
        }}
        onPointerMove={(e) => {
          if (isDragging) calculateCoordinatesFromPointer(e.clientX, e.clientY);
        }}
        onPointerUp={() => setIsDragging(false)}
        className={`relative w-full ${heightClass} rounded-xl overflow-hidden border border-zinc-700 cursor-crosshair select-none touch-none bg-zinc-900`}
      >
        {transform.imageUrl ? (
          <img
            src={transform.imageUrl}
            alt="Focal point preview"
            draggable={false}
            className="w-full h-full object-cover pointer-events-none"
            style={buildImageInlineStyle(transform)}
          />
        ) : (
          <div
            className="w-full h-full opacity-55 pointer-events-none"
            style={{
              background: `radial-gradient(circle at ${transform.focalPointX}% ${transform.focalPointY}%, ${accentColorHex}, #18181b 72%)`,
            }}
          />
        )}

        <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 pointer-events-none opacity-25">
          {Array.from({ length: 9 }).map((_, index) => (
            <div key={index} className="border border-white/30" />
          ))}
        </div>

        <div
          className="absolute w-5 h-5 -ml-2.5 -mt-2.5 rounded-full border-2 border-white shadow-[0_0_0_2px_rgba(0,0,0,0.65)] pointer-events-none flex items-center justify-center"
          style={{
            left: `${transform.focalPointX}%`,
            top: `${transform.focalPointY}%`,
            backgroundColor: accentColorHex,
          }}
        >
          <div className="w-1 h-1 bg-white rounded-full" />
        </div>
      </div>

      <div className="grid grid-cols-5 gap-1">
        {[
          { label: "Topo", x: 50, y: 0 },
          { label: "Centro", x: 50, y: 50 },
          { label: "Base", x: 50, y: 100 },
          { label: "Esq.", x: 0, y: 50 },
          { label: "Dir.", x: 100, y: 50 },
        ].map((preset) => (
          <button
            key={preset.label}
            type="button"
            onClick={() => onFocalPointChange(preset.x, preset.y)}
            className="py-1 text-[10px] rounded-md bg-zinc-900 border border-zinc-800 hover:border-zinc-600 text-zinc-400 hover:text-white"
          >
            {preset.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function RangeControl({
  label,
  value,
  min,
  max,
  step = 1,
  unit = "",
  icon,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  icon?: React.ReactNode;
  onChange: (nextValue: number) => void;
}) {
  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between text-[11px]">
        <span className="flex items-center gap-1.5 text-zinc-400">
          {icon} {label}
        </span>
        <span className="font-mono text-zinc-300">
          {value}
          {unit}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-purple-500 h-1.5 bg-zinc-800 rounded-lg cursor-pointer"
      />
    </div>
  );
}

// ============================================================================
// MAIN EDITOR COMPONENT
// ============================================================================

export default function ProfileStudioEditor() {
  const { status: sessionStatus } = useSession();
  const [historyStack, setHistoryStack] = useState<ProfileEditorState[]>(() => [
    loadSavedEditorState(),
  ]);
  const [historyPointer, setHistoryPointer] = useState(0);
  const editorState = historyStack[historyPointer];

  const [activeTab, setActiveTab] = useState<EditorTab>("media");
  const [previewDevice, setPreviewDevice] = useState<PreviewDevice>("mobile");
  const [expandedLinkId, setExpandedLinkId] = useState<string | null>(null);
  const [isExportSuccess, setIsExportSuccess] = useState(false);
  const [saveStatus, setSaveStatus] = useState<
    "idle" | "saving" | "saved" | "error"
  >("idle");
  const [saveError, setSaveError] = useState<string | null>(null);
  const hasLoadedDbRef = useRef(false);

  const importInputRef = useRef<HTMLInputElement>(null);

  // Carrega o perfil salvo no banco quando autenticado
  useEffect(() => {
    if (sessionStatus !== "authenticated" || hasLoadedDbRef.current) return;
    hasLoadedDbRef.current = true;

    let active = true;
    fetch("/api/profile")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data?.savedInDb || !data?.profile) return;
        setHistoryStack([data.profile]);
        setHistoryPointer(0);
        try {
          localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(data.profile));
        } catch {
          // Ignore quota exceeded errors
        }
      })
      .catch(() => {
        // Fallback silencioso para o localStorage
      });

    return () => {
      active = false;
    };
  }, [sessionStatus]);

  const handleSaveToDatabase = async () => {
    if (sessionStatus !== "authenticated") {
      signIn("google");
      return;
    }

    setSaveStatus("saving");
    setSaveError(null);
    try {
      const response = await fetch("/api/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ editorState }),
      });
      const payload = await response.json();
      if (!response.ok) {
        throw new Error(payload?.error || "Não foi possível salvar o perfil.");
      }

      try {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(editorState));
      } catch {
        // Ignore quota exceeded errors
      }
      setSaveStatus("saved");
      setTimeout(() => setSaveStatus("idle"), 2500);
    } catch (err) {
      setSaveStatus("error");
      setSaveError(
        err instanceof Error ? err.message : "Erro ao salvar no banco.",
      );
    }
  };

  const canUndo = historyPointer > 0;
  const canRedo = historyPointer < historyStack.length - 1;

  const updateEditorState = useCallback(
    (updater: (previous: ProfileEditorState) => ProfileEditorState) => {
      setHistoryStack((prevStack) => {
        const current = prevStack[historyPointer];
        const nextState = updater(current);
        const truncated = prevStack.slice(0, historyPointer + 1);
        const bounded = [...truncated, nextState].slice(-MAX_HISTORY_ENTRIES);
        setHistoryPointer(bounded.length - 1);
        return bounded;
      });
    },
    [historyPointer],
  );

  // Debounced auto-save
  useEffect(() => {
    const timerId = setTimeout(() => {
      try {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(editorState));
      } catch {
        // Ignore quota exceeded errors
      }
    }, AUTOSAVE_DEBOUNCE_MS);

    return () => clearTimeout(timerId);
  }, [editorState]);

  const handleUpdateLinkField = <K extends keyof ProfileLinkItem>(
    linkId: string,
    field: K,
    value: ProfileLinkItem[K],
  ) => {
    updateEditorState((prev) => ({
      ...prev,
      links: prev.links.map((item) =>
        item.id === linkId ? { ...item, [field]: value } : item,
      ),
    }));
  };

  const { openFilePicker: openBannerFilePicker } = useFilePicker({
    readAs: "DataURL",
    accept: "image/*",
    multiple: false,
    validators: [
      new FileAmountLimitValidator({ max: 1 }),
      new FileTypeValidator(["jpg", "jpeg", "png", "webp"]),
      new FileSizeValidator({ maxFileSize: 5 * 1024 * 1024 }),
    ],
    onFilesSuccessfullySelected: ({ filesContent }) => {
      if (filesContent[0]) {
        updateEditorState((prev) => ({
          ...prev,
          banner: {
            ...prev.banner,
            ...DEFAULT_IMAGE_TRANSFORM,
            imageUrl: filesContent[0].content,
          },
        }));
      }
    },
  });

  const { openFilePicker: openAvatarFilePicker } = useFilePicker({
    readAs: "DataURL",
    accept: "image/*",
    multiple: false,
    validators: [
      new FileAmountLimitValidator({ max: 1 }),
      new FileTypeValidator(["jpg", "jpeg", "png", "webp"]),
      new FileSizeValidator({ maxFileSize: 3 * 1024 * 1024 }),
    ],
    onFilesSuccessfullySelected: ({ filesContent }) => {
      if (filesContent[0]) {
        updateEditorState((prev) => ({
          ...prev,
          avatar: {
            ...prev.avatar,
            ...DEFAULT_IMAGE_TRANSFORM,
            imageUrl: filesContent[0].content,
          },
        }));
      }
    },
  });

  const handleExportConfigJson = () => {
    const blob = new Blob([JSON.stringify(editorState, null, 2)], {
      type: "application/json",
    });
    const downloadUrl = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = downloadUrl;
    anchor.download = `${editorState.username || "profile"}-config.json`;
    anchor.click();
    URL.revokeObjectURL(downloadUrl);

    setIsExportSuccess(true);
    setTimeout(() => setIsExportSuccess(false), 2000);
  };

  const handleImportConfigJson = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        updateEditorState(() => ({
          ...DEFAULT_EDITOR_STATE,
          ...parsed,
          banner: { ...DEFAULT_EDITOR_STATE.banner, ...parsed.banner },
          avatar: { ...DEFAULT_EDITOR_STATE.avatar, ...parsed.avatar },
        }));
      } catch {
        alert("Arquivo JSON inválido.");
      }
    };
    reader.readAsText(file);
    event.target.value = "";
  };

  const handleAddLink = (blockType: "link" | "header" = "link") => {
    const newId = `${blockType}-${Date.now()}`;
    updateEditorState((prev) => ({
      ...prev,
      links: [
        ...prev.links,
        {
          id: newId,
          blockType,
          label: blockType === "header" ? "Nova Seção" : "Novo Link",
          subtitle: "",
          badgeText: "",
          url: blockType === "header" ? "" : "https://",
          iconKey: "globe",
          isHighlighted: false,
          customBgColor: null,
          customTextColor: null,
          customBorderColor: null,
          textAlign: "left",
          animationEffect: "none",
          fullWidth: false,
          isVisible: true,
        },
      ],
    }));
    if (blockType === "link") setExpandedLinkId(newId);
  };

  const handleDuplicateLink = (linkItem: ProfileLinkItem) => {
    const duplicated: ProfileLinkItem = {
      ...linkItem,
      id: `link-${Date.now()}`,
      label: `${linkItem.label} (Cópia)`,
    };
    updateEditorState((prev) => {
      const idx = prev.links.findIndex((item) => item.id === linkItem.id);
      const nextLinks = [...prev.links];
      nextLinks.splice(idx + 1, 0, duplicated);
      return { ...prev, links: nextLinks };
    });
  };

  const handleDeleteLink = (linkId: string) => {
    if (expandedLinkId === linkId) setExpandedLinkId(null);
    updateEditorState((prev) => ({
      ...prev,
      links: prev.links.filter((item) => item.id !== linkId),
    }));
  };

  const handleAddQuickSocial = () => {
    updateEditorState((prev) => ({
      ...prev,
      quickSocials: [
        ...prev.quickSocials,
        { id: `soc-${Date.now()}`, iconKey: "globe", url: "https://" },
      ],
    }));
  };

  const getResolvedSurfaceHex = () => {
    if (editorState.backgroundPreset === "light") return "#f4f4f5";
    if (
      editorState.backgroundPreset === "custom" ||
      editorState.backgroundPreset === "custom-gradient"
    ) {
      return editorState.customBackgroundHex;
    }
    return "#09090b";
  };

  const getPreviewBackgroundClass = () => {
    switch (editorState.backgroundPreset) {
      case "light":
        return "bg-zinc-100 text-zinc-900";
      case "gradient":
        return "bg-gradient-to-b from-zinc-900 via-purple-950/50 to-zinc-950 text-white";
      case "grid":
        return "bg-zinc-950 text-white bg-[radial-gradient(#27272a_1px,transparent_1px)] [background-size:16px_16px]";
      case "custom":
      case "custom-gradient":
        return "";
      default:
        return "bg-zinc-950 text-white";
    }
  };

  const getPreviewBackgroundStyle = (): React.CSSProperties | undefined => {
    if (editorState.backgroundPreset === "custom") {
      return {
        backgroundColor: editorState.customBackgroundHex,
        color: editorState.customTextColorHex,
      };
    }
    if (editorState.backgroundPreset === "custom-gradient") {
      return {
        background: `linear-gradient(${editorState.gradientAngleDeg}deg, ${editorState.customBackgroundHex} 0%, ${editorState.customGradientEndHex} 100%)`,
        color: editorState.customTextColorHex,
      };
    }
    return undefined;
  };

  const getPatternOverlayStyle = (): React.CSSProperties | undefined => {
    if (editorState.backgroundPattern === "dots") {
      return {
        backgroundImage:
          "radial-gradient(rgba(255,255,255,0.14) 1px, transparent 1px)",
        backgroundSize: "16px 16px",
      };
    }
    if (editorState.backgroundPattern === "grid") {
      return {
        backgroundImage:
          "linear-gradient(to right, rgba(255,255,255,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.07) 1px, transparent 1px)",
        backgroundSize: "20px 20px",
      };
    }
    return undefined;
  };

  const getHeaderAlignmentClass = () => {
    if (editorState.avatar.alignment === "left") return "items-start text-left";
    if (editorState.avatar.alignment === "right") return "items-end text-right";
    return "items-center text-center";
  };

  const getCardPaddingClass = (isHero: boolean) => {
    if (editorState.cardDensity === "compact") return isHero ? "py-3" : "py-2";
    if (editorState.cardDensity === "spacious") return isHero ? "py-5" : "py-4";
    return isHero ? "py-4" : "py-3";
  };

  const getCardShadowClass = () => {
    switch (editorState.cardShadowPreset) {
      case "soft":
        return "shadow-md";
      case "hard":
        return "shadow-[4px_4px_0px_rgba(0,0,0,0.85)]";
      case "none":
        return "shadow-none";
      default:
        return "";
    }
  };

  const getLinkCardStyleClass = (linkItem: ProfileLinkItem) => {
    const hasCustomBg = Boolean(linkItem.customBgColor);
    const hasCustomBorder = Boolean(linkItem.customBorderColor);
    const shadowClass = getCardShadowClass();

    if (linkItem.isHighlighted || hasCustomBg) {
      return `${hasCustomBorder ? "" : "border-transparent"} ${shadowClass}`;
    }

    const isLight = editorState.backgroundPreset === "light";

    switch (editorState.cardStylePreset) {
      case "glass":
        return isLight
          ? `bg-white/75 border-white/80 backdrop-blur-sm ${shadowClass}`
          : `bg-white/10 border-white/15 hover:bg-white/15 backdrop-blur-md ${shadowClass}`;
      case "outline":
        return isLight
          ? `bg-transparent border-zinc-400 hover:border-zinc-900 ${shadowClass}`
          : `bg-transparent border-current/30 hover:border-current ${shadowClass}`;
      case "brutalist":
        return isLight
          ? "bg-white border-2 border-zinc-900 shadow-[4px_4px_0px_#18181b]"
          : "bg-zinc-900 border-2 border-white shadow-[4px_4px_0px_#ffffff]";
      default:
        return isLight
          ? `bg-white border-zinc-200 ${shadowClass}`
          : `bg-zinc-900 border-zinc-800 hover:border-zinc-700 ${shadowClass}`;
    }
  };

  const getLinkInlineStyle = (
    linkItem: ProfileLinkItem,
  ): React.CSSProperties => {
    const style: React.CSSProperties = {};

    if (linkItem.customBgColor) {
      style.backgroundColor = linkItem.customBgColor;
    } else if (linkItem.isHighlighted) {
      style.backgroundColor = editorState.accentColorHex;
    }

    if (linkItem.customTextColor) {
      style.color = linkItem.customTextColor;
    } else if (linkItem.isHighlighted) {
      style.color = "#ffffff";
    }

    if (linkItem.customBorderColor) {
      style.borderColor = linkItem.customBorderColor;
    }

    if (
      linkItem.animationEffect === "glow" ||
      editorState.cardShadowPreset === "neon"
    ) {
      const glowColor = linkItem.customBgColor || editorState.accentColorHex;
      style.boxShadow = `0 0 18px ${glowColor}66`;
    }

    return style;
  };

  const getLinkAnimationClass = (effect?: LinkAnimationPreset) => {
    switch (effect) {
      case "pulse":
        return "animate-pulse";
      case "lift":
        return "hover:-translate-y-1 hover:shadow-xl";
      default:
        return "hover:scale-[1.01] active:scale-[0.98]";
    }
  };

  const navigationTabs: {
    id: EditorTab;
    label: string;
    icon: React.ReactNode;
  }[] = [
    { id: "media", label: "Imagens", icon: <ImageIcon size={15} /> },
    { id: "profile", label: "Perfil", icon: <User size={15} /> },
    { id: "appearance", label: "Estilo", icon: <Palette size={15} /> },
    { id: "links", label: "Links", icon: <LinkIcon size={15} /> },
  ];

  const visibleLinks = editorState.links.filter(
    (item) => item.isVisible !== false,
  );
  const showHeaderBanner =
    editorState.banner.position === "top" ||
    editorState.banner.position === "card";
  const effectiveAvatarMarginTop = showHeaderBanner
    ? editorState.avatar.verticalOffsetPx
    : Math.max(24, editorState.avatar.verticalOffsetPx + 72);

  return (
    <>
      <Head>
        <title>Editor · Hipe</title>
      </Head>
      <div className="min-h-screen bg-zinc-950 pt-20 text-zinc-100 flex flex-col">
        {/* TOP TOOLBAR */}
        <header className="border-b border-zinc-800/80 px-5 py-2.5 flex items-center justify-between flex-wrap gap-2 max-w-[1600px] w-full mx-auto">
          <span className="text-xs font-semibold tracking-wide text-zinc-300 flex items-center gap-2">
            <Sparkles size={14} className="text-purple-400" /> Profile Studio
          </span>
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => canUndo && setHistoryPointer((p) => p - 1)}
              disabled={!canUndo}
              title="Desfazer"
              className="p-1.5 rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-300 disabled:opacity-35 hover:border-zinc-700"
            >
              <Undo2 size={14} />
            </button>
            <button
              onClick={() => canRedo && setHistoryPointer((p) => p + 1)}
              disabled={!canRedo}
              title="Refazer"
              className="p-1.5 rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-300 disabled:opacity-35 hover:border-zinc-700"
            >
              <Redo2 size={14} />
            </button>
            <input
              ref={importInputRef}
              type="file"
              accept=".json"
              onChange={handleImportConfigJson}
              className="hidden"
            />
            <button
              onClick={() => importInputRef.current?.click()}
              className="px-2.5 py-1.5 rounded-lg border border-zinc-800 bg-zinc-900 text-[11px] text-zinc-300 hover:text-white flex items-center gap-1"
            >
              <Upload size={12} /> Importar
            </button>
            <button
              onClick={handleExportConfigJson}
              className="px-2.5 py-1.5 rounded-lg border border-zinc-800 bg-zinc-900 text-[11px] text-zinc-300 hover:text-white flex items-center gap-1"
            >
              {isExportSuccess ? (
                <Check size={12} className="text-emerald-400" />
              ) : (
                <Download size={12} />
              )}
              {isExportSuccess ? "Salvo!" : "Exportar"}
            </button>
            <button
              onClick={() => updateEditorState(() => DEFAULT_EDITOR_STATE)}
              title="Resetar tudo para o padrão"
              className="px-2.5 py-1.5 rounded-lg border border-zinc-800 bg-zinc-900 text-[11px] text-zinc-400 hover:text-white flex items-center gap-1"
            >
              <RotateCcw size={12} /> Resetar
            </button>
            <Link
              href="/profile"
              className="px-2.5 py-1.5 rounded-lg border border-zinc-800 bg-zinc-900 text-[11px] text-zinc-200 hover:border-zinc-700 hover:text-white flex items-center gap-1"
            >
              <ExternalLink size={12} /> Ver perfil
            </Link>
            <button
              onClick={handleSaveToDatabase}
              disabled={saveStatus === "saving"}
              title={
                saveError ??
                (sessionStatus === "authenticated"
                  ? "Salvar alterações no banco de dados"
                  : "Entre com Google para salvar na nuvem")
              }
              className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-violet-600 via-fuchsia-500 to-orange-500 text-[11px] font-semibold text-white shadow-sm hover:opacity-95 disabled:opacity-60 flex items-center gap-1.5"
            >
              {saveStatus === "saving" ? (
                <Loader2 size={12} className="animate-spin" />
              ) : saveStatus === "saved" ? (
                <Check size={12} />
              ) : (
                <CloudUpload size={12} />
              )}
              {saveStatus === "saving"
                ? "Salvando..."
                : saveStatus === "saved"
                  ? "Salvo no perfil!"
                  : sessionStatus === "authenticated"
                    ? "Salvar perfil"
                    : "Entrar para salvar"}
            </button>
          </div>
        </header>
        {saveError && (
          <div className="mx-auto w-full max-w-[1600px] px-5 pt-2">
            <div className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-1.5 text-xs text-rose-300">
              {saveError}
            </div>
          </div>
        )}

        {/* SPLIT-SCREEN WORKSPACE */}
        <main className="flex-1 grid grid-cols-1 lg:grid-cols-12 max-w-[1600px] w-full mx-auto">
          {/* LEFT PANEL: CONTROLS */}
          <section className="lg:col-span-7 p-5 sm:p-6 border-r border-zinc-800/80 overflow-y-auto">
            {/* TAB NAVIGATION */}
            <div className="grid grid-cols-4 gap-1 p-1 bg-zinc-900 rounded-xl border border-zinc-800 mb-6">
              {navigationTabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center justify-center gap-1.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors ${
                    activeTab === tab.id
                      ? "bg-zinc-800 text-white border border-zinc-700/70"
                      : "text-zinc-400 hover:text-zinc-200 border border-transparent"
                  }`}
                >
                  {tab.icon}
                  <span className="hidden sm:inline">{tab.label}</span>
                </button>
              ))}
            </div>

            {/* TAB 1: MEDIA & IMAGE ENGINE */}
            {activeTab === "media" && (
              <div className="space-y-6">
                {/* BANNER SECTION */}
                <div className="p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-4">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <h2 className="text-sm font-semibold flex items-center gap-2">
                      <Layers size={15} className="text-purple-400" /> Banner &
                      Posição
                    </h2>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() =>
                          updateEditorState((prev) => ({
                            ...prev,
                            banner: {
                              ...prev.banner,
                              isFlippedHorizontal:
                                !prev.banner.isFlippedHorizontal,
                            },
                          }))
                        }
                        title="Espelhar horizontalmente"
                        className={`p-1.5 rounded-lg border text-xs ${
                          editorState.banner.isFlippedHorizontal
                            ? "border-purple-500 bg-purple-500/20 text-purple-300"
                            : "border-zinc-700 bg-zinc-800 text-zinc-300"
                        }`}
                      >
                        <FlipHorizontal2 size={14} />
                      </button>
                      <button
                        onClick={() =>
                          updateEditorState((prev) => ({
                            ...prev,
                            banner: {
                              ...prev.banner,
                              ...DEFAULT_IMAGE_TRANSFORM,
                              imageUrl: prev.banner.imageUrl,
                            },
                          }))
                        }
                        title="Resetar ajustes do banner"
                        className="p-1.5 rounded-lg border border-zinc-700 bg-zinc-800 text-zinc-300 hover:text-white"
                      >
                        <RotateCcw size={14} />
                      </button>
                      <button
                        onClick={() => openBannerFilePicker()}
                        className="text-xs bg-zinc-800 hover:bg-zinc-700 px-3 py-1.5 rounded-lg flex items-center gap-1.5"
                      >
                        <Upload size={13} />
                        <span>
                          {editorState?.banner?.imageUrl ? "Trocar" : "Upload"}
                        </span>
                      </button>
                      {editorState.banner.imageUrl && (
                        <button
                          onClick={() =>
                            updateEditorState((prev) => ({
                              ...prev,
                              banner: { ...prev.banner, imageUrl: null },
                            }))
                          }
                          className="p-1.5 bg-red-500/15 text-red-400 hover:bg-red-500/25 rounded-lg"
                        >
                          <X size={14} />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* BANNER POSITION SELECTOR */}
                  <div className="space-y-1.5">
                    <span className="text-[11px] text-zinc-400">
                      Modo / Posição do Banner
                    </span>
                    <div className="grid grid-cols-4 gap-1.5">
                      {(
                        [
                          { id: "top", label: "Topo Cheio" },
                          { id: "card", label: "Card Flutuante" },
                          { id: "background", label: "Fundo Total" },
                          { id: "hidden", label: "Oculto" },
                        ] as const
                      ).map((pos) => (
                        <button
                          key={pos.id}
                          onClick={() =>
                            updateEditorState((prev) => ({
                              ...prev,
                              banner: { ...prev.banner, position: pos.id },
                            }))
                          }
                          className={`py-1.5 px-1 text-[11px] rounded-lg border ${
                            editorState.banner.position === pos.id
                              ? "border-purple-500 bg-purple-500/15 text-white"
                              : "border-zinc-800 bg-zinc-950 text-zinc-400"
                          }`}
                        >
                          {pos.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {editorState.banner.position !== "hidden" && (
                    <>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <FocalPointSelector
                          transform={editorState.banner}
                          accentColorHex={editorState.accentColorHex}
                          heightClass="h-40"
                          onFocalPointChange={(focalPointX, focalPointY) =>
                            updateEditorState((prev) => ({
                              ...prev,
                              banner: {
                                ...prev.banner,
                                focalPointX,
                                focalPointY,
                              },
                            }))
                          }
                        />

                        <div className="space-y-2.5">
                          <RangeControl
                            label="Zoom"
                            icon={<ZoomIn size={12} />}
                            value={editorState.banner.zoomScale}
                            min={1}
                            max={2.5}
                            step={0.05}
                            unit="x"
                            onChange={(zoomScale) =>
                              updateEditorState((prev) => ({
                                ...prev,
                                banner: { ...prev.banner, zoomScale },
                              }))
                            }
                          />
                          <RangeControl
                            label="Rotação"
                            icon={<RotateCw size={12} />}
                            value={editorState.banner.rotationDeg}
                            min={-180}
                            max={180}
                            unit="°"
                            onChange={(rotationDeg) =>
                              updateEditorState((prev) => ({
                                ...prev,
                                banner: { ...prev.banner, rotationDeg },
                              }))
                            }
                          />
                          {showHeaderBanner && (
                            <RangeControl
                              label="Altura"
                              value={editorState.banner.heightPx}
                              min={100}
                              max={260}
                              unit="px"
                              onChange={(heightPx) =>
                                updateEditorState((prev) => ({
                                  ...prev,
                                  banner: { ...prev.banner, heightPx },
                                }))
                              }
                            />
                          )}
                          {editorState.banner.position === "card" && (
                            <RangeControl
                              label="Arredondamento do Card"
                              value={editorState.banner.borderRadiusPx}
                              min={0}
                              max={32}
                              unit="px"
                              onChange={(borderRadiusPx) =>
                                updateEditorState((prev) => ({
                                  ...prev,
                                  banner: { ...prev.banner, borderRadiusPx },
                                }))
                              }
                            />
                          )}
                          <RangeControl
                            label="Escurecimento (Overlay)"
                            icon={<SunMedium size={12} />}
                            value={editorState.banner.overlayOpacityPercent}
                            min={0}
                            max={85}
                            unit="%"
                            onChange={(overlayOpacityPercent) =>
                              updateEditorState((prev) => ({
                                ...prev,
                                banner: {
                                  ...prev.banner,
                                  overlayOpacityPercent,
                                },
                              }))
                            }
                          />
                          {editorState.banner.position === "top" && (
                            <label className="flex items-center justify-between text-xs text-zinc-300 pt-1 cursor-pointer">
                              <span>Degradê suave na base</span>
                              <input
                                type="checkbox"
                                checked={editorState.banner.hasBottomFade}
                                onChange={(e) =>
                                  updateEditorState((prev) => ({
                                    ...prev,
                                    banner: {
                                      ...prev.banner,
                                      hasBottomFade: e.target.checked,
                                    },
                                  }))
                                }
                                className="accent-purple-500 w-4 h-4"
                              />
                            </label>
                          )}
                        </div>
                      </div>

                      {/* Banner Color Filters */}
                      <div className="pt-3 border-t border-zinc-800/80 grid grid-cols-2 sm:grid-cols-4 gap-3">
                        <RangeControl
                          label="Brilho"
                          icon={<SunMedium size={11} />}
                          value={editorState.banner.brightnessPercent}
                          min={50}
                          max={150}
                          unit="%"
                          onChange={(brightnessPercent) =>
                            updateEditorState((prev) => ({
                              ...prev,
                              banner: { ...prev.banner, brightnessPercent },
                            }))
                          }
                        />
                        <RangeControl
                          label="Contraste"
                          icon={<Contrast size={11} />}
                          value={editorState.banner.contrastPercent}
                          min={50}
                          max={150}
                          unit="%"
                          onChange={(contrastPercent) =>
                            updateEditorState((prev) => ({
                              ...prev,
                              banner: { ...prev.banner, contrastPercent },
                            }))
                          }
                        />
                        <RangeControl
                          label="Saturação"
                          value={editorState.banner.saturationPercent}
                          min={0}
                          max={200}
                          unit="%"
                          onChange={(saturationPercent) =>
                            updateEditorState((prev) => ({
                              ...prev,
                              banner: { ...prev.banner, saturationPercent },
                            }))
                          }
                        />
                        <RangeControl
                          label="Desfoque"
                          icon={<Droplets size={11} />}
                          value={editorState.banner.blurPx}
                          min={0}
                          max={12}
                          unit="px"
                          onChange={(blurPx) =>
                            updateEditorState((prev) => ({
                              ...prev,
                              banner: { ...prev.banner, blurPx },
                            }))
                          }
                        />
                      </div>
                    </>
                  )}
                </div>

                {/* AVATAR SECTION */}
                <div className="p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-4">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <h2 className="text-sm font-semibold flex items-center gap-2">
                      <User size={15} className="text-purple-400" /> Avatar &
                      Posicionamento
                    </h2>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() =>
                          updateEditorState((prev) => ({
                            ...prev,
                            avatar: {
                              ...prev.avatar,
                              isFlippedHorizontal:
                                !prev.avatar.isFlippedHorizontal,
                            },
                          }))
                        }
                        title="Espelhar avatar"
                        className={`p-1.5 rounded-lg border text-xs ${
                          editorState.avatar.isFlippedHorizontal
                            ? "border-purple-500 bg-purple-500/20 text-purple-300"
                            : "border-zinc-700 bg-zinc-800 text-zinc-300"
                        }`}
                      >
                        <FlipHorizontal2 size={14} />
                      </button>
                      <button
                        onClick={() => openAvatarFilePicker()}
                        className="text-xs bg-zinc-800 hover:bg-zinc-700 px-3 py-1.5 rounded-lg flex items-center gap-1.5"
                      >
                        <Upload size={13} />{" "}
                        {editorState.avatar.imageUrl ? "Trocar" : "Upload"}
                      </button>
                      {editorState.avatar.imageUrl && (
                        <button
                          onClick={() =>
                            updateEditorState((prev) => ({
                              ...prev,
                              avatar: { ...prev.avatar, imageUrl: null },
                            }))
                          }
                          className="p-1.5 bg-red-500/15 text-red-400 hover:bg-red-500/25 rounded-lg"
                        >
                          <X size={14} />
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <FocalPointSelector
                      transform={editorState.avatar}
                      accentColorHex={editorState.accentColorHex}
                      heightClass="h-40"
                      onFocalPointChange={(focalPointX, focalPointY) =>
                        updateEditorState((prev) => ({
                          ...prev,
                          avatar: { ...prev.avatar, focalPointX, focalPointY },
                        }))
                      }
                    />

                    <div className="space-y-2.5">
                      <RangeControl
                        label="Tamanho do Avatar"
                        value={editorState.avatar.sizePx}
                        min={64}
                        max={140}
                        unit="px"
                        onChange={(sizePx) =>
                          updateEditorState((prev) => ({
                            ...prev,
                            avatar: { ...prev.avatar, sizePx },
                          }))
                        }
                      />
                      <RangeControl
                        label="Zoom do Avatar"
                        icon={<ZoomIn size={12} />}
                        value={editorState.avatar.zoomScale}
                        min={1}
                        max={2.5}
                        step={0.05}
                        unit="x"
                        onChange={(zoomScale) =>
                          updateEditorState((prev) => ({
                            ...prev,
                            avatar: { ...prev.avatar, zoomScale },
                          }))
                        }
                      />
                      <RangeControl
                        label="Espessura da Borda"
                        value={editorState.avatar.borderWidthPx}
                        min={0}
                        max={8}
                        unit="px"
                        onChange={(borderWidthPx) =>
                          updateEditorState((prev) => ({
                            ...prev,
                            avatar: { ...prev.avatar, borderWidthPx },
                          }))
                        }
                      />
                      {showHeaderBanner && (
                        <RangeControl
                          label="Sobreposição Vertical"
                          value={editorState.avatar.verticalOffsetPx}
                          min={-76}
                          max={24}
                          unit="px"
                          onChange={(verticalOffsetPx) =>
                            updateEditorState((prev) => ({
                              ...prev,
                              avatar: { ...prev.avatar, verticalOffsetPx },
                            }))
                          }
                        />
                      )}

                      <label className="flex items-center justify-between text-xs text-zinc-300 pt-1 cursor-pointer">
                        <span>Anel colorido de destaque</span>
                        <input
                          type="checkbox"
                          checked={editorState.avatar.hasAccentRing}
                          onChange={(e) =>
                            updateEditorState((prev) => ({
                              ...prev,
                              avatar: {
                                ...prev.avatar,
                                hasAccentRing: e.target.checked,
                              },
                            }))
                          }
                          className="accent-purple-500 w-4 h-4"
                        />
                      </label>

                      <div className="grid grid-cols-3 gap-1.5 pt-1">
                        {(
                          [
                            {
                              id: "left",
                              icon: <AlignLeft size={13} />,
                              label: "Esq.",
                            },
                            {
                              id: "center",
                              icon: <AlignCenter size={13} />,
                              label: "Centro",
                            },
                            {
                              id: "right",
                              icon: <AlignRight size={13} />,
                              label: "Dir.",
                            },
                          ] as const
                        ).map((option) => (
                          <button
                            key={option.id}
                            onClick={() =>
                              updateEditorState((prev) => ({
                                ...prev,
                                avatar: {
                                  ...prev.avatar,
                                  alignment: option.id,
                                },
                              }))
                            }
                            className={`flex items-center justify-center gap-1 py-1.5 text-xs rounded-lg border ${
                              editorState.avatar.alignment === option.id
                                ? "border-purple-500 bg-purple-500/15 text-white"
                                : "border-zinc-800 bg-zinc-950 text-zinc-400"
                            }`}
                          >
                            {option.icon} {option.label}
                          </button>
                        ))}
                      </div>

                      <div className="grid grid-cols-3 gap-1.5">
                        {(
                          [
                            { id: "rounded-full", label: "Círculo" },
                            { id: "rounded-2xl", label: "Squircle" },
                            { id: "rounded-none", label: "Quadrado" },
                          ] as const
                        ).map((shapeOption) => (
                          <button
                            key={shapeOption.id}
                            onClick={() =>
                              updateEditorState((prev) => ({
                                ...prev,
                                avatar: {
                                  ...prev.avatar,
                                  shape: shapeOption.id,
                                },
                              }))
                            }
                            className={`py-1.5 text-[11px] rounded-lg border ${
                              editorState.avatar.shape === shapeOption.id
                                ? "border-purple-500 bg-purple-500/15 text-white"
                                : "border-zinc-800 bg-zinc-950 text-zinc-400"
                            }`}
                          >
                            {shapeOption.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: PROFILE DETAILS */}
            {activeTab === "profile" && (
              <div className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-zinc-400">
                      Nome de Exibição
                    </label>
                    <input
                      type="text"
                      value={editorState.displayName}
                      onChange={(e) =>
                        updateEditorState((prev) => ({
                          ...prev,
                          displayName: e.target.value,
                        }))
                      }
                      className="w-full bg-zinc-900 border border-zinc-800 focus:border-purple-500 rounded-xl px-3.5 py-2.5 text-sm outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-zinc-400">
                      Username
                    </label>
                    <div className="relative flex items-center">
                      <AtSign
                        size={15}
                        className="absolute left-3.5 text-zinc-500"
                      />
                      <input
                        type="text"
                        value={editorState.username}
                        onChange={(e) =>
                          updateEditorState((prev) => ({
                            ...prev,
                            username: e.target.value,
                          }))
                        }
                        className="w-full bg-zinc-900 border border-zinc-800 focus:border-purple-500 rounded-xl pl-10 pr-3.5 py-2.5 text-sm outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-zinc-400">
                      Status / Etiqueta (opcional)
                    </label>
                    <input
                      type="text"
                      placeholder="Ex: 🟢 Disponível para freelas"
                      value={editorState.statusText}
                      onChange={(e) =>
                        updateEditorState((prev) => ({
                          ...prev,
                          statusText: e.target.value,
                        }))
                      }
                      className="w-full bg-zinc-900 border border-zinc-800 focus:border-purple-500 rounded-xl px-3.5 py-2.5 text-sm outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-zinc-400">
                      Tamanho do Nome
                    </label>
                    <div className="grid grid-cols-4 gap-1.5">
                      {(
                        [
                          { id: "text-base", label: "P" },
                          { id: "text-lg", label: "M" },
                          { id: "text-xl", label: "G" },
                          { id: "text-2xl", label: "GG" },
                        ] as const
                      ).map((sz) => (
                        <button
                          key={sz.id}
                          onClick={() =>
                            updateEditorState((prev) => ({
                              ...prev,
                              nameSize: sz.id,
                            }))
                          }
                          className={`py-2 text-xs rounded-lg border ${
                            editorState.nameSize === sz.id
                              ? "border-purple-500 bg-purple-500/15 text-white"
                              : "border-zinc-800 bg-zinc-900 text-zinc-400"
                          }`}
                        >
                          {sz.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* PROFILE TOGGLES */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <label className="flex items-center justify-between p-3 rounded-xl bg-zinc-900/60 border border-zinc-800 cursor-pointer">
                    <span className="flex items-center gap-1.5 text-xs text-zinc-200">
                      <BadgeCheck
                        size={15}
                        style={{ color: editorState.accentColorHex }}
                      />
                      Verificado
                    </span>
                    <input
                      type="checkbox"
                      checked={editorState.isVerified}
                      onChange={(e) =>
                        updateEditorState((prev) => ({
                          ...prev,
                          isVerified: e.target.checked,
                        }))
                      }
                      className="accent-purple-500 w-4 h-4"
                    />
                  </label>

                  <label className="flex items-center justify-between p-3 rounded-xl bg-zinc-900/60 border border-zinc-800 cursor-pointer">
                    <span className="text-xs text-zinc-200">Nome Degradê</span>
                    <input
                      type="checkbox"
                      checked={editorState.isNameGradient}
                      onChange={(e) =>
                        updateEditorState((prev) => ({
                          ...prev,
                          isNameGradient: e.target.checked,
                        }))
                      }
                      className="accent-purple-500 w-4 h-4"
                    />
                  </label>

                  <label className="flex items-center justify-between p-3 rounded-xl bg-zinc-900/60 border border-zinc-800 cursor-pointer">
                    <span className="text-xs text-zinc-200">
                      Card no Cabeçalho
                    </span>
                    <input
                      type="checkbox"
                      checked={editorState.hasProfileCard}
                      onChange={(e) =>
                        updateEditorState((prev) => ({
                          ...prev,
                          hasProfileCard: e.target.checked,
                        }))
                      }
                      className="accent-purple-500 w-4 h-4"
                    />
                  </label>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-zinc-400">
                    Biografia (suporta Markdown: **negrito**, *itálico*,
                    [link](url))
                  </label>
                  <textarea
                    rows={3}
                    value={editorState.biography}
                    onChange={(e) =>
                      updateEditorState((prev) => ({
                        ...prev,
                        biography: e.target.value,
                      }))
                    }
                    className="w-full bg-zinc-900 border border-zinc-800 focus:border-purple-500 rounded-xl p-3.5 text-sm outline-none resize-none"
                  />
                </div>

                {/* QUICK SOCIAL ICONS BAR */}
                <div className="p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-zinc-300">
                      Ícones Rápidos (abaixo da bio)
                    </span>
                    <button
                      onClick={handleAddQuickSocial}
                      className="text-xs bg-zinc-800 hover:bg-zinc-700 px-2.5 py-1 rounded-lg flex items-center gap-1"
                    >
                      <Plus size={12} /> Adicionar
                    </button>
                  </div>

                  <div className="space-y-2">
                    {editorState.quickSocials.map((soc) => (
                      <div key={soc.id} className="flex items-center gap-2">
                        <IconPickerDropdown
                          value={soc.iconKey}
                          onChange={(nextIcon) =>
                            updateEditorState((prev) => ({
                              ...prev,
                              quickSocials: prev.quickSocials.map((item) =>
                                item.id === soc.id
                                  ? { ...item, iconKey: nextIcon }
                                  : item,
                              ),
                            }))
                          }
                        />
                        <input
                          type="text"
                          value={soc.url}
                          onChange={(e) =>
                            updateEditorState((prev) => ({
                              ...prev,
                              quickSocials: prev.quickSocials.map((item) =>
                                item.id === soc.id
                                  ? { ...item, url: e.target.value }
                                  : item,
                              ),
                            }))
                          }
                          placeholder="https://..."
                          className="flex-1 bg-zinc-950 border border-zinc-800 rounded-lg px-2.5 py-1.5 text-xs text-zinc-300 outline-none focus:border-purple-500"
                        />
                        <button
                          onClick={() =>
                            updateEditorState((prev) => ({
                              ...prev,
                              quickSocials: prev.quickSocials.filter(
                                (item) => item.id !== soc.id,
                              ),
                            }))
                          }
                          className="p-1.5 text-zinc-500 hover:text-red-400"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: APPEARANCE & THEME */}
            {activeTab === "appearance" && (
              <div className="space-y-6">
                {/* 1-CLICK THEME PRESETS */}
                <div className="space-y-2.5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
                    <Wand2 size={14} className="text-purple-400" /> Temas
                    Prontos (1 Clique)
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {QUICK_THEME_PRESETS.map((theme) => (
                      <button
                        key={theme.id}
                        onClick={() =>
                          updateEditorState((prev) => ({
                            ...prev,
                            ...theme.patch,
                          }))
                        }
                        className="p-2 rounded-xl border border-zinc-800 bg-zinc-900 hover:border-purple-500 text-left space-y-1.5 transition-colors"
                      >
                        <div
                          className="w-full h-7 rounded-lg border border-white/10"
                          style={{ background: theme.previewBg }}
                        />
                        <span className="text-[11px] font-medium text-zinc-300 block truncate">
                          {theme.label}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2.5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
                    <LayoutGrid size={14} className="text-purple-400" />{" "}
                    Estrutura & Largura
                  </span>
                  <div className="grid grid-cols-3 gap-3">
                    {(
                      [
                        { id: "grid", label: "Grid 2 Cols" },
                        { id: "list", label: "Lista Clássica" },
                        { id: "bento", label: "Bento Destaque" },
                      ] as const
                    ).map((variant) => (
                      <button
                        key={variant.id}
                        onClick={() =>
                          updateEditorState((prev) => ({
                            ...prev,
                            layoutVariant: variant.id,
                          }))
                        }
                        className={`py-3 px-2 rounded-xl border text-xs font-medium ${
                          editorState.layoutVariant === variant.id
                            ? "border-purple-500 bg-purple-500/15 text-white"
                            : "border-zinc-800 bg-zinc-900 text-zinc-400"
                        }`}
                      >
                        {variant.label}
                      </button>
                    ))}
                  </div>
                  <RangeControl
                    label="Largura Máxima do Conteúdo (Desktop)"
                    value={editorState.contentMaxWidthPx}
                    min={340}
                    max={680}
                    step={10}
                    unit="px"
                    onChange={(contentMaxWidthPx) =>
                      updateEditorState((prev) => ({
                        ...prev,
                        contentMaxWidthPx,
                      }))
                    }
                  />
                </div>

                <div className="space-y-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
                    <Sliders size={14} className="text-purple-400" /> Estilo,
                    Sombra & Densidade
                  </span>
                  <div className="grid grid-cols-4 gap-2">
                    {(["solid", "glass", "outline", "brutalist"] as const).map(
                      (preset) => (
                        <button
                          key={preset}
                          onClick={() =>
                            updateEditorState((prev) => ({
                              ...prev,
                              cardStylePreset: preset,
                            }))
                          }
                          className={`py-2 text-xs capitalize rounded-lg border ${
                            editorState.cardStylePreset === preset
                              ? "border-purple-500 bg-purple-500/15 text-white"
                              : "border-zinc-800 bg-zinc-900 text-zinc-400"
                          }`}
                        >
                          {preset}
                        </button>
                      ),
                    )}
                  </div>

                  <div className="grid grid-cols-4 gap-2">
                    {(
                      [
                        { id: "none", label: "Sem Sombra" },
                        { id: "soft", label: "Suave" },
                        { id: "hard", label: "Sólida" },
                        { id: "neon", label: "Neon" },
                      ] as const
                    ).map((sh) => (
                      <button
                        key={sh.id}
                        onClick={() =>
                          updateEditorState((prev) => ({
                            ...prev,
                            cardShadowPreset: sh.id,
                          }))
                        }
                        className={`py-1.5 text-[11px] rounded-lg border ${
                          editorState.cardShadowPreset === sh.id
                            ? "border-purple-500 bg-purple-500/15 text-white"
                            : "border-zinc-800 bg-zinc-900 text-zinc-400"
                        }`}
                      >
                        {sh.label}
                      </button>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                    <div className="space-y-1.5">
                      <span className="text-[11px] text-zinc-400">
                        Altura dos Botões
                      </span>
                      <div className="grid grid-cols-3 gap-1.5">
                        {(
                          [
                            { id: "compact", label: "Compacto" },
                            { id: "normal", label: "Normal" },
                            { id: "spacious", label: "Espaçoso" },
                          ] as const
                        ).map((density) => (
                          <button
                            key={density.id}
                            onClick={() =>
                              updateEditorState((prev) => ({
                                ...prev,
                                cardDensity: density.id,
                              }))
                            }
                            className={`py-1.5 text-[11px] rounded-lg border ${
                              editorState.cardDensity === density.id
                                ? "border-purple-500 bg-purple-500/15 text-white"
                                : "border-zinc-800 bg-zinc-900 text-zinc-400"
                            }`}
                          >
                            {density.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <RangeControl
                      label="Espaço entre Links"
                      value={editorState.linksGapPx}
                      min={4}
                      max={24}
                      unit="px"
                      onChange={(linksGapPx) =>
                        updateEditorState((prev) => ({ ...prev, linksGapPx }))
                      }
                    />
                  </div>
                </div>

                {/* ACCENT COLORS */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                      Cor Principal (Accent)
                    </span>
                    <div className="flex flex-wrap items-center gap-2">
                      {ACCENT_COLOR_SWATCHES.map((hex) => (
                        <button
                          key={hex}
                          onClick={() =>
                            updateEditorState((prev) => ({
                              ...prev,
                              accentColorHex: hex,
                            }))
                          }
                          className={`w-7 h-7 rounded-full flex items-center justify-center ${
                            editorState.accentColorHex === hex
                              ? "ring-2 ring-white ring-offset-2 ring-offset-zinc-950"
                              : ""
                          }`}
                          style={{ backgroundColor: hex }}
                        >
                          {editorState.accentColorHex === hex && (
                            <Check size={13} className="text-white" />
                          )}
                        </button>
                      ))}
                      <input
                        type="color"
                        value={editorState.accentColorHex}
                        onChange={(e) =>
                          updateEditorState((prev) => ({
                            ...prev,
                            accentColorHex: e.target.value,
                          }))
                        }
                        className="w-7 h-7 rounded-full bg-transparent cursor-pointer"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                      Cor Secundária (Degradê / Glow)
                    </span>
                    <div className="flex flex-wrap items-center gap-2">
                      {ACCENT_COLOR_SWATCHES.map((hex) => (
                        <button
                          key={hex}
                          onClick={() =>
                            updateEditorState((prev) => ({
                              ...prev,
                              secondaryAccentHex: hex,
                            }))
                          }
                          className={`w-7 h-7 rounded-full flex items-center justify-center ${
                            editorState.secondaryAccentHex === hex
                              ? "ring-2 ring-white ring-offset-2 ring-offset-zinc-950"
                              : ""
                          }`}
                          style={{ backgroundColor: hex }}
                        >
                          {editorState.secondaryAccentHex === hex && (
                            <Check size={13} className="text-white" />
                          )}
                        </button>
                      ))}
                      <input
                        type="color"
                        value={editorState.secondaryAccentHex}
                        onChange={(e) =>
                          updateEditorState((prev) => ({
                            ...prev,
                            secondaryAccentHex: e.target.value,
                          }))
                        }
                        className="w-7 h-7 rounded-full bg-transparent cursor-pointer"
                      />
                    </div>
                  </div>
                </div>

                {/* BACKGROUND PRESETS + CUSTOM COLORS + PATTERN + AMBIENT GLOW */}
                <div className="p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
                      <Paintbrush size={13} className="text-purple-400" /> Fundo
                      da Página
                    </span>
                    <label className="flex items-center gap-2 text-xs text-zinc-300 cursor-pointer">
                      <span>Luz Ambiente (Glow)</span>
                      <input
                        type="checkbox"
                        checked={editorState.hasAmbientGlow}
                        onChange={(e) =>
                          updateEditorState((prev) => ({
                            ...prev,
                            hasAmbientGlow: e.target.checked,
                          }))
                        }
                        className="accent-purple-500 w-3.5 h-3.5"
                      />
                    </label>
                  </div>

                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                    {(
                      [
                        { id: "dark", label: "Dark" },
                        { id: "light", label: "Light" },
                        { id: "gradient", label: "Roxo" },
                        { id: "grid", label: "Grid" },
                        { id: "custom", label: "Cor Sólida" },
                        { id: "custom-gradient", label: "Degradê" },
                      ] as const
                    ).map((preset) => (
                      <button
                        key={preset.id}
                        onClick={() =>
                          updateEditorState((prev) => ({
                            ...prev,
                            backgroundPreset: preset.id,
                          }))
                        }
                        className={`py-2 px-1 text-xs rounded-lg border ${
                          editorState.backgroundPreset === preset.id
                            ? "border-purple-500 bg-purple-500/15 text-white"
                            : "border-zinc-800 bg-zinc-950 text-zinc-400"
                        }`}
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-1">
                    <span className="text-xs text-zinc-400">
                      Textura sobre o fundo
                    </span>
                    <div className="flex gap-1.5">
                      {(
                        [
                          { id: "none", label: "Nenhuma" },
                          { id: "dots", label: "Pontos" },
                          { id: "grid", label: "Grade" },
                        ] as const
                      ).map((pat) => (
                        <button
                          key={pat.id}
                          onClick={() =>
                            updateEditorState((prev) => ({
                              ...prev,
                              backgroundPattern: pat.id,
                            }))
                          }
                          className={`px-2.5 py-1 text-[11px] rounded-md border ${
                            editorState.backgroundPattern === pat.id
                              ? "border-purple-500 bg-purple-500/15 text-white"
                              : "border-zinc-800 bg-zinc-950 text-zinc-400"
                          }`}
                        >
                          {pat.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {(editorState.backgroundPreset === "custom" ||
                    editorState.backgroundPreset === "custom-gradient") && (
                    <div className="pt-3 border-t border-zinc-800 space-y-4">
                      <div className="space-y-2">
                        <span className="text-xs text-zinc-400">
                          {editorState.backgroundPreset === "custom-gradient"
                            ? "Cor Inicial do Fundo"
                            : "Cor do Fundo"}
                        </span>
                        <div className="flex flex-wrap items-center gap-2">
                          {BACKGROUND_COLOR_SWATCHES.map((hex) => (
                            <button
                              key={hex}
                              onClick={() =>
                                updateEditorState((prev) => ({
                                  ...prev,
                                  customBackgroundHex: hex,
                                }))
                              }
                              className={`w-7 h-7 rounded-full border border-zinc-700 ${
                                editorState.customBackgroundHex === hex
                                  ? "ring-2 ring-purple-400 ring-offset-2 ring-offset-zinc-900"
                                  : ""
                              }`}
                              style={{ backgroundColor: hex }}
                            />
                          ))}
                          <input
                            type="color"
                            value={editorState.customBackgroundHex}
                            onChange={(e) =>
                              updateEditorState((prev) => ({
                                ...prev,
                                customBackgroundHex: e.target.value,
                              }))
                            }
                            className="w-7 h-7 rounded-full bg-transparent cursor-pointer"
                          />
                          <span className="text-[11px] font-mono text-zinc-500 uppercase">
                            {editorState.customBackgroundHex}
                          </span>
                        </div>
                      </div>

                      {editorState.backgroundPreset === "custom-gradient" && (
                        <>
                          <div className="space-y-2">
                            <span className="text-xs text-zinc-400">
                              Cor Final do Degradê
                            </span>
                            <div className="flex flex-wrap items-center gap-2">
                              {BACKGROUND_COLOR_SWATCHES.map((hex) => (
                                <button
                                  key={hex}
                                  onClick={() =>
                                    updateEditorState((prev) => ({
                                      ...prev,
                                      customGradientEndHex: hex,
                                    }))
                                  }
                                  className={`w-7 h-7 rounded-full border border-zinc-700 ${
                                    editorState.customGradientEndHex === hex
                                      ? "ring-2 ring-purple-400 ring-offset-2 ring-offset-zinc-900"
                                      : ""
                                  }`}
                                  style={{ backgroundColor: hex }}
                                />
                              ))}
                              <input
                                type="color"
                                value={editorState.customGradientEndHex}
                                onChange={(e) =>
                                  updateEditorState((prev) => ({
                                    ...prev,
                                    customGradientEndHex: e.target.value,
                                  }))
                                }
                                className="w-7 h-7 rounded-full bg-transparent cursor-pointer"
                              />
                              <span className="text-[11px] font-mono text-zinc-500 uppercase">
                                {editorState.customGradientEndHex}
                              </span>
                            </div>
                          </div>

                          <RangeControl
                            label="Ângulo do Degradê"
                            value={editorState.gradientAngleDeg}
                            min={0}
                            max={360}
                            unit="°"
                            onChange={(gradientAngleDeg) =>
                              updateEditorState((prev) => ({
                                ...prev,
                                gradientAngleDeg,
                              }))
                            }
                          />
                        </>
                      )}

                      <div className="space-y-2">
                        <span className="text-xs text-zinc-400">
                          Cor do Texto da Página
                        </span>
                        <div className="flex items-center gap-2">
                          {[
                            { label: "Branco", hex: "#ffffff" },
                            { label: "Preto", hex: "#18181b" },
                            { label: "Cinza", hex: "#d4d4d8" },
                          ].map((opt) => (
                            <button
                              key={opt.hex}
                              onClick={() =>
                                updateEditorState((prev) => ({
                                  ...prev,
                                  customTextColorHex: opt.hex,
                                }))
                              }
                              className={`px-2.5 py-1 text-xs rounded-lg border ${
                                editorState.customTextColorHex === opt.hex
                                  ? "border-purple-500 bg-purple-500/15 text-white"
                                  : "border-zinc-800 bg-zinc-950 text-zinc-400"
                              }`}
                            >
                              {opt.label}
                            </button>
                          ))}
                          <input
                            type="color"
                            value={editorState.customTextColorHex}
                            onChange={(e) =>
                              updateEditorState((prev) => ({
                                ...prev,
                                customTextColorHex: e.target.value,
                              }))
                            }
                            className="w-7 h-7 rounded-full bg-transparent cursor-pointer"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <span className="text-xs text-zinc-400 flex items-center gap-1">
                    <Type size={13} /> Tipografia, Espaçamento & Bordas
                  </span>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(["font-sans", "font-serif", "font-mono"] as const).map(
                      (fontPreset) => (
                        <button
                          key={fontPreset}
                          onClick={() =>
                            updateEditorState((prev) => ({
                              ...prev,
                              fontFamilyPreset: fontPreset,
                            }))
                          }
                          className={`py-2 text-xs rounded-lg border ${fontPreset} ${
                            editorState.fontFamilyPreset === fontPreset
                              ? "border-purple-500 bg-purple-500/15 text-white"
                              : "border-zinc-800 bg-zinc-900 text-zinc-400"
                          }`}
                        >
                          {fontPreset.replace("font-", "")}
                        </button>
                      ),
                    )}
                  </div>
                  <div className="grid grid-cols-3 gap-1.5 pt-1">
                    {(
                      [
                        { id: "tracking-tight", label: "Apertado" },
                        { id: "tracking-normal", label: "Normal" },
                        { id: "tracking-wide", label: "Espaçado" },
                      ] as const
                    ).map((sp) => (
                      <button
                        key={sp.id}
                        onClick={() =>
                          updateEditorState((prev) => ({
                            ...prev,
                            letterSpacing: sp.id,
                          }))
                        }
                        className={`py-1.5 text-[11px] rounded-lg border ${
                          editorState.letterSpacing === sp.id
                            ? "border-purple-500 bg-purple-500/15 text-white"
                            : "border-zinc-800 bg-zinc-900 text-zinc-400"
                        }`}
                      >
                        {sp.label}
                      </button>
                    ))}
                  </div>
                  <div className="grid grid-cols-4 gap-1.5 pt-1">
                    {(
                      [
                        { preset: "rounded-none", label: "0" },
                        { preset: "rounded-lg", label: "SM" },
                        { preset: "rounded-2xl", label: "LG" },
                        { preset: "rounded-full", label: "Full" },
                      ] as const
                    ).map((radiusOption) => (
                      <button
                        key={radiusOption.preset}
                        onClick={() =>
                          updateEditorState((prev) => ({
                            ...prev,
                            borderRadiusPreset: radiusOption.preset,
                          }))
                        }
                        className={`py-1.5 text-[11px] rounded-lg border ${
                          editorState.borderRadiusPreset === radiusOption.preset
                            ? "border-purple-500 bg-purple-500/15 text-white"
                            : "border-zinc-800 bg-zinc-900 text-zinc-400"
                        }`}
                      >
                        {radiusOption.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 4: LINKS & BLOCKS */}
            {activeTab === "links" && (
              <div className="space-y-4">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <span className="text-xs text-zinc-400">
                    Arraste para reordenar · Adicione links ou títulos de seção
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => handleAddLink("header")}
                      className="flex items-center gap-1.5 text-xs font-medium bg-zinc-900 border border-zinc-800 hover:border-zinc-700 px-3 py-2 rounded-lg"
                    >
                      <Heading size={13} /> Nova Seção
                    </button>
                    <button
                      onClick={() => handleAddLink("link")}
                      className="flex items-center gap-1.5 text-xs font-semibold bg-zinc-800 hover:bg-zinc-700 px-3 py-2 rounded-lg"
                    >
                      <Plus size={14} /> Novo Link
                    </button>
                  </div>
                </div>

                <Reorder.Group
                  axis="y"
                  values={editorState.links}
                  onReorder={(reorderedLinks) =>
                    updateEditorState((prev) => ({
                      ...prev,
                      links: reorderedLinks,
                    }))
                  }
                  className="space-y-2.5"
                >
                  {editorState.links.map((linkItem) => {
                    const isHeader = linkItem.blockType === "header";
                    const isExpanded = expandedLinkId === linkItem.id;
                    const isVisible = linkItem.isVisible !== false;

                    return (
                      <Reorder.Item
                        key={linkItem.id}
                        value={linkItem}
                        className={`border rounded-xl p-3 space-y-3 transition-opacity ${
                          isHeader
                            ? "bg-zinc-900/40 border-dashed border-zinc-700"
                            : "bg-zinc-900 border-zinc-800"
                        } ${isVisible ? "" : "opacity-55"}`}
                      >
                        <div className="flex items-center gap-2">
                          <GripVertical
                            size={17}
                            className="cursor-grab text-zinc-500 shrink-0"
                          />

                          {isHeader ? (
                            <div className="flex-1 flex items-center gap-2">
                              <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-zinc-800 text-zinc-400">
                                Seção
                              </span>
                              <input
                                type="text"
                                placeholder="Título da seção..."
                                value={linkItem.label}
                                onChange={(e) =>
                                  handleUpdateLinkField(
                                    linkItem.id,
                                    "label",
                                    e.target.value,
                                  )
                                }
                                className="flex-1 bg-zinc-950 border border-zinc-800 rounded-lg px-2.5 py-1.5 text-xs outline-none focus:border-purple-500"
                              />
                            </div>
                          ) : (
                            <>
                              <IconPickerDropdown
                                value={linkItem.iconKey}
                                onChange={(nextIcon) =>
                                  handleUpdateLinkField(
                                    linkItem.id,
                                    "iconKey",
                                    nextIcon,
                                  )
                                }
                              />

                              <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-2">
                                <input
                                  type="text"
                                  placeholder="Título do botão"
                                  value={linkItem.label}
                                  onChange={(e) =>
                                    handleUpdateLinkField(
                                      linkItem.id,
                                      "label",
                                      e.target.value,
                                    )
                                  }
                                  className="bg-zinc-950 border border-zinc-800 rounded-lg px-2.5 py-1.5 text-xs outline-none focus:border-purple-500"
                                />
                                <input
                                  type="text"
                                  placeholder="https://..."
                                  value={linkItem.url}
                                  onChange={(e) =>
                                    handleUpdateLinkField(
                                      linkItem.id,
                                      "url",
                                      e.target.value,
                                    )
                                  }
                                  className="bg-zinc-950 border border-zinc-800 rounded-lg px-2.5 py-1.5 text-xs text-zinc-400 outline-none focus:border-purple-500"
                                />
                              </div>
                            </>
                          )}

                          <div className="flex items-center gap-1 shrink-0">
                            {!isHeader && (
                              <>
                                <button
                                  onClick={() =>
                                    setExpandedLinkId(
                                      isExpanded ? null : linkItem.id,
                                    )
                                  }
                                  title="Cores e opções do botão"
                                  className={`p-2 rounded-lg border flex items-center gap-1 text-xs ${
                                    isExpanded ||
                                    linkItem.customBgColor ||
                                    linkItem.customBorderColor
                                      ? "border-purple-500 bg-purple-500/20 text-purple-300"
                                      : "border-zinc-800 text-zinc-400 hover:text-white"
                                  }`}
                                >
                                  <Paintbrush size={13} />
                                  {isExpanded ? (
                                    <ChevronUp size={12} />
                                  ) : (
                                    <ChevronDown size={12} />
                                  )}
                                </button>

                                <button
                                  onClick={() =>
                                    handleUpdateLinkField(
                                      linkItem.id,
                                      "isHighlighted",
                                      !linkItem.isHighlighted,
                                    )
                                  }
                                  title="Destacar com cor principal"
                                  className={`p-2 rounded-lg border ${
                                    linkItem.isHighlighted
                                      ? "border-purple-500 bg-purple-500/20 text-purple-300"
                                      : "border-zinc-800 text-zinc-500 hover:text-zinc-300"
                                  }`}
                                >
                                  <Sparkles size={13} />
                                </button>
                              </>
                            )}

                            <button
                              onClick={() =>
                                handleUpdateLinkField(
                                  linkItem.id,
                                  "isVisible",
                                  !isVisible,
                                )
                              }
                              title={isVisible ? "Ocultar" : "Mostrar"}
                              className="p-2 text-zinc-500 hover:text-zinc-200 rounded-lg"
                            >
                              {isVisible ? (
                                <Eye size={14} />
                              ) : (
                                <EyeOff size={14} />
                              )}
                            </button>

                            <button
                              onClick={() => handleDuplicateLink(linkItem)}
                              title="Duplicar"
                              className="p-2 text-zinc-500 hover:text-zinc-200 rounded-lg"
                            >
                              <Copy size={13} />
                            </button>

                            <button
                              onClick={() => handleDeleteLink(linkItem.id)}
                              title="Excluir"
                              className="p-2 text-zinc-500 hover:text-red-400 rounded-lg"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </div>

                        {!isHeader && isExpanded && (
                          <div className="pt-3 border-t border-zinc-800/80 space-y-3">
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                              <div className="sm:col-span-2 space-y-1">
                                <label className="text-[11px] text-zinc-400">
                                  Subtítulo (opcional)
                                </label>
                                <input
                                  type="text"
                                  placeholder="Ex: Veja meus últimos projetos"
                                  value={linkItem.subtitle || ""}
                                  onChange={(e) =>
                                    handleUpdateLinkField(
                                      linkItem.id,
                                      "subtitle",
                                      e.target.value,
                                    )
                                  }
                                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-2.5 py-1.5 text-xs outline-none focus:border-purple-500"
                                />
                              </div>
                              <div className="space-y-1">
                                <label className="text-[11px] text-zinc-400">
                                  Badge / Etiqueta
                                </label>
                                <input
                                  type="text"
                                  placeholder="Ex: NOVO, LIVE"
                                  value={linkItem.badgeText || ""}
                                  onChange={(e) =>
                                    handleUpdateLinkField(
                                      linkItem.id,
                                      "badgeText",
                                      e.target.value,
                                    )
                                  }
                                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-2.5 py-1.5 text-xs outline-none focus:border-purple-500"
                                />
                              </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                              {/* BG Color */}
                              <div className="space-y-1.5">
                                <div className="flex items-center justify-between">
                                  <span className="text-[11px] text-zinc-400">
                                    Fundo
                                  </span>
                                  {linkItem.customBgColor && (
                                    <button
                                      onClick={() =>
                                        handleUpdateLinkField(
                                          linkItem.id,
                                          "customBgColor",
                                          null,
                                        )
                                      }
                                      className="text-[10px] text-zinc-400 hover:text-white underline"
                                    >
                                      Reset
                                    </button>
                                  )}
                                </div>
                                <div className="flex flex-wrap items-center gap-1.5">
                                  {LINK_COLOR_SWATCHES.slice(0, 5).map(
                                    (hex) => (
                                      <button
                                        key={hex}
                                        onClick={() =>
                                          handleUpdateLinkField(
                                            linkItem.id,
                                            "customBgColor",
                                            hex,
                                          )
                                        }
                                        className={`w-5 h-5 rounded-full border border-zinc-700 ${
                                          linkItem.customBgColor === hex
                                            ? "ring-2 ring-purple-400"
                                            : ""
                                        }`}
                                        style={{ backgroundColor: hex }}
                                      />
                                    ),
                                  )}
                                  <input
                                    type="color"
                                    value={
                                      linkItem.customBgColor ||
                                      editorState.accentColorHex
                                    }
                                    onChange={(e) =>
                                      handleUpdateLinkField(
                                        linkItem.id,
                                        "customBgColor",
                                        e.target.value,
                                      )
                                    }
                                    className="w-5 h-5 rounded-full bg-transparent cursor-pointer"
                                  />
                                </div>
                              </div>

                              {/* Text Color */}
                              <div className="space-y-1.5">
                                <div className="flex items-center justify-between">
                                  <span className="text-[11px] text-zinc-400">
                                    Texto
                                  </span>
                                  {linkItem.customTextColor && (
                                    <button
                                      onClick={() =>
                                        handleUpdateLinkField(
                                          linkItem.id,
                                          "customTextColor",
                                          null,
                                        )
                                      }
                                      className="text-[10px] text-zinc-400 hover:text-white underline"
                                    >
                                      Reset
                                    </button>
                                  )}
                                </div>
                                <div className="flex items-center gap-1.5">
                                  {[
                                    "#ffffff",
                                    "#18181b",
                                    "#facc15",
                                    "#a78bfa",
                                  ].map((hex) => (
                                    <button
                                      key={hex}
                                      onClick={() =>
                                        handleUpdateLinkField(
                                          linkItem.id,
                                          "customTextColor",
                                          hex,
                                        )
                                      }
                                      className={`w-5 h-5 rounded-full border border-zinc-700 ${
                                        linkItem.customTextColor === hex
                                          ? "ring-2 ring-purple-400"
                                          : ""
                                      }`}
                                      style={{ backgroundColor: hex }}
                                    />
                                  ))}
                                  <input
                                    type="color"
                                    value={
                                      linkItem.customTextColor || "#ffffff"
                                    }
                                    onChange={(e) =>
                                      handleUpdateLinkField(
                                        linkItem.id,
                                        "customTextColor",
                                        e.target.value,
                                      )
                                    }
                                    className="w-5 h-5 rounded-full bg-transparent cursor-pointer"
                                  />
                                </div>
                              </div>

                              {/* Border Color */}
                              <div className="space-y-1.5">
                                <div className="flex items-center justify-between">
                                  <span className="text-[11px] text-zinc-400">
                                    Borda
                                  </span>
                                  {linkItem.customBorderColor && (
                                    <button
                                      onClick={() =>
                                        handleUpdateLinkField(
                                          linkItem.id,
                                          "customBorderColor",
                                          null,
                                        )
                                      }
                                      className="text-[10px] text-zinc-400 hover:text-white underline"
                                    >
                                      Reset
                                    </button>
                                  )}
                                </div>
                                <div className="flex items-center gap-1.5">
                                  {[
                                    "#8b5cf6",
                                    "#ec4899",
                                    "#10b981",
                                    "#ffffff",
                                  ].map((hex) => (
                                    <button
                                      key={hex}
                                      onClick={() =>
                                        handleUpdateLinkField(
                                          linkItem.id,
                                          "customBorderColor",
                                          hex,
                                        )
                                      }
                                      className={`w-5 h-5 rounded-full border border-zinc-700 ${
                                        linkItem.customBorderColor === hex
                                          ? "ring-2 ring-purple-400"
                                          : ""
                                      }`}
                                      style={{ backgroundColor: hex }}
                                    />
                                  ))}
                                  <input
                                    type="color"
                                    value={
                                      linkItem.customBorderColor ||
                                      editorState.accentColorHex
                                    }
                                    onChange={(e) =>
                                      handleUpdateLinkField(
                                        linkItem.id,
                                        "customBorderColor",
                                        e.target.value,
                                      )
                                    }
                                    className="w-5 h-5 rounded-full bg-transparent cursor-pointer"
                                  />
                                </div>
                              </div>
                            </div>

                            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                              <div className="flex items-center gap-1.5">
                                <span className="text-[11px] text-zinc-400 mr-1">
                                  Efeito:
                                </span>
                                {(
                                  [
                                    { id: "none", label: "Padrão" },
                                    { id: "pulse", label: "Pulso" },
                                    { id: "glow", label: "Brilho" },
                                    { id: "lift", label: "Flutuar" },
                                  ] as const
                                ).map((anim) => (
                                  <button
                                    key={anim.id}
                                    onClick={() =>
                                      handleUpdateLinkField(
                                        linkItem.id,
                                        "animationEffect",
                                        anim.id,
                                      )
                                    }
                                    className={`px-2 py-1 text-[11px] rounded-md border ${
                                      (linkItem.animationEffect || "none") ===
                                      anim.id
                                        ? "border-purple-500 bg-purple-500/15 text-white"
                                        : "border-zinc-800 bg-zinc-950 text-zinc-400"
                                    }`}
                                  >
                                    {anim.label}
                                  </button>
                                ))}
                              </div>

                              <div className="flex items-center gap-3">
                                <div className="flex items-center gap-1">
                                  <button
                                    onClick={() =>
                                      handleUpdateLinkField(
                                        linkItem.id,
                                        "textAlign",
                                        "left",
                                      )
                                    }
                                    title="Alinhar à esquerda"
                                    className={`p-1 rounded border ${
                                      (linkItem.textAlign || "left") === "left"
                                        ? "border-purple-500 bg-purple-500/15 text-white"
                                        : "border-zinc-800 text-zinc-400"
                                    }`}
                                  >
                                    <AlignLeft size={12} />
                                  </button>
                                  <button
                                    onClick={() =>
                                      handleUpdateLinkField(
                                        linkItem.id,
                                        "textAlign",
                                        "center",
                                      )
                                    }
                                    title="Centralizar"
                                    className={`p-1 rounded border ${
                                      linkItem.textAlign === "center"
                                        ? "border-purple-500 bg-purple-500/15 text-white"
                                        : "border-zinc-800 text-zinc-400"
                                    }`}
                                  >
                                    <AlignCenter size={12} />
                                  </button>
                                </div>

                                {editorState.layoutVariant !== "list" && (
                                  <label className="flex items-center gap-1.5 text-xs text-zinc-300 cursor-pointer">
                                    <input
                                      type="checkbox"
                                      checked={Boolean(linkItem.fullWidth)}
                                      onChange={(e) =>
                                        handleUpdateLinkField(
                                          linkItem.id,
                                          "fullWidth",
                                          e.target.checked,
                                        )
                                      }
                                      className="accent-purple-500 w-3.5 h-3.5"
                                    />
                                    <span>Largura total</span>
                                  </label>
                                )}
                              </div>
                            </div>
                          </div>
                        )}
                      </Reorder.Item>
                    );
                  })}
                </Reorder.Group>
              </div>
            )}
          </section>

          {/* RIGHT PANEL: REAL-TIME LIVE PREVIEW */}
          <section className="lg:col-span-5 bg-zinc-900/30 p-6 flex flex-col items-center">
            <div className="flex items-center gap-1 bg-zinc-900 border border-zinc-800 p-1 rounded-lg mb-5">
              <button
                onClick={() => setPreviewDevice("mobile")}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs ${
                  previewDevice === "mobile"
                    ? "bg-zinc-800 text-white"
                    : "text-zinc-400"
                }`}
              >
                <Smartphone size={14} /> Mobile
              </button>
              <button
                onClick={() => setPreviewDevice("desktop")}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs ${
                  previewDevice === "desktop"
                    ? "bg-zinc-800 text-white"
                    : "text-zinc-400"
                }`}
              >
                <Monitor size={14} /> Desktop
              </button>
            </div>

            <div
              style={getPreviewBackgroundStyle()}
              className={`relative w-full overflow-hidden border-[6px] border-zinc-800 shadow-2xl transition-[max-width,border-radius] duration-200 ${getPreviewBackgroundClass()} ${
                editorState.fontFamilyPreset
              } ${editorState.letterSpacing} ${
                previewDevice === "mobile"
                  ? "max-w-[350px] rounded-[2.5rem] min-h-[640px]"
                  : "max-w-full rounded-2xl min-h-[540px]"
              }`}
            >
              {/* AMBIENT GLOW ORBS */}
              {editorState.hasAmbientGlow && (
                <>
                  <div
                    className="absolute -top-20 -left-20 w-56 h-56 rounded-full blur-3xl opacity-25 pointer-events-none z-0"
                    style={{ backgroundColor: editorState.accentColorHex }}
                  />
                  <div
                    className="absolute -bottom-24 -right-20 w-60 h-60 rounded-full blur-3xl opacity-20 pointer-events-none z-0"
                    style={{ backgroundColor: editorState.secondaryAccentHex }}
                  />
                </>
              )}

              {/* OPTIONAL PATTERN OVERLAY */}
              {editorState.backgroundPattern !== "none" && (
                <div
                  className="absolute inset-0 pointer-events-none z-0"
                  style={getPatternOverlayStyle()}
                />
              )}

              {/* BANNER AS FULL BACKGROUND */}
              {editorState.banner.position === "background" && (
                <div className="absolute inset-0 z-0 overflow-hidden">
                  {editorState.banner.imageUrl ? (
                    <img
                      src={editorState.banner.imageUrl}
                      alt="Profile background banner"
                      className="w-full h-full object-cover"
                      style={buildImageInlineStyle(editorState.banner)}
                    />
                  ) : (
                    <div
                      className="w-full h-full"
                      style={{
                        background: `radial-gradient(circle at ${editorState.banner.focalPointX}% ${editorState.banner.focalPointY}%, ${editorState.accentColorHex}, #18181b 75%)`,
                      }}
                    />
                  )}
                  <div
                    className="absolute inset-0 bg-black pointer-events-none"
                    style={{
                      opacity: editorState.banner.overlayOpacityPercent / 100,
                    }}
                  />
                </div>
              )}

              {/* BANNER AS TOP OR FLOATING CARD */}
              {showHeaderBanner && (
                <div
                  className={
                    editorState.banner.position === "card"
                      ? "p-3 pb-0 relative z-10"
                      : "relative z-10"
                  }
                >
                  <div
                    className="w-full relative overflow-hidden"
                    style={{
                      height: `${editorState.banner.heightPx}px`,
                      borderRadius:
                        editorState.banner.position === "card"
                          ? `${editorState.banner.borderRadiusPx}px`
                          : undefined,
                    }}
                  >
                    {editorState.banner.imageUrl ? (
                      <img
                        src={editorState.banner.imageUrl}
                        alt="Profile banner"
                        className="w-full h-full object-cover"
                        style={buildImageInlineStyle(editorState.banner)}
                      />
                    ) : (
                      <div
                        className="w-full h-full"
                        style={{
                          background: `radial-gradient(circle at ${editorState.banner.focalPointX}% ${editorState.banner.focalPointY}%, ${editorState.accentColorHex}, ${editorState.secondaryAccentHex} 50%, #18181b 100%)`,
                        }}
                      />
                    )}

                    <div
                      className="absolute inset-0 bg-black pointer-events-none"
                      style={{
                        opacity: editorState.banner.overlayOpacityPercent / 100,
                      }}
                    />

                    {editorState.banner.position === "top" &&
                      editorState.banner.hasBottomFade && (
                        <div
                          className="absolute inset-x-0 bottom-0 h-16 pointer-events-none"
                          style={{
                            background: `linear-gradient(to top, ${getResolvedSurfaceHex()}, transparent)`,
                          }}
                        />
                      )}
                  </div>
                </div>
              )}

              {/* INNER CONTENT CONTAINER */}
              <div
                className="mx-auto px-5 pb-8 relative z-10"
                style={{
                  maxWidth:
                    previewDevice === "desktop"
                      ? `${editorState.contentMaxWidthPx}px`
                      : undefined,
                  marginTop: `${effectiveAvatarMarginTop}px`,
                }}
              >
                {/* AVATAR & HEADER INFO */}
                <div
                  className={`flex flex-col ${getHeaderAlignmentClass()} ${
                    editorState.hasProfileCard
                      ? "p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 shadow-lg"
                      : ""
                  }`}
                >
                  <div
                    className={`overflow-hidden bg-zinc-800 flex items-center justify-center shadow-xl ${editorState.avatar.shape}`}
                    style={{
                      width: `${editorState.avatar.sizePx}px`,
                      height: `${editorState.avatar.sizePx}px`,
                      borderWidth: `${editorState.avatar.borderWidthPx}px`,
                      borderStyle: "solid",
                      borderColor: getResolvedSurfaceHex(),
                      boxShadow: editorState.avatar.hasAccentRing
                        ? `0 0 0 2px ${editorState.accentColorHex}`
                        : undefined,
                    }}
                  >
                    {editorState.avatar.imageUrl ? (
                      <img
                        src={editorState.avatar.imageUrl}
                        alt="Profile avatar"
                        className="w-full h-full object-cover"
                        style={buildImageInlineStyle(editorState.avatar)}
                      />
                    ) : (
                      <User
                        size={Math.round(editorState.avatar.sizePx * 0.36)}
                        className="text-zinc-500"
                      />
                    )}
                  </div>

                  <div className="mt-3 flex items-center gap-1.5">
                    <h2
                      className={`${editorState.nameSize} font-bold ${
                        editorState.isNameGradient
                          ? "bg-clip-text text-transparent"
                          : ""
                      }`}
                      style={
                        editorState.isNameGradient
                          ? {
                              backgroundImage: `linear-gradient(90deg, ${editorState.accentColorHex}, ${editorState.secondaryAccentHex})`,
                            }
                          : undefined
                      }
                    >
                      {editorState.displayName || "Seu Nome"}
                    </h2>
                    {editorState.isVerified && (
                      <BadgeCheck
                        size={17}
                        className="shrink-0"
                        style={{ color: editorState.accentColorHex }}
                      />
                    )}
                  </div>

                  <span className="text-xs opacity-60">
                    @{editorState.username || "username"}
                  </span>

                  {editorState.statusText && (
                    <span className="mt-2 text-[11px] px-2.5 py-0.5 rounded-full bg-white/10 border border-white/10 backdrop-blur-sm">
                      {editorState.statusText}
                    </span>
                  )}

                  <div className="mt-2.5 text-xs opacity-80 max-w-xs leading-relaxed wrap-break-words">
                    <Markdown>
                      {editorState.biography || "Sua biografia aparecerá aqui."}
                    </Markdown>
                  </div>

                  {/* QUICK SOCIAL ICONS */}
                  {editorState.quickSocials.length > 0 && (
                    <div className="mt-3.5 flex flex-wrap items-center gap-2">
                      {editorState.quickSocials.map((soc) => (
                        <a
                          key={soc.id}
                          href={soc.url}
                          target="_blank"
                          rel="noreferrer"
                          className="w-8 h-8 rounded-full bg-white/10 border border-white/15 hover:scale-110 transition-transform flex items-center justify-center"
                        >
                          {LINK_ICON_REGISTRY[soc.iconKey]}
                        </a>
                      ))}
                    </div>
                  )}
                </div>

                {/* LINKS GRID */}
                <div
                  style={{ gap: `${editorState.linksGapPx}px` }}
                  className={`w-full mt-6 ${
                    editorState.layoutVariant === "list"
                      ? "flex flex-col"
                      : "grid grid-cols-2"
                  }`}
                >
                  {visibleLinks.map((linkItem, index) => {
                    if (linkItem.blockType === "header") {
                      return (
                        <div
                          key={linkItem.id}
                          className={`${
                            editorState.layoutVariant !== "list"
                              ? "col-span-2"
                              : ""
                          } pt-2 pb-0.5 flex items-center gap-2 opacity-65`}
                        >
                          <span className="text-[10px] font-bold uppercase tracking-widest">
                            {linkItem.label}
                          </span>
                          <div className="flex-1 h-px bg-current opacity-25" />
                        </div>
                      );
                    }

                    const isBentoHeroCard =
                      editorState.layoutVariant === "bento" && index === 0;
                    const spansTwoCols =
                      editorState.layoutVariant !== "list" &&
                      (isBentoHeroCard || Boolean(linkItem.fullWidth));
                    const isCentered = linkItem.textAlign === "center";

                    return (
                      <a
                        key={linkItem.id}
                        href={linkItem.url}
                        target="_blank"
                        rel="noreferrer"
                        style={getLinkInlineStyle(linkItem)}
                        className={`${editorState.borderRadiusPreset} ${
                          spansTwoCols ? "col-span-2" : ""
                        } ${getCardPaddingClass(
                          isBentoHeroCard,
                        )} px-4 flex items-center ${
                          isCentered
                            ? "justify-center text-center"
                            : "justify-between"
                        } gap-2 text-xs font-semibold border transition-all duration-200 ${getLinkCardStyleClass(
                          linkItem,
                        )} ${getLinkAnimationClass(linkItem.animationEffect)}`}
                      >
                        <div
                          className={`flex items-center gap-2.5 min-w-0 ${
                            isCentered ? "justify-center" : ""
                          }`}
                        >
                          <span className="opacity-85 shrink-0">
                            {LINK_ICON_REGISTRY[linkItem.iconKey]}
                          </span>
                          <div
                            className={`min-w-0 ${isCentered ? "text-center" : "text-left"}`}
                          >
                            <div
                              className={`flex items-center gap-1.5 ${
                                isCentered ? "justify-center" : ""
                              }`}
                            >
                              <span className="truncate">{linkItem.label}</span>
                              {linkItem.badgeText && (
                                <span className="text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded-full bg-black/25 font-bold shrink-0">
                                  {linkItem.badgeText}
                                </span>
                              )}
                            </div>
                            {linkItem.subtitle && (
                              <p className="text-[10px] font-normal opacity-75 truncate mt-0.5">
                                {linkItem.subtitle}
                              </p>
                            )}
                          </div>
                        </div>
                        {!isCentered && (
                          <ExternalLink
                            size={13}
                            className="opacity-60 shrink-0"
                          />
                        )}
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
    </>
  );
}