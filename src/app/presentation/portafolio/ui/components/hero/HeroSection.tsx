import { Button, Container, SocialLinks } from "@satoshi/rc-ui";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";

import {
  COUNTER_PADDING_WIDTH,
  HERO_ACCENT_BASE_DELAY_MS,
  SOCIAL_LINKS,
  PROJECTS,
  heroStyle,
  renderHeroWords,
  scrollToSection,
  type HeroSectionProps,
} from "@portafolio";

import type { JSX } from "react";

/**
 * @description Presenta la seccion hero con el carrusel de proyectos destacados.
 * @param props Contiene la traduccion, el proyecto activo y los manejadores.
 * @returns La seccion hero del portafolio.
 * @author Steveen Cues
 * @version 1.1.0
 */
export function HeroSection(props: HeroSectionProps): JSX.Element {
  const { t, project, onChange, onInteract, onCtaClick } = props;
  const title = t("portfolio.hero.title");

  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[calc(100svh-6rem)] scroll-mt-24 items-end overflow-hidden bg-neutral text-neutral-content"
      id="hero"
    >
      <img
        alt={t(project.imageAlt)}
        className="absolute inset-0 -z-10 h-full w-full object-cover"
        decoding="async"
        fetchPriority="high"
        key={project.image}
        src={project.image}
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/40 to-black/20" />
      <Container
        className="w-full px-4 pb-28! pt-40! sm:px-4 sm:pb-40! sm:pt-40! md:pb-24! lg:pb-28!"
        direction="column"
        maxWidth="xl"
        padding="md"
      >
        <div className="grid w-full grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-5 lg:col-span-7 lg:space-y-7">
            <p
              className="hero-fade-up inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-white backdrop-blur-md"
              style={heroStyle("0ms")}
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-primary"
              />
              {t(project.category)}
            </p>
            <h1
              aria-label={title}
              className="hero-fade-up max-w-3xl text-4xl font-bold leading-tight tracking-tight text-white drop-shadow-lg sm:text-5xl md:text-6xl lg:text-7xl"
            >
              {renderHeroWords(title, 0, false)}
              {renderHeroWords(
                t("portfolio.hero.titleAccent"),
                title.split(" ").length * HERO_ACCENT_BASE_DELAY_MS,
                true,
              )}
            </h1>
            <p
              className="hero-fade-up max-w-xl text-base leading-relaxed text-white/85 sm:text-lg"
              style={heroStyle("500ms")}
            >
              {t("portfolio.hero.description")}
            </p>
            <div
              className="hero-fade-up flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
              style={heroStyle("650ms")}
            >
              <Button
                className="w-full sm:w-auto"
                onClick={() => {
                  onCtaClick?.();
                  scrollToSection("work");
                }}
                variant="primary"
              >
                {t("portfolio.hero.primaryCta")}{" "}
                <span aria-hidden="true">â†—</span>
              </Button>
              <a
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-2.5 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:border-white/50 hover:bg-white/20 sm:w-auto"
                href="#about"
              >
                {t("portfolio.hero.secondaryCta")}
              </a>
            </div>
            <p
              className="hero-fade-up hidden text-sm text-white/70 lg:block"
              style={heroStyle("800ms")}
            >
              {t("portfolio.hero.note")}
            </p>
          </div>
          <div
            aria-label={t("portfolio.carousel.label")}
            aria-roledescription={t("portfolio.carousel.roleDescription")}
            className="hero-fade-up flex w-full flex-col items-stretch gap-3 lg:col-span-5 lg:w-auto lg:items-stretch lg:gap-4"
            onBlurCapture={(event) => {
              if (
                !(event.relatedTarget instanceof Node) ||
                !event.currentTarget.contains(event.relatedTarget)
              ) {
                onInteract(false);
              }
            }}
            onFocusCapture={() => onInteract(true)}
            onMouseEnter={() => onInteract(true)}
            onMouseLeave={() => onInteract(false)}
            role="region"
            style={heroStyle("700ms")}
          >
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md">
              <div className="min-w-0">
                <p className="truncate text-xs font-medium uppercase tracking-wider text-white/60">
                  {t("portfolio.carousel.label")}
                </p>
                <p className="truncate text-sm font-semibold text-white">
                  {t(project.title)}
                </p>
              </div>
              <span className="shrink-0 rounded-full bg-primary px-2.5 py-1 text-xs font-bold tabular-nums text-primary-content">
                {project.number}
                <span className="mx-0.5 text-primary-content/50">/</span>
                {String(PROJECTS.length).padStart(COUNTER_PADDING_WIDTH, "0")}
              </span>
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 p-3 backdrop-blur-md">
              <div className="flex items-center gap-1.5">
                {PROJECTS.map((item) => (
                  <span
                    aria-hidden="true"
                    className={`h-1.5 rounded-full transition-all duration-500 ${
                      item.number === project.number
                        ? "w-7 bg-primary"
                        : "w-1.5 bg-white/40"
                    }`}
                    key={item.number}
                  />
                ))}
              </div>
              <span aria-hidden="true" className="mx-1 h-5 w-px bg-white/20" />
              <SocialLinks
                className="ml-auto"
                links={SOCIAL_LINKS.map((link) => ({
                  ...link,
                  label: t(`portfolio.social.${link.name}`),
                }))}
                variant="overlay"
              />
            </div>
            <div className="flex items-center gap-3">
              <button
                aria-label={t("portfolio.carousel.previous")}
                className="flex h-12 flex-1 items-center justify-center gap-2 rounded-2xl border border-white/20 bg-white/10 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 active:scale-95 hover:border-primary hover:bg-primary hover:text-primary-content focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none motion-reduce:active:scale-100 lg:flex-none lg:px-8"
                onClick={() => onChange("previous")}
                type="button"
              >
                <LuChevronLeft aria-hidden="true" size={18} />
              </button>
              <button
                aria-label={t("portfolio.carousel.next")}
                className="flex h-12 flex-1 items-center justify-center gap-2 rounded-2xl border border-white/20 bg-white/10 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 active:scale-95 hover:border-primary hover:bg-primary hover:text-primary-content focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none motion-reduce:active:scale-100 lg:flex-none lg:px-8"
                onClick={() => onChange("next")}
                type="button"
              >
                <LuChevronRight aria-hidden="true" size={18} />
              </button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
