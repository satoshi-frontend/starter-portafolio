import {
  ActionLink,
  Container,
  FeatureCard,
  SectionHeading,
} from "@satoshi/rc-ui";

import {
  TECH_CHALLENGES,
  TECH_WIDE_CARD_COUNT,
  type ClientsSectionProps,
} from "@portafolio";

import type { JSX } from "react";

/**
 * @description Presenta la vitrina de tecnologias y retos que resuelve Satoshi.
 * @param props Contiene la funcion de traduccion.
 * @returns La seccion de clientes y tecnologias del portafolio.
 * @author Steveen Cues
 * @version 2.1.0
 */
export function ClientsSection(props: ClientsSectionProps): JSX.Element {
  const { t, wideCardCount = TECH_WIDE_CARD_COUNT } = props;

  return (
    <section
      aria-label={t("portfolio.clients.label")}
      className="relative overflow-hidden border-y border-[color:var(--color-base-300)] bg-[color:var(--color-base-200)]"
      id="clients"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 [background-image:linear-gradient(to_right,color-mix(in_oklab,var(--color-base-content)_5%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_oklab,var(--color-base-content)_5%,transparent)_1px,transparent_1px)] [background-size:44px_44px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_35%,black,transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/4 -z-10 h-72 w-96 rounded-full bg-[color:color-mix(in_oklab,var(--color-primary)_16%,transparent)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 right-0 -z-10 h-80 w-96 rounded-full bg-[color:color-mix(in_oklab,var(--color-primary)_10%,transparent)] blur-3xl"
      />
      <Container
        className="space-y-10"
        direction="column"
        maxWidth="xl"
        padding="md"
        sectionSpacing="standard"
      >
        <SectionHeading
          eyebrow={t("portfolio.clients.label")}
          level={2}
          size="lg"
          subtitle={t("portfolio.clients.description")}
          title={t("portfolio.clients.title")}
        />
        <div className="grid min-w-0 w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
          {TECH_CHALLENGES.map((challenge, index) => {
            const Icon = challenge.icon;
            const isWide = index < wideCardCount;

            return (
              <FeatureCard
                className={isWide ? "lg:col-span-4" : "lg:col-span-6"}
                description={t(challenge.description)}
                icon={<Icon aria-hidden="true" size={22} />}
                key={challenge.number}
                number={challenge.number}
                title={t(challenge.title)}
              >
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {challenge.tags.map((tag) => (
                    <li
                      className="rounded-full border border-[color:color-mix(in_oklab,var(--color-base-content)_12%,transparent)] bg-[color:var(--color-base-200)] px-2.5 py-1 text-[11px] font-medium text-[color:color-mix(in_oklab,var(--color-base-content)_70%,transparent)] transition-colors duration-300 group-hover:border-[color:color-mix(in_oklab,var(--color-primary)_30%,transparent)] group-hover:text-[color:var(--color-base-content)] motion-reduce:transition-none"
                      key={tag}
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </FeatureCard>
            );
          })}
        </div>
        <div className="flex w-full justify-center">
          <ActionLink href="#contact">{t("portfolio.clients.cta")}</ActionLink>
        </div>
      </Container>
    </section>
  );
}
