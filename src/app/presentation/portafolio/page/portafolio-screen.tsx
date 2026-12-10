import { CookieConsent, GuidedTour } from "@satoshi/rc-ui";

import {
  COOKIE_CONSENT_STORAGE_KEY,
  usePortafolioScreen,
  AboutSection,
  ClientsSection,
  ContactSection,
  FaqSection,
  HeroSection,
  ProcessSection,
  ProjectsSection,
  ServicesSection,
  ValueSection,
  SiteFooter,
  SiteHeader,
  type PortafolioScreenProps,
} from "@portafolio";

import type { JSX } from "react";

/**
 * @description Presenta el portafolio digital de Satoshi Software Solutions.
 * @param props Contiene la traduccion, el ID de medicion y los IDs de correo inyectados.
 * @returns La pantalla completa del portafolio.
 * @author Steveen Cues
 * @version 2.6.0
 */
export function PortafolioScreen(props: PortafolioScreenProps): JSX.Element {
  const {
    t,
    measurementId = "",
    emailjsPublicKey = "",
    emailjsServiceId = "",
    emailjsTemplateId = "",
  } = props;
  const {
    hasPrivacyChoice,
    activeSection,
    carousel,
    tourSteps,
    onPreferenceSaved,
    onContactSubmit,
    onHeroCta,
    onProjectSelect,
    onFaqOpen,
  } = usePortafolioScreen(
    measurementId,
    emailjsServiceId,
    emailjsTemplateId,
    emailjsPublicKey,
    t,
  );

  return (
    <div
      className="min-h-screen scroll-pt-28 bg-base-100 text-base-content md:scroll-pt-36"
      id="top"
    >
      <SiteHeader activeSection={activeSection} t={t} />
      <main>
        <HeroSection
          onChange={carousel.changeProject}
          onCtaClick={onHeroCta}
          onInteract={carousel.setIsInteracting}
          project={carousel.project}
          t={t}
        />
        <ClientsSection t={t} />
        <ProjectsSection onSelect={onProjectSelect} t={t} />
        <ValueSection t={t} />
        <ServicesSection t={t} />
        <ProcessSection t={t} />
        <FaqSection t={t} onOpen={onFaqOpen} />
        <AboutSection t={t} />
        <ContactSection
          emailjsPublicKey={emailjsPublicKey}
          emailjsServiceId={emailjsServiceId}
          emailjsTemplateId={emailjsTemplateId}
          onSubmitTracked={onContactSubmit}
          t={t}
        />
      </main>
      <SiteFooter t={t} />
      <GuidedTour
        enabled={hasPrivacyChoice}
        steps={tourSteps}
        translations={{
          openGuide: t("portfolio.tour.openGuide"),
          stepOf: t("portfolio.tour.stepOf"),
          back: t("portfolio.tour.back"),
          next: t("portfolio.tour.next"),
          skip: t("portfolio.tour.skip"),
          finish: t("portfolio.tour.finish"),
        }}
      />
      <CookieConsent
        onPreferenceSaved={onPreferenceSaved}
        storageKey={COOKIE_CONSENT_STORAGE_KEY}
        translations={{
          title: t("portfolio.privacy.consent.title"),
          description: t("portfolio.privacy.consent.description"),
          details: t("portfolio.privacy.consent.details"),
          settings: t("portfolio.privacy.consent.settings"),
          necessary: t("portfolio.privacy.consent.necessary"),
          optional: t("portfolio.privacy.consent.optional"),
          acceptAll: t("portfolio.privacy.consent.acceptAll"),
          necessaryOnly: t("portfolio.privacy.consent.necessaryOnly"),
          manage: t("portfolio.privacy.consent.manage"),
          save: t("portfolio.privacy.consent.save"),
        }}
      />
    </div>
  );
}
