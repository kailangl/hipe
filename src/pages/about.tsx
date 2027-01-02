"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Code2,
  Compass,
  Globe,
  Sparkles,
  Users,
  Wand2,
} from "lucide-react";
import {
  ActionButton,
  BadgePill,
  FeatureCard,
  GradientCtaCard,
  PageLayout,
  SectionHeading,
} from "@/components/ui";

const FOUNDERS = [
  {
    name: "Kailan G. Lima",
    handle: "@blayydev",
    role: "Co-fundador · Produto, UI & Full-Stack",
    bio: "Desenvolvedor full-stack focado em interfaces interativas, design minimalista e ferramentas criativas. Idealizador da experiência visual e do editor do Hipe.",
    initials: "KL",
    accent: "from-violet-600 to-fuchsia-500",
    links: [
      { label: "GitHub", href: "https://github.com" },
      { label: "Portfólio", href: "/" },
    ],
  },
  {
    name: "Matt",
    handle: "@matt",
    role: "Co-fundador · Engenharia & Full-Stack",
    bio: "Desenvolvedor full-stack parceiro na construção da arquitetura, performance e evolução do Hipe e dos projetos do GlitchCode Studio.",
    initials: "MT",
    accent: "from-blue-600 to-violet-500",
    links: [
      { label: "GitHub", href: "https://github.com" },
      { label: "Portfólio", href: "/" },
    ],
  },
];

const STUDIO_STACK = [
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Design Autoral",
];

const PILLARS = [
  {
    icon: <Wand2 className="h-5 w-5" />,
    title: "Editor sem amarras",
    description:
      "Bento Grid, temas prontos, engine de imagem com ponto focal e controle individual de cada botão — sem precisar escrever código.",
  },
  {
    icon: <Users className="h-5 w-5" />,
    title: "Fórum de perfis",
    description:
      "Em vez de um link esquecido na bio, o perfil vira vitrine: a comunidade descobre, vota, comenta e se inspira nos visuais de todo mundo.",
  },
  {
    icon: <Code2 className="h-5 w-5" />,
    title: "Feito por devs, para todos",
    description:
      "Leve, rápido, com importação/exportação em JSON e pensado tanto para criadores e devs quanto para comércios locais.",
  },
];

export default function SobrePage() {
  return (
    <PageLayout
      title="Sobre"
      description="Conheça o Hipe e os criadores do GlitchCode Studio."
      maxWidthClass="max-w-5xl"
      className="space-y-16"
    >
      {/* HERO */}
      <section className="flex flex-col items-center text-center">
        <BadgePill icon={<Sparkles className="h-3.5 w-3.5 text-roxo" />}>
          Sobre o Hipe
        </BadgePill>

        <h1 className="mt-4 max-w-3xl text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">
          Um estúdio de perfis que virou{" "}
          <span className="text-roxo">comunidade.</span>
        </h1>

        <p className="mt-4 max-w-2xl text-sm leading-7 text-foreground/70 sm:text-base">
          O Hipe nasceu para ir além das listas de links genéricas. A ideia é
          simples: dar liberdade visual de verdade para você montar sua página e
          conectar pessoas através dos seus estilos no nosso fórum de perfis.
        </p>
      </section>

      {/* BLOCO DO ESTÚDIO */}
      <section className="overflow-hidden rounded-[28px] border border-foreground/10 p-6 sm:p-10">
        <div className="grid items-center gap-8 md:grid-cols-12">
          <div className="flex flex-col items-center justify-center md:col-span-5">
            <div className="relative flex h-44 w-full flex-col items-center justify-center overflow-hidden rounded-2xl border border-dashed border-foreground/20 bg-black p-6 transition-colors hover:border-roxo/50">
              <Image
                src="/giflogo.gif"
                alt="Logo GlitchCode Studio"
                width={280}
                height={120}
                className="h-auto w-full object-contain mix-blend-plus-lighter inset-0  pointer-events-none"
              />
            </div>
          </div>

          <div className="space-y-4 text-center md:col-span-7 md:text-left">
            <SectionHeading
              eyebrow="Criado por"
              title="GlitchCode Studio"
              description="Somos uma dupla independente focada em construir produtos web rápidos, autorais e com estética marcante. O Hipe é o nosso laboratório de design, engenharia e comunidade."
            />

            <div className="flex flex-wrap justify-center gap-2 pt-1 md:justify-start">
              {STUDIO_STACK.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-foreground/10 bg-background/70 px-3 py-1 text-xs font-medium text-foreground/75"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FUNDADORES */}
      <section className="space-y-6">
        <SectionHeading
          eyebrow="Quem faz acontecer"
          title="Os criadores"
          className="text-center sm:text-left"
        />

        <div className="grid gap-5 sm:grid-cols-2">
          {FOUNDERS.map((founder) => (
            <article
              key={founder.handle}
              className="flex flex-col justify-between gap-5 rounded-[24px] border border-foreground/10 bg-foreground/[0.03] p-6 transition-colors hover:border-foreground/20"
            >
              <div className="flex items-start gap-4">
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
                {founder.links.map((link) => {
                  const isExternal = link.href.startsWith("http");
                  return (
                    <Link
                      key={link.label}
                      href={link.href}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noreferrer" : undefined}
                      className="inline-flex items-center gap-1.5 rounded-full border border-foreground/15 bg-background/60 px-3 py-1.5 text-xs font-medium text-foreground/80 transition-colors hover:border-roxo hover:text-roxo"
                    >
                      <Globe size={14} />
                      {link.label}
                    </Link>
                  );
                })}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* PILARES DO PROJETO */}
      <section className="grid gap-4 sm:grid-cols-3">
        {PILLARS.map((pillar) => (
          <FeatureCard
            key={pillar.title}
            icon={pillar.icon}
            title={pillar.title}
            description={pillar.description}
          />
        ))}
      </section>

      {/* CTA FINAL */}
      <section>
        <GradientCtaCard
          title="Quer explorar ou montar o seu?"
          description="Veja o que a comunidade já criou ou abra o editor e publique sua página do seu jeito."
        >
          <ActionButton href="/community" variant="secondary">
            <Compass className="h-4 w-4" />
            Explorar comunidade
          </ActionButton>
          <ActionButton href="/editor" variant="primary">
            Abrir o editor
            <ArrowRight className="h-4 w-4" />
          </ActionButton>
        </GradientCtaCard>
      </section>
    </PageLayout>
  );
}
