"use client";

import { signIn, signOut, useSession } from "next-auth/react";
import { useTheme } from "next-themes";
import { Menu, Moon, Sun, X, LayoutDashboard } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useRef, useState } from "react";

const NAV_ITEMS = [
  { label: "Início", href: "/" },
  { label: "Community", href: "/community" },
  { label: "Sobre", href: "/about" },
  { label: "Planos", href: "/planos" },
];

export default function Header() {
  const { data: session } = useSession();
  const { resolvedTheme, setTheme } = useTheme();
  const router = useRouter();
  const pathname = router.pathname;

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const isDark = mounted && resolvedTheme === "dark";

  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const lastScrollY = useRef(0);
  const ticking = useRef(false);

  // Refs para a animação deslizante do item selecionado
  const navRef = useRef<HTMLElement>(null);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const [indicator, setIndicator] = useState<{
    left: number;
    width: number;
    opacity: number;
  }>({ left: 0, width: 0, opacity: 0 });

  // Fecha o menu mobile ao trocar de rota
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  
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


  useEffect(() => {
    const updateIndicator = () => {
      const activeIndex = NAV_ITEMS.findIndex((item) =>
        item.href === "/" ? pathname === "/" : pathname.startsWith(item.href)
      );
      const activeEl = linkRefs.current[activeIndex];
      const navEl = navRef.current;

      if (activeEl && navEl) {
        setIndicator({
          left: activeEl.offsetLeft,
          width: activeEl.offsetWidth,
          opacity: 1,
        });
      } else {
        setIndicator((prev) => ({ ...prev, opacity: 0 }));
      }
    };

    updateIndicator();
    const timeout = setTimeout(updateIndicator, 310);
    window.addEventListener("resize", updateIndicator);

    return () => {
      clearTimeout(timeout);
      window.removeEventListener("resize", updateIndicator);
    };
  }, [pathname, scrolled]);

  return (
    <header
      className={`fixed inset-x-0 top-4 z-50 flex flex-col items-center px-3 transition-transform duration-300 ease-out sm:px-4 ${
        hidden ? "-translate-y-24 pointer-events-none" : "translate-y-0"
      }`}
    >
      {/* Barra principal */}
      <div
        className={`flex w-full items-center justify-between border border-foreground/10 bg-background/50 shadow-sm backdrop-blur-md transition-all duration-300 ease-out ${
          scrolled
            ? "h-12 max-w-2xl gap-2 rounded-full px-3 sm:px-4"
            : "h-14 max-w-4xl gap-3 rounded-2xl px-4 sm:px-6"
        }`}
      >
        {/* Logo */}
        <Link href="/" className="flex shrink-0 items-center gap-2">
          <Image
            className={`overflow-hidden rounded-[10px] p-1 transition-all duration-300 ${
              scrolled ? "h-12 w-12" : "h-16 w-16"
            }`}
            src="/logo.png"
            alt="Logo do Hipe"
            width={100}
            height={100}
            quality={100}
          />
          <span
            className={`font-semibold tracking-tight text-foreground transition-all duration-300 ${
              scrolled ? "text-sm" : "text-lg"
            }`}
          >
            Hipe
          </span>
        </Link>

        {/* Navegação Desktop com indicador deslizante */}
        <nav
          ref={navRef}
          aria-label="Navegação principal"
          className="relative hidden items-center rounded-full p-1 md:flex"
        >
          {/* Pill animada */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1 bottom-1 rounded-full bg-roxo/15 ring-1 ring-roxo/30 transition-all duration-300 ease-out dark:bg-roxo/25"
            style={{
              transform: `translateX(${indicator.left}px)`,
              width: `${indicator.width}px`,
              opacity: indicator.opacity,
            }}
          />

          {NAV_ITEMS.map((item, index) => {
            const active = isItemActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                ref={(el) => {
                  linkRefs.current[index] = el;
                }}
                className={`relative z-10 text-center items-center rounded-full font-medium transition-colors duration-200 ${
                  scrolled ? "px-3 py-1 text-xs" : "px-3.5 py-1.5 text-sm"
                } ${
                  active
                    ? "text-roxo dark:text-white"
                    : "text-foreground/65 hover:text-foreground"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Ações da direita */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => setTheme(isDark ? "light" : "dark")}
            aria-label="Alternar tema"
            className={`flex items-center justify-center rounded-full text-foreground/70 transition-all duration-300 hover:bg-foreground/10 hover:text-foreground ${
              scrolled ? "h-8 w-8" : "h-9 w-9"
            }`}
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {session ? (
            <div className="flex items-center gap-1.5 sm:gap-2">
              <Link
                href="/dashboard"
                title="Ir para o painel"
                className={`flex items-center gap-1.5 rounded-full border border-foreground/10 bg-foreground/[0.04] pr-2.5 text-foreground/85 transition-all duration-300 hover:bg-foreground/10 ${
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
                <span className="hidden font-medium sm:inline">Painel</span>
              </Link>

              <button
                type="button"
                onClick={() => signOut()}
                className={`hidden rounded-full border border-foreground/15 text-foreground/80 transition-all duration-300 hover:bg-foreground/10 sm:block ${
                  scrolled ? "px-2.5 py-1 text-xs" : "px-3 py-1.5 text-sm"
                }`}
              >
                Sair
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => signIn("google")}
              className={`rounded-full bg-roxo font-semibold text-white transition-all duration-300 hover:opacity-90 ${
                scrolled ? "px-3 py-1 text-xs" : "px-4 py-1.5 text-sm"
              }`}
            >
              Entrar
            </button>
          )}

          {/* Botão Menu Mobile */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
            className={`flex items-center justify-center rounded-full text-foreground/75 transition-colors hover:bg-foreground/10 hover:text-foreground md:hidden ${
              scrolled ? "h-8 w-8" : "h-9 w-9"
            }`}
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Dropdown Mobile */}
      <div
        className={`mt-2 w-full max-w-sm overflow-hidden rounded-2xl border border-foreground/10 bg-background/90 shadow-lg backdrop-blur-md transition-all duration-200 ease-out md:hidden ${
          mobileOpen
            ? "max-h-96 opacity-100 translate-y-0"
            : "pointer-events-none max-h-0 opacity-0 -translate-y-2 border-transparent"
        }`}
      >
        <nav className="flex flex-col gap-1 p-2">
          {NAV_ITEMS.map((item) => {
            const active = isItemActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                  active
                    ? "bg-roxo/15 text-roxo dark:bg-roxo/25 dark:text-white"
                    : "text-foreground/75 hover:bg-foreground/5 hover:text-foreground"
                }`}
              >
                {item.label}
              </Link>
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
      </div>
    </header>
  );
}