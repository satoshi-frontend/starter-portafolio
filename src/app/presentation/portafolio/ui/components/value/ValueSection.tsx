import { Container, SectionHeading } from "@satoshi/rc-ui";

import {
  COUNTER_PADDING_WIDTH,
  VALUE_POINTS,
  type SectionProps,
} from "@portafolio";

import type { JSX } from "react";

/**
 * @description Presenta los puntos de valor de la propuesta de Satoshi.
 * @param props Contiene la funcion de traduccion.
 * @returns La seccion de valor del portafolio.
 * @author Steveen Cues
 * @version 2.2.0
 */
export function ValueSection(props: SectionProps): JSX.Element {
  const { t } = props;

  return (
    <section
      aria-label={t("portfolio.value.kicker")}
      className="relative overflow-hidden bg-[color:var(--color-base-200)]"
      id="value"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/3 -z-10 h-80 w-80 rounded-full bg-[color:color-mix(in_oklab,var(--color-primary)_10%,transparent)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-0 -z-10 h-72 w-72 rounded-full bg-[color:color-mix(in_oklab,var(--color-primary)_8%,transparent)] blur-3xl"
      />
      <Container
        className="space-y-8"
        direction="column"
        maxWidth="xl"
        padding="md"
        sectionSpacing="standard"
      >
        <SectionHeading
          eyebrow={t("portfolio.value.kicker")}
          level={2}
          size="lg"
          subtitle={t("portfolio.value.description")}
          title={t("portfolio.value.title")}
        />
        <ul className="w-full">
          {VALUE_POINTS.map((point, index) => {
            const isLast = index === VALUE_POINTS.length - 1;

            return (
              <li
                className={`group relative flex items-start gap-5 py-7 transition-colors duration-300 sm:gap-8 sm:py-8 motion-reduce:transition-none ${
                  isLast
                    ? ""
                    : "border-b border-[color:color-mix(in_oklab,var(--color-base-content)_10%,transparent)]"
                }`}
                key={point}
              >
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 h-px w-0 bg-[color:var(--color-primary)] transition-all duration-500 group-hover:w-full motion-reduce:transition-none"
                />
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[color:color-mix(in_oklab,var(--color-primary)_25%,transparent)] bg-[color:color-mix(in_oklab,var(--color-primary)_10%,transparent)] text-xl font-bold tabular-nums text-[color:var(--color-primary)] transition-all duration-300 group-hover:bg-[color:var(--color-primary)] group-hover:text-[color:var(--color-primary-content)] motion-reduce:transition-none">
                  {String(index + 1).padStart(COUNTER_PADDING_WIDTH, "0")}
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="break-words text-xl font-semibold text-[color:var(--color-base-content)] transition-colors duration-300 group-hover:text-[color:var(--color-primary)] motion-reduce:transition-none">
                    {t(`${point}.title`)}
                  </h3>
                  <p className="mt-1.5 max-w-2xl break-words text-sm leading-relaxed text-[color:color-mix(in_oklab,var(--color-base-content)_70%,transparent)] sm:text-base">
                    {t(`${point}.description`)}
                  </p>
                </div>
                <span
                  aria-hidden="true"
                  className="hidden shrink-0 self-center text-2xl text-[color:color-mix(in_oklab,var(--color-base-content)_25%,transparent)] transition-all duration-300 group-hover:translate-x-1 group-hover:text-[color:var(--color-primary)] motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 sm:block"
                >
                  →
                </span>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
