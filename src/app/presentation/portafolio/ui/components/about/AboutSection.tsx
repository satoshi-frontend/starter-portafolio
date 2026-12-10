import {
  ActionLink,
  Container,
  FeatureCard,
  SectionHeading,
} from "@satoshi/rc-ui";

import { TEAM_PILLARS, type SectionProps } from "@portafolio";

import type { JSX } from "react";

/**
 * @description Presenta la seccion sobre el equipo con pilares clave.
 * @param props Contiene la funcion de traduccion.
 * @returns La seccion sobre nosotros del portafolio.
 * @author Steveen Cues
 * @version 2.0.0
 */
export function AboutSection(props: SectionProps): JSX.Element {
  const { t } = props;

  return (
    <section
      aria-label={t("portfolio.about.kicker")}
      className="relative overflow-hidden bg-[color:var(--color-base-100)]"
      id="about"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/3 -z-10 h-80 w-80 rounded-full bg-[color:color-mix(in_oklab,var(--color-primary)_8%,transparent)] blur-3xl"
      />
      <Container
        className="space-y-8"
        direction="column"
        maxWidth="xl"
        padding="md"
        sectionSpacing="standard"
      >
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <figure className="group relative min-w-0 overflow-hidden rounded-2xl lg:col-span-6">
            <img
              alt={t("portfolio.about.imageAlt")}
              className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              decoding="async"
              loading="lazy"
              src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-1 bg-[color:var(--color-primary)]"
            />
          </figure>
          <div className="min-w-0 space-y-6 lg:col-span-6">
            <SectionHeading
              eyebrow={t("portfolio.about.kicker")}
              level={2}
              size="lg"
              subtitle={t("portfolio.about.description")}
              title={t("portfolio.about.title")}
            />
            <ActionLink href="#contact">{t("portfolio.about.cta")}</ActionLink>
            <ul className="grid w-full grid-cols-1 gap-3 sm:grid-cols-3">
              {TEAM_PILLARS.map((pillar) => {
                const Icon = pillar.icon;

                return (
                  <li key={pillar.number}>
                    <FeatureCard
                      icon={<Icon aria-hidden="true" size={18} />}
                      number={pillar.number}
                      title={t(pillar.title)}
                      variant="compact"
                    />
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
