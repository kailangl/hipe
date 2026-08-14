"use client";

import { useState } from "react";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { Input, Select, DemoCard } from "@/components/ui";
import Header from "@/components/header";

const SURFACE =
  "rounded-[24px] border border-foreground/10 bg-foreground/[0.035]";

const accentOptions = [
  { label: "Degradê", value: "link" },
  { label: "Verde-água", value: "secondary" },
  { label: "Citrus", value: "citrus" },
  { label: "Bubblegum", value: "bubblegum" },
  { label: "Minimalista", value: "outline" },
];

const accentStyles: Record<string, string> = {
  link: "bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white",
  secondary: "bg-teal-400 text-zinc-900",
  citrus: "bg-amber-400 text-zinc-900",
  bubblegum: "bg-pink-500 text-white",
  outline: "border-2 border-foreground text-foreground",
};

const sampleLinks = ["Meu Instagram", "Minha loja", "Meu portfólio"];

const galleryPhotos = [
  "https://picsum.photos/seed/hipe1/200/200",
  "https://picsum.photos/seed/hipe2/200/200",
  "https://picsum.photos/seed/hipe3/200/200",
];

function GoogleButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={() => signIn("google")}
      className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl border-2 border-foreground/15 bg-background px-5 py-3 text-sm font-semibold text-foreground transition-all duration-200 hover:border-roxo/40 hover:bg-foreground/5 focus:outline-none focus:ring-2 focus:ring-roxo/40 sm:w-auto"
    >
      <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
        <path
          fill="#4285F4"
          d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.47a5.53 5.53 0 0 1-2.4 3.63v3h3.87c2.27-2.09 3.55-5.17 3.55-8.66Z"
        />
        <path
          fill="#34A853"
          d="M12 24c3.24 0 5.95-1.07 7.94-2.9l-3.87-3c-1.08.72-2.46 1.15-4.07 1.15-3.13 0-5.78-2.11-6.73-4.96H1.27v3.1A12 12 0 0 0 12 24Z"
        />
        <path
          fill="#FBBC05"
          d="M5.27 14.29a7.2 7.2 0 0 1 0-4.58v-3.1H1.27a12 12 0 0 0 0 10.78l4-3.1Z"
        />
        <path
          fill="#EA4335"
          d="M12 4.75c1.76 0 3.34.6 4.58 1.79l3.44-3.44C17.94 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.27 6.61l4 3.1C6.22 6.86 8.87 4.75 12 4.75Z"
        />
      </svg>
      {label}
    </button>
  );
}

