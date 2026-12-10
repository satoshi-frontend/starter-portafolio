import { LuMail, LuShieldCheck, LuTimer } from "react-icons/lu";

import type { Translate } from "@portafolio";

/**
 * @description Paso de la guia paso a paso mostrada sobre el portafolio.
 * @author Steveen Cues
 * @version 1.0.0
 */
export interface TourStep {
  readonly targetId: string;
  readonly title: string;
  readonly description: string;
}

/**
 * @description Nota de confianza mostrada junto al formulario de contacto.
 * @author Steveen Cues
 * @version 2.2.0
 */
export interface ContactNote {
  readonly icon: typeof LuTimer;
  readonly text: string;
}

/**
 * @description Notas de confianza mostradas junto al formulario de contacto.
 * @author Steveen Cues
 * @version 2.2.0
 */
export const CONTACT_NOTES: readonly ContactNote[] = [
  { icon: LuTimer, text: "portfolio.contact.responseTime" },
  { icon: LuMail, text: "portfolio.contact.emailNote" },
  { icon: LuShieldCheck, text: "portfolio.contact.form.sendNote" },
];

/**
 * @description Claves de traduccion de los pasos de la guia del portafolio.
 * @author Steveen Cues
 * @version 1.0.0
 */
export const TOUR_STEP_KEYS = [
  "portfolio.tour.steps.intro",
  "portfolio.tour.steps.work",
  "portfolio.tour.steps.services",
  "portfolio.tour.steps.process",
  "portfolio.tour.steps.faq",
  "portfolio.tour.steps.contact",
] as const;

/**
 * @description Identificadores de destino de cada paso de la guia.
 * @author Steveen Cues
 * @version 1.0.0
 */
const TOUR_STEP_TARGETS: Record<string, string> = {
  "portfolio.tour.steps.intro": "hero",
};

/**
 * @description Construye los pasos de la guia con sus textos traducidos.
 * @param t Funcion de traduccion del contexto de idioma.
 * @returns Lista de pasos de la guia listos para el componente GuidedTour.
 * @author Steveen Cues
 * @version 1.0.0
 */
export function buildTourSteps(t: Translate): readonly TourStep[] {
  return TOUR_STEP_KEYS.map((stepKey) => {
    const segments = stepKey.split(".");
    const lastSegment = segments[segments.length - 1];
    const targetId =
      stepKey in TOUR_STEP_TARGETS ? TOUR_STEP_TARGETS[stepKey] : lastSegment;

    return {
      targetId,
      title: t(`${stepKey}.title`),
      description: t(`${stepKey}.description`),
    };
  });
}
