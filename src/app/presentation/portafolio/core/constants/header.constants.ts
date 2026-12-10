/**
 * @description Clases del boton de contacto del header con acento y microinteraccion.
 * @author Steveen Cues
 * @version 1.1.0
 */
export const HEADER_CONTACT_BUTTON_CLASSES =
  "group inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-content shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:translate-y-0 motion-reduce:transition-none motion-reduce:hover:translate-y-0";

/**
 * @description Clases del icono del boton de contacto con microinteraccion.
 * @author Steveen Cues
 * @version 1.1.0
 */
export const HEADER_CONTACT_ICON_CLASSES =
  "inline-block transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none";

/**
 * @description Clases de la pastilla del header con glassmorphism y navegacion subrayada.
 * @author Steveen Cues
 * @version 1.6.0
 */
export const HEADER_NAV_PILL_CLASSES =
  "border-base-300/70 shadow-sm backdrop-blur-xl";

/**
 * @description Secciones enlazadas desde la navegacion del header.
 * @author Steveen Cues
 * @version 1.0.0
 */
export const HEADER_NAV_ITEMS = [
  { id: "work", labelKey: "portfolio.navigation.work" },
  { id: "services", labelKey: "portfolio.navigation.services" },
  { id: "faq", labelKey: "portfolio.navigation.faq" },
  { id: "about", labelKey: "portfolio.navigation.about" },
] as const;
