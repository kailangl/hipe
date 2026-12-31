"use client";

import Head from "next/head";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/header";
import {
  ArrowRight,
  Code2,
  Compass,
  Globe,
  Layers,
  Sparkles,
  Users,
  Wand2,
} from "lucide-react";

const FOUNDERS = [
  {
    name: "Kailan G. Lima",
    handle: "@blayydev",
    role: "Co-fundador · Produto, UI & Full-Stack",
    bio: "Desenvolvedor full-stack focado em interfaces interativas, design minimalista e ferramentas criativas. Ideializador da experiência visual e do editor do Hipe.",
    avatar: "/kailan.png", // troque pelo arquivo em /public ou deixe vazio para usar as iniciais
    initials: "KL",
    accent: "from-violet-600 to-fuchsia-500",
    links: [
      { label: "GitHub", href: "https://github.com", icon: <Globe size={14} /> },
      { label: "Portfólio", href: "/", icon: <Globe size={14} /> },
    ],
  },
  {
    name: "Matt",
    handle: "@matt",
    role: "Co-fundador · Engenharia & Full-Stack",
    bio: "Desenvolvedor full-stack parceiro na construção da arquitetura, performance e evolução do Hipe e dos projetos do GlitchCode Studio.",
    avatar: "/matt.png", // troque pelo arquivo em /public ou deixe vazio para usar as iniciais
    initials: "MT",
    accent: "from-blue-600 to-violet-500",
    links: [
      { label: "GitHub", href: "https://github.com", icon: <Globe size={14} /> },
      { label: "Portfólio", href: "/", icon: <Globe size={14} /> },
    ],
  },
];

const PILLARS = [
  {
    icon: <Wand2 className="h-5 w-5 text-roxo" />,
    title: "Editor sem amarras",
    description:
      "Bento Grid, temas prontos, engine de imagem com ponto focal e controle individual de cada botão   sem precisar escrever código.",
  },
  {
    icon: <Users className="h-5 w-5 text-roxo" />,
    title: "Fórum de perfis",
    description:
      "Em vez de um link esquecido na bio, o perfil vira vitrine: a comunidade descobre, vota, comenta e se inspira nos visuais de todo mundo.",
  },
  {
    icon: <Code2 className="h-5 w-5 text-roxo" />,
    title: "Feito por devs, para todos",
    description:
      "Leve, rápido, com importação/exportação em JSON e pensado tanto para criadores e devs quanto para comércios locais.",
  },
];

