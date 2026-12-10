/**
 * @description Nombre global del dataLayer de Google Tag Manager.
 * @author Steveen Cues
 * @version 1.0.0
 */
export const GTAG_DATA_LAYER_NAME = "dataLayer";

/**
 * @description Nombre global de la funcion gtag de Google Analytics.
 * @author Steveen Cues
 * @version 1.0.0
 */
export const GTAG_FUNCTION_NAME = "gtag";

/**
 * @description URL del script oficial de Google Analytics 4.
 * @author Steveen Cues
 * @version 1.0.0
 */
export const GTAG_SCRIPT_URL = "https://www.googletagmanager.com/gtag/js?id=";

/**
 * @description Longitud maxima permitida para el nombre de un evento.
 * @author Steveen Cues
 * @version 1.0.0
 */
export const EVENT_NAME_MAX_LENGTH = 40;

/**
 * @description Patron de nombres validos para eventos de Google Analytics.
 * @author Steveen Cues
 * @version 1.0.0
 */
export const EVENT_NAME_PATTERN = /^[a-zA-Z][a-zA-Z0-9_]*$/;

/**
 * @description Caracteres reservados que se normalizan en nombres y claves.
 * @author Steveen Cues
 * @version 1.0.0
 */
export const RESERVED_KEY_PATTERN = /[^a-zA-Z0-9_]/g;

/**
 * @description Longitud maxima permitida para las claves de parametros.
 * @author Steveen Cues
 * @version 1.0.0
 */
export const PARAM_KEY_MAX_LENGTH = 40;

/**
 * @description Patron de un ID de medicion valido de Google Analytics 4.
 * @author Steveen Cues
 * @version 1.1.0
 */
export const MEASUREMENT_ID_PATTERN = /^G-[A-Z0-9]{4,12}$/;
