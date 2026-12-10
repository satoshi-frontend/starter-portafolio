import { COOKIE_CONSENT_STORAGE_KEY } from "@portafolio";

/**
 * @description Preferencia de privacidad guardada por el visitante.
 * @author Steveen Cues
 * @version 1.1.0
 */
export interface CookiePreference {
  readonly necessary: true;
  readonly optional: boolean;
}

/**
 * @description Comprueba si ya se guardo una preferencia valida de privacidad.
 * @returns Devuelve si existe una eleccion de privacidad almacenada.
 * @author Steveen Cues
 * @version 1.0.0
 */
export function hasSavedCookiePreference(): boolean {
  return readCookiePreference() !== null;
}

/**
 * @description Lee la preferencia de privacidad guardada y valida su forma.
 * @returns La preferencia validada o null cuando no existe o esta corrupta.
 * @author Steveen Cues
 * @version 1.1.0
 */
export function readCookiePreference(): CookiePreference | null {
  try {
    const saved = window.localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY);

    if (saved === null) {
      return null;
    }

    const preference: unknown = JSON.parse(saved);

    if (
      typeof preference !== "object" ||
      preference === null ||
      !("necessary" in preference) ||
      !("optional" in preference)
    ) {
      return null;
    }

    const necessary: unknown = preference.necessary;
    const optional: unknown = preference.optional;

    if (necessary !== true || typeof optional !== "boolean") {
      return null;
    }

    return { necessary: true, optional };
  } catch (error) {
    console.error("Unable to read cookie consent preference.", error);
    return null;
  }
}
