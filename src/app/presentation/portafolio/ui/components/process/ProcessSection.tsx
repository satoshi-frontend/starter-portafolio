import { Container, SectionHeading } from "@satoshi/rc-ui";

import { PROCESS_STEPS, type SectionProps } from "@portafolio";

import type { JSX } from "react";

/**
 * @description Presenta los pasos del proceso de trabajo de Satoshi.
 * @param props Contiene la funcion de traduccion.
 * @returns La seccion de proceso del portafolio.
 * @author Steveen Cues
 * @version 2.1.0
 */
export function ProcessSection(props: SectionProps): JSX.Element {
  const { t } = props;

  return (
    <section
      aria-label={t("portfolio.process.kicker")}
      className="relative isolate scroll-mt-24 overflow-hidden"
      id="process"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/4 -z-10 h-80 w-80 rounded-full bg-[color:color-mix(in_oklab,var(--color-primary)_8%,transparent)] blur-3xl"
      />
      <Container
        className="scroll-mt-24 space-y-8"
        direction="column"
        maxWidth="xl"
        padding="md"
        sectionSpacing="standard"
      >
        <SectionHeading
          eyebrow={t("portfolio.process.kicker")}
          level={2}
          size="lg"
          subtitle={t("portfolio.process.description")}
          title={t("portfolio.process.title")}
        />
        <ol className="relative w-full">
          {PROCESS_STEPS.map((step, index) => {
            const Icon = step.icon;
            const isLast = index === PROCESS_STEPS.length - 1;

            return (
              <li
                className={`group relative flex gap-5 sm:gap-7 ${isLast ? "" : "pb-10"}`}
                key={step.number}
              >
                <div className="relative z-10 flex shrink-0 flex-col items-center self-stretch">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[color:color-mix(in_oklab,var(--color-primary)_30%,transparent)] bg-[color:var(--color-base-100)] text-[color:var(--color-primary)] shadow-sm transition-all duration-300 group-hover:bg-[color:var(--color-primary)] group-hover:text-[color:var(--color-primary-content)] group-hover:shadow-lg motion-reduce:transition-none">
                    <Icon aria-hidden="true" size={20} />
                  </span>
                  {!isLast && (
                    <span
                      aria-hidden="true"
                      className="mt-2 w-px flex-1 bg-[color:color-mix(in_oklab,var(--color-primary)_30%,transparent)]"
                    />
                  )}
                </div>
                <div
                  className={`min-w-0 flex-1 ${isLast ? "" : "border-b border-[color:color-mix(in_oklab,var(--color-base-content)_10%,transparent)] pb-8"}`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="break-words text-lg font-semibold text-[color:var(--color-base-content)] transition-colors duration-300 group-hover:text-[color:var(--color-primary)] motion-reduce:transition-none sm:text-xl">
                      {t(step.title)}
                    </h3>
                    <span className="shrink-0 text-2xl font-bold leading-none tabular-nums text-[color:color-mix(in_oklab,var(--color-base-content)_18%,transparent)] transition-colors duration-300 group-hover:text-[color:color-mix(in_oklab,var(--color-primary)_55%,transparent)] motion-reduce:transition-none sm:text-3xl">
                      {step.number}
                    </span>
                  </div>
                  <p className="mt-1.5 max-w-3xl break-words text-sm leading-relaxed text-[color:color-mix(in_oklab,var(--color-base-content)_70%,transparent)] sm:text-base">
                    {t(step.description)}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
