import { useCallback, useEffect, useMemo, useState } from "react";

import {
  AnalyticsRepository,
  EmailRepository,
  useAnalytics,
  useEmail,
} from "@application";
import { EmailJsAdapter, GoogleAnalyticsAdapter } from "@infrastructure";
import {
  ANALYTICS_CAROUSEL_EVENT,
  ANALYTICS_CONSENT_EVENT,
  ANALYTICS_CONTACT_EVENT,
  ANALYTICS_FAQ_OPEN_EVENT,
  ANALYTICS_HERO_CTA_EVENT,
  ANALYTICS_PROJECT_SELECT_EVENT,
  ANALYTICS_SECTION_ENGAGEMENT_EVENT,
  ANALYTICS_SECTION_VIEW_EVENT,
  ANALYTICS_TOUR_EVENT,
  MILLISECONDS_PER_SECOND,
  SECTION_ENGAGEMENT_MIN_SECONDS,
  buildTourSteps,
  readCookiePreference,
  useProjectCarousel,
  useActiveSection,
  type ProjectCarouselResult,
  type SectionId,
  type TourStep,
  type Translate,
} from "@portafolio";

import type { ContactMessage, ContactSendResult } from "@domain";

/**
 * @description Resultado del hook de orquestacion de la pantalla del portafolio.
 * @author Steveen Cues
 * @version 1.2.0
 */
export interface PortafolioScreenResult {
  readonly hasPrivacyChoice: boolean;
  readonly activeSection: SectionId | null;
  readonly carousel: ProjectCarouselResult;
  readonly tourSteps: readonly TourStep[];
  readonly onPreferenceSaved: () => void;
  readonly onContactSubmit: (
    message: ContactMessage,
  ) => Promise<ContactSendResult>;
  readonly onHeroCta: () => void;
  readonly onProjectSelect: (index: number) => void;
  readonly onFaqOpen: (questionKey: string) => void;
}

/**
 * @description Hook de orquestacion de la pantalla del portafolio. Compone el carrusel, la seccion activa, la guia, el tracking de analitica y el envio de correo.
 * @param measurementId ID de medicion de Google Analytics inyectado por el host.
 * @param emailjsServiceId Service ID de EmailJS inyectado por el host.
 * @param emailjsTemplateId Template ID de EmailJS inyectado por el host.
 * @param emailjsPublicKey Clave publica de EmailJS inyectada por el host.
 * @param t Funcion de traduccion del contexto de idioma.
 * @returns Estado y manejadores listos para la pantalla.
 * @author Steveen Cues
 * @version 1.3.0
 */
export function usePortafolioScreen(
  measurementId: string,
  emailjsServiceId: string,
  emailjsTemplateId: string,
  emailjsPublicKey: string,
  t: Translate,
): PortafolioScreenResult {
  const [hasPrivacyChoice, setHasPrivacyChoice] = useState(
    readCookiePreference() !== null,
  );
  const [optionalAnalyticsAllowed, setOptionalAnalyticsAllowed] = useState(
    () => readCookiePreference()?.optional ?? false,
  );
  const analyticsRepository = useMemo(
    () => new AnalyticsRepository(new GoogleAnalyticsAdapter()),
    [],
  );
  const emailRepository = useMemo(
    () => new EmailRepository(new EmailJsAdapter()),
    [],
  );
  const { grantConsent, denyConsent, trackEvent } = useAnalytics({
    measurementId,
    repository: analyticsRepository,
  });
  const { sendContactMessage } = useEmail({
    publicKey: emailjsPublicKey,
    repository: emailRepository,
    serviceId: emailjsServiceId,
    templateId: emailjsTemplateId,
  });
  const carousel = useProjectCarousel();
  const activeSection = useActiveSection();
  const tourSteps = useMemo(() => buildTourSteps(t), [t]);

  useEffect((): void => {
    if (!hasPrivacyChoice) {
      return;
    }

    if (optionalAnalyticsAllowed) {
      grantConsent();
    } else {
      denyConsent();
    }
  }, [denyConsent, grantConsent, hasPrivacyChoice, optionalAnalyticsAllowed]);

  useEffect(() => {
    if (activeSection === null) {
      return;
    }

    trackEvent(ANALYTICS_SECTION_VIEW_EVENT, { section_id: activeSection });

    const enteredAt = Date.now();
    const engagedSection: SectionId = activeSection;

    return (): void => {
      const elapsedSeconds = Math.round(
        (Date.now() - enteredAt) / MILLISECONDS_PER_SECOND,
      );

      if (elapsedSeconds < SECTION_ENGAGEMENT_MIN_SECONDS) {
        return;
      }

      trackEvent(ANALYTICS_SECTION_ENGAGEMENT_EVENT, {
        section_id: engagedSection,
        engagement_seconds: elapsedSeconds,
      });
    };
  }, [activeSection, trackEvent]);

  useEffect((): void => {
    trackEvent(ANALYTICS_CAROUSEL_EVENT, {
      project_number: carousel.project.number,
    });
  }, [carousel.project.number, trackEvent]);

  const onPreferenceSaved = useCallback((): void => {
    const preference = readCookiePreference();

    setHasPrivacyChoice(preference !== null);
    setOptionalAnalyticsAllowed(preference?.optional ?? false);

    if (preference === null) {
      return;
    }

    if (preference.optional) {
      grantConsent();
      trackEvent(ANALYTICS_CONSENT_EVENT, { decision: "granted" });
    } else {
      denyConsent();
      trackEvent(ANALYTICS_CONSENT_EVENT, { decision: "denied" });
    }
  }, [denyConsent, grantConsent, trackEvent]);

  const onContactSubmit = useCallback(
    async (message: ContactMessage): Promise<ContactSendResult> => {
      trackEvent(ANALYTICS_CONTACT_EVENT, {});

      return sendContactMessage(message);
    },
    [sendContactMessage, trackEvent],
  );

  const onHeroCta = useCallback((): void => {
    trackEvent(ANALYTICS_HERO_CTA_EVENT, { cta: "primary" });
  }, [trackEvent]);

  const onProjectSelect = useCallback(
    (index: number): void => {
      carousel.setActiveProject(index);
      trackEvent(ANALYTICS_PROJECT_SELECT_EVENT, {
        project_number: carousel.project.number,
        project_index: index,
      });
    },
    [carousel, trackEvent],
  );

  const onFaqOpen = useCallback(
    (questionKey: string): void => {
      trackEvent(ANALYTICS_FAQ_OPEN_EVENT, { question: questionKey });
    },
    [trackEvent],
  );

  useEffect((): void => {
    if (!hasPrivacyChoice) {
      return;
    }

    trackEvent(ANALYTICS_TOUR_EVENT, { action: "start" });
  }, [hasPrivacyChoice, trackEvent]);

  return {
    hasPrivacyChoice,
    activeSection,
    carousel,
    tourSteps,
    onPreferenceSaved,
    onContactSubmit,
    onHeroCta,
    onProjectSelect,
    onFaqOpen,
  };
}
