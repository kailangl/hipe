"use client";

import { signIn, signOut, useSession } from "next-auth/react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export default function Header() {
  const { data: session } = useSession();
  const { resolvedTheme, setTheme } = useTheme();


  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const isDark = mounted && resolvedTheme === "dark";

  
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);
  const ticking = useRef(false);

  useEffect(() => {
    const handleScroll = () => {
      if (ticking.current) return;
      ticking.current = true;

      requestAnimationFrame(() => {
        const currentY = window.scrollY;
        const goingDown = currentY > lastScrollY.current;

        setScrolled(currentY > 8);

        if (currentY < 80) {
          setHidden(false);
        } else {
          setHidden(goingDown);
        }

        lastScrollY.current = currentY;
        ticking.current = false;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`fixed inset-x-0 top-4 z-[100] flex justify-center px-3 transition-transform duration-300 ease-out sm:px-4 ${
        hidden ? "-translate-y-24" : "translate-y-0"
      }`}
    >
      <div
        className={`flex w-full items-center justify-between border border-foreground/10 bg-background/70 shadow-sm backdrop-blur-md transition-all duration-300 ease-out ${
          scrolled
            ? "h-11 max-w-xl gap-2 rounded-full px-3 sm:px-4"
            : "h-14 max-w-3xl gap-3 rounded-2xl px-4 sm:px-6"
        }`}
      >
        <Link href="/" className="flex items-center gap-2">
          <Image
            className={`overflow-hidden rounded-[10px] bg-white p-1 transition-all duration-300 ${
              scrolled ? "h-6 w-6" : "h-8 w-8"
            }`}
            src="/hipe.png"
            alt="Logo"
            width={32}
            height={32}
            quality={100}
          />
          <span
            className={`font-semibold text-foreground transition-all duration-300 ${
              scrolled ? "text-sm" : "text-lg"
            }`}
          >
            Hipe
          </span>
        </Link>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => setTheme(isDark ? "light" : "dark")}
            aria-label="Alternar tema"
            className={`flex items-center justify-center rounded-full text-foreground/70 transition-all duration-300 hover:bg-foreground/10 hover:text-foreground ${
              scrolled ? "h-7 w-7" : "h-9 w-9"
            }`}
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {session ? (
            <div className="flex items-center gap-2">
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
              ) : null}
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
        </div>
      </div>
    </div>
  );
}