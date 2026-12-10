import {
  ActionLink,
  Container,
  FeatureCard,
  SectionHeading,
} from "@satoshi/rc-ui";

import { SERVICES, type SectionProps } from "@portafolio";

import type { JSX } from "react";

/**
 * @description Presenta los servicios ofrecidos por Satoshi.
 * @param props Contiene la funcion de traduccion.
 * @returns La seccion de servicios del portafolio.
 * @author Steveen Cues
 * @version 2.0.0
 */
export function ServicesSection(props: SectionProps): JSX.Element {
  const { t } = props;

  return (
    <section
      aria-labelledby="services-title"
      className="relative isolate scroll-mt-24 overflow-hidden bg-[color:var(--color-base-200)]"
      id="services"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/4 -z-10 h-80 w-80 rounded-full bg-[color:color-mix(in_oklab,var(--color-primary)_10%,transparent)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 -z-10 h-72 w-72 rounded-full bg-[color:color-mix(in_oklab,var(--color-primary)_8%,transparent)] blur-3xl"
      />
      <Container
        className="scroll-mt-24 space-y-8"
        direction="column"
        maxWidth="xl"
        padding="md"
        sectionSpacing="standard"
      >
        <SectionHeading
          eyebrow={t("portfolio.services.kicker")}
          id="services-title"
          level={2}
          size="lg"
          subtitle={t("portfolio.services.intro")}
          title={t("portfolio.services.title")}
        />
        <div className="grid min-w-0 w-full gap-4 md:grid-cols-3">
          {SERVICES.map((service) => {
            const Icon = service.icon;

            return (
              <FeatureCard
                description={t(service.description)}
                icon={<Icon aria-hidden="true" size={22} />}
                key={service.number}
                number={service.number}
                title={t(service.title)}
              >
                <ActionLink
                  className="mt-4 text-sm"
                  href="#contact"
                  variant="inline"
                >
                  {t("portfolio.services.discover")}
                </ActionLink>
              </FeatureCard>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
