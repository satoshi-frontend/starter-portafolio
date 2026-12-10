import {
  GTAG_DATA_LAYER_NAME,
  GTAG_FUNCTION_NAME,
  type GtagDataLayer,
  type GtagFunction,
} from "@domain";

/**
 * @description Comprueba si un valor desconocido es un dataLayer valido.
 * @param value Valor leido del objeto global.
 * @returns True cuando el valor es un array con metodo push.
 * @author Steveen Cues
 * @version 1.1.1
 */
export function isGtagDataLayer(value: unknown): value is GtagDataLayer {
  return Array.isArray(value) && typeof value.push === "function";
}

/**
 * @description Comprueba si un valor desconocido es la funcion gtag.
 * @param value Valor leido del objeto global.
 * @returns True cuando el valor es una funcion invocable.
 * @author Steveen Cues
 * @version 1.1.0
 */
export function isGtagFunction(value: unknown): value is GtagFunction {
  return typeof value === "function";
}

/**
 * @description Lee el objeto global tipado para la integracion con Google.
 * @returns Registro con las propiedades globales de Google Analytics.
 * @author Steveen Cues
 * @version 1.1.0
 */
export function readGlobalScope(): Record<string, unknown> {
  const scope: Record<string, unknown> = globalThis;

  return scope;
}

/**
 * @description Crea el dataLayer como array real siguiendo el patron oficial de Google.
 * @returns Array dataLayer con su metodo push nativo.
 * @author Steveen Cues
 * @version 1.1.1
 */
export function createDataLayer(): GtagDataLayer {
  const queue: GtagDataLayer = [];

  return queue;
}

/**
 * @description Obtiene o crea el dataLayer global de Google Tag Manager.
 * @returns Array dataLayer global listo para recibir argumentos.
 * @author Steveen Cues
 * @version 1.1.0
 */
export function resolveDataLayer(): GtagDataLayer {
  const scope = readGlobalScope();
  const existing = scope[GTAG_DATA_LAYER_NAME];

  if (isGtagDataLayer(existing)) {
    return existing;
  }

  const created = createDataLayer();
  scope[GTAG_DATA_LAYER_NAME] = created;

  return created;
}

/**
 * @description Crea la funcion gtag siguiendo el patron oficial: empuja arguments al dataLayer.
 * @param dataLayer Cola global de Google Tag Manager.
 * @returns Funcion gtag compatible con el snippet oficial de Google.
 * @author Steveen Cues
 * @version 1.1.0
 */
export function createGtagFunction(dataLayer: GtagDataLayer): GtagFunction {
  return function gtag(this: unknown): void {
    dataLayer.push(arguments);
  };
}

/**
 * @description Obtiene la funcion gtag global cuando ya fue inicializada.
 * @returns Funcion gtag o undefined cuando no existe.
 * @author Steveen Cues
 * @version 1.1.0
 */
export function resolveGtag(): GtagFunction | undefined {
  const candidate = readGlobalScope()[GTAG_FUNCTION_NAME];

  return isGtagFunction(candidate) ? candidate : undefined;
}
