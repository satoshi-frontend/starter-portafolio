import { Header, HeaderSpacer } from "@satoshi/rc-ui";

import {
  HEADER_CONTACT_BUTTON_CLASSES,
  HEADER_CONTACT_ICON_CLASSES,
  HEADER_NAV_ITEMS,
  HEADER_NAV_PILL_CLASSES,
  useBrandAssets,
  type SiteHeaderProps,
} from "@portafolio";

import type { JSX } from "react";

/**
 * @description Presenta el header fijo del portafolio con contacto de acento.
 * @param props Contiene la funcion de traduccion y la seccion activa.
 * @returns El header del sitio del portafolio.
 * @author Steveen Cues
 * @version 2.4.0
 */
export function SiteHeader(props: SiteHeaderProps): JSX.Element {
  const { t, activeSection } = props;
  const brand = useBrandAssets();

  return (
    <>
      <Header
        className={`${HEADER_NAV_PILL_CLASSES} [&_[role="option"]:hover]:bg-[color:color-mix(in_oklab,var(--color-primary)_14%,transparent)] [&_[role="option"]]:transition-colors`}
        logo={{
          src: brand.logo,
          mobileSrc: brand.isotype,
          alt: t("portfolio.brand"),
          href: "#top",
          width: 128,
          height: 68,
        }}
        navigationItems={HEADER_NAV_ITEMS.map((item) => ({
          label: t(item.labelKey),
          href: `#${item.id}`,
        }))}
        activeHref={activeSection === null ? undefined : `#${activeSection}`}
        showThemeSelector
        showLanguageSelector
        logoPosition="left"
        position="fixed"
        surface="transparent"
        mobileSelectors="compact"
        translations={{
          menuOpen: "menu.open",
          menuClose: "menu.close",
          navigationLabel: "navigation.main",
        }}
        additionalActions={
          <a className={HEADER_CONTACT_BUTTON_CLASSES} href="#contact">
            {t("portfolio.navigation.contact")}
            <span aria-hidden="true" className={HEADER_CONTACT_ICON_CLASSES}>
              ↗
            </span>
          </a>
        }
      />
      <HeaderSpacer compact position="fixed" />
    </>
  );
}
