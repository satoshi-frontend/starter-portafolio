/**
 * @description Estructura del dataLayer de Google Tag Manager como cola de argumentos.
 * @author Steveen Cues
 * @version 1.1.1
 */
export type GtagDataLayer = unknown[];

/**
 * @description Firma de la funcion gtag global de Google.
 * @author Steveen Cues
 * @version 1.1.1
 */
export type GtagFunction = (...args: unknown[]) => void;
