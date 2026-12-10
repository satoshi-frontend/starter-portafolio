import { SocialLinks } from "@satoshi/rc-ui";

import { SOCIAL_LINKS, useBrandAssets } from "@portafolio";

import type { SectionProps } from "@portafolio";
import type { JSX } from "react";

/**
 * @description Presenta el pie de pagina con marca, privacidad y enlaces.
 * @param props Contiene la funcion de traduccion.
 * @returns El pie de pagina del sitio del portafolio.
 * @author Steveen Cues
 * @version 2.0.0
 */
export function SiteFooter(props: SectionProps): JSX.Element {
  const { t } = props;
  const brand = useBrandAssets();

  return (
    <footer
      className="relative overflow-hidden bg-[color:var(--color-base-200)]"
      id="privacy"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,color-mix(in_oklab,var(--color-primary)_60%,transparent),transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/2 -z-10 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-[color:color-mix(in_oklab,var(--color-primary)_8%,transparent)] blur-3xl"
      />
      <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="min-w-0 space-y-4 md:col-span-5">
            <a aria-label={t("portfolio.brand")} href="#top">
              <img
                alt=""
                className="w-40"
                height="89"
                src={brand.logo}
                width="160"
              />
            </a>
            <p className="max-w-sm break-words text-sm leading-relaxed text-[color:color-mix(in_oklab,var(--color-base-content)_70%,transparent)]">
              {t("portfolio.privacy.description")}
            </p>
            <SocialLinks
              links={SOCIAL_LINKS.map((link) => ({
                ...link,
                label: t(`portfolio.social.${link.name}`),
              }))}
            />
          </div>
          <nav
            aria-label={t("portfolio.privacy.title")}
            className="min-w-0 space-y-3 md:col-span-4"
          >
            <h2 className="text-sm font-semibold uppercase tracking-wider text-[color:color-mix(in_oklab,var(--color-base-content)_50%,transparent)]">
              {t("portfolio.privacy.title")}
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  className="break-words text-[color:color-mix(in_oklab,var(--color-base-content)_75%,transparent)] transition-colors duration-300 hover:text-[color:var(--color-primary)] motion-reduce:transition-none"
                  href="#contact"
                >
                  {t("portfolio.privacy.consent.title")}
                </a>
              </li>
              <li>
                <a
                  className="break-words text-[color:color-mix(in_oklab,var(--color-base-content)_75%,transparent)] transition-colors duration-300 hover:text-[color:var(--color-primary)] motion-reduce:transition-none"
                  href="#contact"
                >
                  {t("portfolio.privacy.consent.description")}
                </a>
              </li>
              <li>
                <a
                  className="break-words text-[color:color-mix(in_oklab,var(--color-base-content)_75%,transparent)] transition-colors duration-300 hover:text-[color:var(--color-primary)] motion-reduce:transition-none"
                  href="#contact"
                >
                  {t("portfolio.privacy.consent.details")}
                </a>
              </li>
            </ul>
          </nav>
          <div className="min-w-0 space-y-3 md:col-span-3">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-[color:color-mix(in_oklab,var(--color-base-content)_50%,transparent)]">
              {t("portfolio.contact.badge")}
            </h2>
            <p className="max-w-xs break-words text-sm leading-relaxed text-[color:color-mix(in_oklab,var(--color-base-content)_70%,transparent)]">
              {t("portfolio.contact.description")}
            </p>
          </div>
        </div>
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[color:color-mix(in_oklab,var(--color-base-content)_10%,transparent)] pt-6 sm:flex-row">
          <p className="text-sm text-[color:color-mix(in_oklab,var(--color-base-content)_60%,transparent)]">
            © {new Date().getFullYear()} {t("portfolio.brand")}.{" "}
            {t("portfolio.footer.rights")}
          </p>
          <p className="text-xs text-[color:color-mix(in_oklab,var(--color-base-content)_45%,transparent)]">
            {t("portfolio.privacy.consent.necessary")}
          </p>
        </div>
      </div>
    </footer>
  );
}
