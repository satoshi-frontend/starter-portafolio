import { ActionLink, Card, Container, SectionHeading } from "@satoshi/rc-ui";

import {
  PROJECTS,
  scrollToSection,
  type ProjectsSectionProps,
} from "@portafolio";

import type { JSX } from "react";

/**
 * @description Presenta la cuadricula de proyectos destacados del portafolio.
 * @param props Contiene la traduccion y el manejador de seleccion de proyecto.
 * @returns La seccion de trabajos del portafolio.
 * @author Steveen Cues
 * @version 1.0.0
 */
export function ProjectsSection(props: ProjectsSectionProps): JSX.Element {
  const { t, onSelect } = props;

  return (
    <Container
      as="section"
      className="scroll-mt-24 space-y-8 bg-[color:var(--color-base-100)]"
      direction="column"
      id="work"
      maxWidth="xl"
      padding="md"
      sectionSpacing="standard"
    >
      <SectionHeading
        eyebrow={t("portfolio.work.kicker")}
        level={2}
        size="lg"
        subtitle={t("portfolio.work.intro")}
        title={t("portfolio.work.title")}
      />
      <div className="grid min-w-0 w-full gap-6 md:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.map((item, index) => (
          <button
            aria-label={`${t("portfolio.work.openProject")} ${t(item.title)}`}
            className="group text-left"
            key={item.number}
            onClick={() => {
              onSelect(index);
              scrollToSection("top");
            }}
            type="button"
          >
            <Card
              className="card relative min-w-0 overflow-hidden border border-[color:color-mix(in_oklab,var(--color-base-content)_12%,transparent)] bg-[color:var(--color-base-100)] shadow-md transition-all duration-300 hover:-translate-y-1 hover:border-[color:color-mix(in_oklab,var(--color-primary)_45%,transparent)] hover:shadow-xl motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              variant="base"
            >
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 z-10 h-[3px] origin-left scale-x-0 bg-[color:var(--color-primary)] transition-transform duration-500 group-hover:scale-x-100 motion-reduce:transition-none motion-reduce:group-hover:scale-x-100"
              />
              <figure className="relative aspect-[4/3] overflow-hidden">
                <img
                  alt={t(item.imageAlt)}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  decoding="async"
                  loading="lazy"
                  src={item.image}
                />
                <span className="absolute right-3 top-3 rounded-full bg-black/55 px-2.5 py-1 text-xs font-bold tabular-nums text-white backdrop-blur-sm">
                  {item.number}
                </span>
              </figure>
              <div className="card-body">
                <p className="flex items-center gap-2 text-sm font-medium text-[color:var(--color-primary)]">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[color:var(--color-primary)]"
                  />
                  {t(item.category)}
                </p>
                <h3 className="card-title break-words">{t(item.title)}</h3>
                <p className="break-words text-sm text-[color:color-mix(in_oklab,var(--color-base-content)_70%,transparent)]">
                  {t(item.description)}
                </p>
                <span className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-[color:var(--color-primary)]">
                  {t("portfolio.work.openProject")}
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
                  >
                    →
                  </span>
                </span>
              </div>
            </Card>
          </button>
        ))}
      </div>
      <div className="flex w-full flex-col justify-between gap-3 border-t border-[color:var(--color-base-300)] pt-5 sm:flex-row">
        <p className="text-sm text-[color:color-mix(in_oklab,var(--color-base-content)_70%,transparent)]">
          {t("portfolio.work.footer")}
        </p>
        <ActionLink
          className="self-start sm:self-auto"
          href="#contact"
          variant="inline"
        >
          {t("portfolio.work.cta")}
        </ActionLink>
      </div>
    </Container>
  );
}
