"use client";

import { signIn, signOut, useSession } from "next-auth/react";
import { useTheme } from "next-themes";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import {
  Compass,
  CreditCard,
  Home,
  Info,
  LayoutDashboard,
  Menu,
  Moon,
  Sun,
  X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

const NAV_ITEMS = [
  { label: "Início", href: "/", icon: Home },
  { label: "Comunidade", href: "/community", icon: Compass },
  { label: "Sobre", href: "/about", icon: Info },
  { label: "Planos", href: "/planos", icon: CreditCard },
];

const SPRING_OUTLINE = {
  type: "spring" as const,
  stiffness: 400,
  damping: 30,
  mass: 0.75,
};

const SPRING_HEADER = {
  type: "spring" as const,
  stiffness: 320,
  damping: 28,
};

export default function Header() {
  const { data: session } = useSession();
  const { resolvedTheme, setTheme } = useTheme();
  const router = useRouter();
  const pathname = router.pathname;
  const navGroupId = useId();

  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const isDark = mounted && resolvedTheme === "dark";

  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);

  const lastScrollY = useRef(0);
  const ticking = useRef(false);

  // Fecha o menu mobile ao iniciar troca de rota
  useEffect(() => {
    const handleRouteChange = () => setMobileOpen(false);
    router.events.on("routeChangeStart", handleRouteChange);
    return () => {
      router.events.off("routeChangeStart", handleRouteChange);
    };
  }, [router.events]);

  useEffect(() => {
    const handleScroll = () => {
      if (ticking.current) return;
      ticking.current = true;

      requestAnimationFrame(() => {
        const currentY = window.scrollY;
        const delta = currentY - lastScrollY.current;

        setScrolled(currentY > 12);

        if (currentY < 80) {
          setHidden(false);
        } else if (delta > 6 && !mobileOpen) {
          setHidden(true);
        } else if (delta < -3) {
          setHidden(false);
        }

        lastScrollY.current = currentY;
        ticking.current = false;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [mobileOpen]);

  const isItemActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <motion.header
      initial={{ y: -28, opacity: 0 }}
      animate={{
        y: hidden ? -104 : 0,
        opacity: hidden ? 0 : 1,
      }}
      transition={SPRING_HEADER}
      className={`fixed inset-x-0 top-4 z-50 flex flex-col items-center px-3 sm:px-4 ${
        hidden ? "pointer-events-none" : "pointer-events-auto"
      }`}
    >
      {/* Barra principal */}
      <motion.div
        layout
        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
        className={`relative flex w-full items-center justify-between border border-foreground/10 bg-background/65 backdrop-blur-xl transition-shadow duration-300 ${
          scrolled
            ? "h-12 max-w-2xl gap-2 rounded-full px-3 shadow-[0_12px_36px_-14px_rgba(124,58,237,0.28)] sm:px-4"
            : "h-14 max-w-4xl gap-3 rounded-2xl px-4 shadow-sm sm:px-6"
        }`}
      >
        {/* Brilho sutil superior */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-8 -top-px h-px bg-gradient-to-r from-transparent via-violet-500/45 to-transparent"
        />

        {/* Logo + Título */}
        <Link href="/" className="group flex shrink-0 items-center gap-2">
          <motion.div
            whileHover={{ scale: 1.07, rotate: -3 }}
            whileTap={{ scale: 0.94 }}
            transition={{ type: "spring", stiffness: 450, damping: 20 }}
            className="flex items-center justify-center"
          >
            <Image
              className={`overflow-hidden rounded-[10px] object-contain transition-all duration-300 ${
                scrolled ? "h-8 w-8" : "h-10 w-10"
              }`}
              src="/logo.png"
              alt="Logo do Hipe"
              width={80}
              height={80}
              quality={100}
            />
          </motion.div>
          <span
            className={`bg-gradient-to-r from-foreground via-foreground to-foreground/80 bg-clip-text font-bold tracking-tight text-transparent transition-all duration-300 group-hover:from-violet-600 group-hover:via-fuchsia-500 group-hover:to-orange-500 dark:group-hover:from-violet-400 dark:group-hover:via-fuchsia-400 dark:group-hover:to-amber-400 ${
              scrolled ? "text-sm" : "text-lg"
            }`}
          >
            Hipe
          </span>
        </Link>

        {/* Navegação Desktop com outline animada roxa e laranja */}
        <LayoutGroup id={navGroupId}>
          <nav
            aria-label="Navegação principal"
            onMouseLeave={() => setHoveredHref(null)}
            className="relative hidden items-center gap-1 rounded-full p-1 md:flex"
          >
            {NAV_ITEMS.map((item) => {
              const active = isItemActive(item.href);
              const hovered = hoveredHref === item.href;
              const Icon = item.icon;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onMouseEnter={() => setHoveredHref(item.href)}
                  onFocus={() => setHoveredHref(item.href)}
                  onBlur={() => setHoveredHref(null)}
                  className={`relative flex items-center gap-1.5 rounded-full tracking-[-0.01em] transition-colors duration-200 ${
                    scrolled ? "px-3 py-1 text-xs" : "px-3.5 py-1.5 text-sm"
                  }`}
                >
                  {/* Hover suave deslizante */}
                  {hovered && !active && (
                    <motion.span
                      layoutId="nav-hover-bg"
                      aria-hidden="true"
                      transition={SPRING_OUTLINE}
                      className="pointer-events-none absolute inset-0 rounded-full bg-foreground/6"
                    />
                  )}

                  {/* Glow suave atrás da outline ativa */}
                  {active && (
                    <motion.span
                      layoutId="nav-active-glow"
                      aria-hidden="true"
                      transition={SPRING_OUTLINE}
                      className="pointer-events-none absolute -inset-0.75 rounded-full bg-linear-to-r from-violet-600/25 via-fuchsia-500/20 to-orange-400/25 blur-md"
                    />
                  )}

                  {/* Outline animada com gradiente roxo e laranja dos cards */}
                  {active && (
                    <motion.span
                      layoutId="nav-active-outline"
                      aria-hidden="true"
                      transition={SPRING_OUTLINE}
                      className="hipe-gradient-outline pointer-events-none absolute -inset-0.5 rounded-full"
                    />
                  )}

                  <Icon
                    className={`relative z-10 h-3.5 w-3.5 transition-colors duration-200 ${
                      active
                        ? "text-violet-600 dark:text-violet-400"
                        : "text-foreground/50"
                    }`}
                  />
                  <span
                    className={`relative z-10 transition-colors duration-200 ${
                      active
                        ? "bg-linear-to-r from-violet-700 via-fuchsia-600 to-orange-500 bg-clip-text font-semibold text-transparent dark:from-violet-300 dark:via-fuchsia-300 dark:to-amber-300"
                        : "font-medium text-foreground/70 hover:text-foreground"
                    }`}
                  >
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </nav>
        </LayoutGroup>

        {/* Ações da direita */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <motion.button
            type="button"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setTheme(isDark ? "light" : "dark")}
            aria-label="Alternar tema"
            className={`relative flex items-center justify-center overflow-hidden rounded-full text-foreground/70 transition-colors duration-200 hover:bg-foreground/10 hover:text-foreground ${
              scrolled ? "h-8 w-8" : "h-9 w-9"
            }`}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={isDark ? "sun" : "moon"}
                initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="flex items-center justify-center"
              >
                {isDark ? (
                  <Sun className="h-4 w-4 text-amber-400" />
                ) : (
                  <Moon className="h-4 w-4 text-violet-600" />
                )}
              </motion.span>
            </AnimatePresence>
          </motion.button>

          {session ? (
            <div className="flex items-center gap-1.5 sm:gap-2">
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Link
                  href="/dashboard"
                  title="Ir para o painel"
                  className={`flex items-center gap-1.5 rounded-full border border-foreground/10 bg-foreground/4 pr-2.5 text-foreground/85 transition-all duration-300 hover:bg-foreground/10 ${
                    scrolled ? "h-8 pl-1 text-xs" : "h-9 pl-1 text-sm"
                  }`}
                >
                  {session.user?.image ? (
                    <Image
                      src={session.user.image}
                      alt={session.user?.name ?? "Você"}
                      width={28}
                      height={28}
                      className={`rounded-full transition-all duration-300 ${
                        scrolled ? "h-6 w-6" : "h-7 w-7"
                      }`}
                    />
                  ) : (
                    <span
                      className={`flex items-center justify-center rounded-full bg-roxo/20 text-roxo ${
                        scrolled ? "h-6 w-6" : "h-7 w-7"
                      }`}
                    >
                      <LayoutDashboard className="h-3.5 w-3.5" />
                    </span>
                  )}
                  <span className="hidden font-medium sm:inline">Meu Painel</span>
                </Link>
              </motion.div>

              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => signOut()}
                className={`hidden rounded-full border border-foreground/15 text-foreground/80 transition-colors duration-200 hover:bg-foreground/10 sm:block ${
                  scrolled ? "px-2.5 py-1 text-xs" : "px-3 py-1.5 text-sm"
                }`}
              >
                Sair
              </motion.button>
            </div>
          ) : (
            <motion.button
              type="button"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => signIn("google")}
              className={`rounded-full bg-linear-to-r from-violet-600 via-fuchsia-500 to-orange-500 font-semibold text-white shadow-[0_6px_20px_-6px_rgba(124,58,237,0.55)] transition-opacity duration-200 hover:opacity-95 ${
                scrolled ? "px-3.5 py-1 text-xs" : "px-4 py-1.5 text-sm"
              }`}
            >
              Entrar
            </motion.button>
          )}

          {/* Botão Menu Mobile */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.9 }}
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
            className={`flex items-center justify-center rounded-full text-foreground/75 transition-colors hover:bg-foreground/10 hover:text-foreground md:hidden ${
              scrolled ? "h-8 w-8" : "h-9 w-9"
            }`}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={mobileOpen ? "close" : "open"}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.16 }}
              >
                {mobileOpen ? (
                  <X className="h-4 w-4" />
                ) : (
                  <Menu className="h-4 w-4" />
                )}
              </motion.span>
            </AnimatePresence>
          </motion.button>
        </div>
      </motion.div>

      {/* Dropdown Mobile animado */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mt-2 w-full max-w-sm overflow-hidden rounded-2xl border border-foreground/10 bg-background/90 shadow-xl backdrop-blur-xl md:hidden"
          >
            <nav className="flex flex-col gap-1.5 p-2.5">
              {NAV_ITEMS.map((item, idx) => {
                const active = isItemActive(item.href);
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04, duration: 0.2 }}
                  >
                    <Link
                      href={item.href}
                      className="relative flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm transition-colors hover:bg-foreground/[0.04]"
                    >
                      {active && (
                        <>
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute -inset-[1px] rounded-xl bg-gradient-to-r from-violet-600/15 via-fuchsia-500/10 to-orange-400/15 blur-sm"
                          />
                          <span
                            aria-hidden="true"
                            className="hipe-gradient-outline pointer-events-none absolute inset-0 rounded-xl"
                          />
                        </>
                      )}

                      <Icon
                        className={`relative z-10 h-4 w-4 ${
                          active
                            ? "text-violet-600 dark:text-violet-400"
                            : "text-foreground/55"
                        }`}
                      />
                      <span
                        className={`relative z-10 ${
                          active
                            ? "bg-linear-to-r from-violet-700 via-fuchsia-600 to-orange-500 bg-clip-text font-semibold text-transparent dark:from-violet-300 dark:via-fuchsia-300 dark:to-amber-300"
                            : "font-medium text-foreground/75"
                        }`}
                      >
                        {item.label}
                      </span>
                    </Link>
                  </motion.div>
                );
              })}

              {session && (
                <>
                  <div className="my-1 h-px bg-foreground/10" />
                  <button
                    type="button"
                    onClick={() => signOut()}
                    className="rounded-xl px-3.5 py-2.5 text-left text-sm font-medium text-foreground/75 transition-colors hover:bg-foreground/5 hover:text-foreground"
                  >
                    Sair
                  </button>
                </>
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
