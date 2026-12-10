import { ActionLink, Container, SectionHeading } from "@satoshi/rc-ui";

import { FAQ_ITEMS, type FaqSectionProps } from "@portafolio";

import type { JSX } from "react";

/**
 * @description Presenta las preguntas frecuentes del portafolio.
 * @param props Contiene la traduccion y el aviso de apertura rastreada.
 * @returns La seccion de preguntas frecuentes del portafolio.
 * @author Steveen Cues
 * @version 2.1.0
 */
export function FaqSection(props: FaqSectionProps): JSX.Element {
  const { t, onOpen } = props;

  return (
    <Container
      as="section"
      className="scroll-mt-24 space-y-8"
      direction="column"
      id="faq"
      maxWidth="xl"
      padding="md"
      sectionSpacing="standard"
    >
      <SectionHeading
        eyebrow={t("portfolio.faq.kicker")}
        level={2}
        size="lg"
        subtitle={t("portfolio.faq.description")}
        title={t("portfolio.faq.title")}
      />
      <div className="w-full min-w-0">
        {FAQ_ITEMS.map((item, index) => {
          const isLast = index === FAQ_ITEMS.length - 1;

          return (
            <details
              className={`group ${isLast ? "" : "border-b border-[color:color-mix(in_oklab,var(--color-base-content)_10%,transparent)]"}`}
              key={item}
              onToggle={(event) => {
                const target = event.currentTarget;

                if (target instanceof HTMLDetailsElement && target.open) {
                  onOpen?.(item);
                }
              }}
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-left text-base font-semibold text-[color:var(--color-base-content)] transition-colors duration-300 hover:text-[color:var(--color-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--color-primary)] motion-reduce:transition-none sm:text-lg [&::-webkit-details-marker]:hidden">
                {t(`${item}.question`)}
                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[color:color-mix(in_oklab,var(--color-primary)_25%,transparent)] bg-[color:color-mix(in_oklab,var(--color-primary)_10%,transparent)] text-lg leading-none text-[color:var(--color-primary)] transition-all duration-300 group-open:rotate-45 group-open:bg-[color:var(--color-primary)] group-open:text-[color:var(--color-primary-content)] motion-reduce:transition-none"
                >
                  +
                </span>
              </summary>
              <p className="max-w-3xl break-words pb-5 text-sm leading-relaxed text-[color:color-mix(in_oklab,var(--color-base-content)_70%,transparent)] sm:text-base">
                {t(`${item}.answer`)}
              </p>
            </details>
          );
        })}
      </div>
      <ActionLink href="#contact">{t("portfolio.faq.cta")}</ActionLink>
    </Container>
  );
}