export default function SobrePage() {
  return (
    <>
      <Head>
        <title>Sobre · Hipe</title>
      </Head>

      <Header />

      <main className="min-h-screen px-4 pb-20 pt-28 font-sans text-foreground sm:pt-32">
        <div className="mx-auto w-full max-w-5xl space-y-16">
          {/* HERO */}
          <section className="flex flex-col items-center text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-foreground/10 bg-foreground/[0.04] px-3 py-1 text-xs font-medium text-foreground/75">
              <Sparkles className="h-3.5 w-3.5 text-roxo" />
              Sobre o Hipe
            </span>

            <h1 className="mt-4 max-w-3xl text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">
              Um estúdio de perfis que virou{" "}
              <span className="text-roxo">comunidade.</span>
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-foreground/70 sm:text-base">
              O Hipe nasceu para ir além das listas de links genéricas. A ideia é
              simples: dar liberdade visual de verdade para você montar sua
              página e conectar pessoas através dos seus estilos no nosso fórum
              de perfis.
            </p>
          </section>

          {/* BLOCO DO ESTÚDIO (GLITCHCODE STUDIO) */}
          <section className="overflow-hidden rounded-[28px] border border-foreground/10 bg-foreground/[0.03] p-6 sm:p-10">
            <div className="grid items-center gap-8 md:grid-cols-12">
           
              <div className="flex flex-col items-center justify-center md:col-span-5">
                <div className="relative flex h-44 w-full max-w-[260px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-dashed border-foreground/20 bg-background/60 p-6 text-center transition-colors hover:border-roxo/50">
                
                  <Image
                    src="/code.png"
                    alt="Logo GlitchCode Studio"
                    width={180}
                    height={120}
                    className="h-auto w-full object-contain"
                  />
                 
                 
                </div>
              </div>

              {/* Descrição do Estúdio */}
              <div className="space-y-4 text-center md:col-span-7 md:text-left">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-roxo">
                  Criado por
                </p>
                <h2 className="text-2xl font-semibold sm:text-3xl">
                  GlitchCode Studio
                </h2>
                <p className="text-sm leading-7 text-foreground/70">
                  Somos uma dupla independente focada em construir produtos web
                  rápidos, autorais e com estética marcante. O Hipe é o nosso
                  laboratório de design, engenharia e comunidade.
                </p>

                <div className="flex flex-wrap justify-center gap-2 pt-1 md:justify-start">
                  {["Next.js", "TypeScript", "Tailwind CSS", "Design Autoral"].map(
                    (tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-foreground/10 bg-background/70 px-3 py-1 text-xs font-medium text-foreground/75"
                      >
                        {tag}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* FUNDADORES */}
          <section className="space-y-6">
            <div className="text-center sm:text-left">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-roxo">
                Quem faz acontecer
              </p>
              <h2 className="mt-1.5 text-2xl font-semibold sm:text-3xl">
                Os criadores
              </h2>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              {FOUNDERS.map((founder) => (
                <article
                  key={founder.handle}
                  className="flex flex-col justify-between gap-5 rounded-[24px] border border-foreground/10 bg-foreground/[0.03] p-6 transition-colors hover:border-foreground/20"
                >
                  <div className="flex items-start gap-4">
                    {/* Avatar (troque pelo Image quando tiver as fotos em /public) */}
                    <div
                      className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${founder.accent} text-lg font-bold text-white shadow-md`}
                    >
                      {founder.initials}
                    </div>

                    <div className="min-w-0">
                      <h3 className="text-lg font-semibold text-foreground">
                        {founder.name}
                      </h3>
                      <p className="text-xs text-roxo">{founder.handle}</p>
                      <p className="mt-1 text-xs font-medium text-foreground/60">
                        {founder.role}
                      </p>
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed text-foreground/70">
                    {founder.bio}
                  </p>

                  <div className="flex flex-wrap items-center gap-2 border-t border-foreground/10 pt-4">
                    {founder.links.map((link) => (
                      <Link
                        key={link.label}
                        href={link.href}
                        target={link.href.startsWith("http") ? "_blank" : undefined}
                        rel={
                          link.href.startsWith("http") ? "noreferrer" : undefined
                        }
                        className="inline-flex items-center gap-1.5 rounded-full border border-foreground/15 bg-background/60 px-3 py-1.5 text-xs font-medium text-foreground/80 transition-colors hover:border-roxo hover:text-roxo"
                      >
                        {link.icon}
                        {link.label}
                      </Link>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* PILARES DO PROJETO */}
          <section className="grid gap-4 sm:grid-cols-3">
            {PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="flex flex-col gap-3 rounded-[24px] border border-foreground/10 bg-foreground/[0.03] p-5"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-roxo/10">
                  {pillar.icon}
                </div>
                <h3 className="text-base font-semibold text-foreground">
                  {pillar.title}
                </h3>
                <p className="text-sm leading-relaxed text-foreground/65">
                  {pillar.description}
                </p>
              </div>
            ))}
          </section>

          {/* CTA FINAL */}
          <section className="overflow-hidden rounded-[28px] bg-gradient-to-r from-violet-600 via-fuchsia-500 to-blue-500 p-[1.5px]">
            <div className="flex flex-col items-center gap-4 rounded-[27px] bg-background px-6 py-10 text-center">
              <h2 className="text-2xl font-semibold">
                Quer explorar ou montar o seu?
              </h2>
              <p className="max-w-md text-sm text-foreground/70">
                Veja o que a comunidade já criou ou abra o editor e publique sua
                página do seu jeito.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                <Link
                  href="/explorar"
                  className="inline-flex items-center gap-2 rounded-2xl border border-foreground/15 bg-foreground/[0.03] px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-foreground/[0.08]"
                >
                  <Compass className="h-4 w-4" />
                  Explorar perfis
                </Link>
                <Link
                  href="/editor"
                  className="inline-flex items-center gap-2 rounded-2xl bg-roxo px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                >
                  Abrir o editor
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}