export default function Home() {
  const [name, setName] = useState("Robson Josué");
  const [bio, setBio] = useState("Criador de conteúdo e fotógrafo amador ✨");
  const [accent, setAccent] = useState("link");
  const [showGallery, setShowGallery] = useState(true);

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Header />

   
      <section className="mx-auto grid w-full max-w-6xl gap-12 px-4 pb-16 pt-28 sm:pt-32 lg:grid-cols-2 lg:items-start lg:gap-16">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-roxo">
            Hipe
          </p>
          <h1 className="mt-3 text-4xl font-semibold leading-tight sm:text-5xl">
            Seu perfil, do seu jeito.
          </h1>
          <p className="mt-4 max-w-md text-base leading-7 text-foreground/70">
            Links, fotos, cores e blocos que você liga e desliga como quiser.
            Monte a página que combina com você em poucos minutos.
          </p>

          <div className="mt-8">
            <GoogleButton label="Continuar com Google" />
          </div>

        
          <div className={`mt-10 flex flex-col gap-4 p-5 ${SURFACE}`}>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-foreground/50">
              Experimente ao vivo
            </p>

            <Input label="Nome" value={name} onChange={setName} placeholder="Seu nome" />
            <Input label="Bio" value={bio} onChange={setBio} placeholder="Fale um pouco sobre você" />
            <Select
              label="Estilo dos links"
              value={accent}
              onChange={setAccent}
              options={accentOptions}
            />

            <label className="flex items-center gap-2 text-sm text-foreground/80">
              <input
                type="checkbox"
                checked={showGallery}
                onChange={(event) => setShowGallery(event.target.checked)}
                className="h-4 w-4 cursor-pointer rounded border-foreground/30 text-roxo focus:ring-roxo"
              />
              Mostrar galeria de fotos
            </label>

            <p className="text-xs text-foreground/50">
              Entre com o Google pra ter acesso a todas as funcionalidades.
            </p>
          </div>
        </div>

       
        <div className="flex justify-center lg:sticky lg:top-28">
          <div
            className={`w-full max-w-xs overflow-hidden shadow-[0_30px_60px_-25px_rgba(0,0,0,0.35)] ${SURFACE}`}
          >
          
            <div className="relative">
              <div className="h-24 w-full overflow-hidden">
             
                <img
                  src="https://picsum.photos/seed/hipe-banner/600/240"
                  alt=""
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent" />
              </div>

          
              <div className="absolute left-1/2 top-full z-10 h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-background bg-gradient-to-br from-violet-500 to-fuchsia-500" />
            </div>

         
            <div className="flex flex-col items-center gap-3 px-6 pb-8 pt-12 text-center">
              <div>
                <p className="text-base font-semibold text-foreground">
                  {name || "Seu nome"}
                </p>
                <p className="mt-1 max-w-[200px] text-xs text-foreground/60">
                  {bio || "Sua bio aparece aqui"}
                </p>
              </div>

              <div className="mt-2 flex w-full flex-col gap-2">
                {sampleLinks.map((link) => (
                  <div
                    key={link}
                    className={`rounded-2xl px-4 py-2.5 text-center text-sm font-semibold ${accentStyles[accent]}`}
                  >
                    {link}
                  </div>
                ))}
              </div>

              {showGallery ? (
                <div className="mt-3 grid w-full grid-cols-3 gap-1.5">
                  {galleryPhotos.map((src) => (
                   
                    <img
                      key={src}
                      src={src}
                      alt=""
                      className="aspect-square w-full rounded-lg object-cover"
                    />
                  ))}
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </section>

     
      <section className="mx-auto w-full max-w-6xl px-4 py-16">
        <div className="mb-8 max-w-lg">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-foreground/50">
            Por que o Hipe?
          </p>
          <h2 className="mt-2 text-2xl font-semibold">
            Tudo o que seu perfil precisa, sem virar bagunça..
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <DemoCard title="Links ilimitados" description="Adicione quantos links quiser e reordene arrastando, do jeito que fizer mais sentido pra você." />
          
          <DemoCard title="Fotos e galeria" description="Mostre seu trabalho ou seu dia a dia com uma galeria de fotos direto no seu perfil." />  
          <DemoCard title="Blocos sob seu controle" description="Liga e desliga cada bloco do seu perfil - link, galeria, bio - sem mexer em nada mais." />

       
        </div>
      </section>

   
      <section className="mx-auto w-full max-w-4xl px-4 pb-20">
        <div className="overflow-hidden rounded-[28px] bg-gradient-to-r from-violet-600 via-fuchsia-500 to-amber-400 p-[1.5px]">
          <div className="flex flex-col items-center gap-4 rounded-[27px] bg-background px-6 py-12 text-center">
            <h2 className="text-2xl font-semibold">Seu Hipe está a um clique de existir</h2>
            <p className="max-w-md text-sm text-foreground/70">
              Entre com sua conta do Google e monte seu perfil em poucos minutos.
            </p>
            <GoogleButton label="Continuar com Google" />
          </div>
        </div>
      </section>

      <footer className="border-t border-foregroczund/10 py-8 text-center text-xs text-foreground/50">
        © {new Date().getFullYear()} Hipe. Feito com{" "}
        <Link href="/" className="underline underline-offset-2">
          Hipe
        </Link>
        .
      </footer>
    </div>
  );
}