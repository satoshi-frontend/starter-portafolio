/**
 * @description URL base de la API REST de EmailJS.
 * @author Steveen Cues
 * @version 1.0.0
 */
export const EMAILJS_API_URL = "https://api.emailjs.com/api/v1.0/email/send";

/**
 * @description Tiempo maximo de espera del envio en milisegundos.
 * @author Steveen Cues
 * @version 1.0.0
 */
export const EMAILJS_TIMEOUT_MS = 10000;

/**
 * @description Nombre de la cabecera de la clave publica de EmailJS.
 * @author Steveen Cues
 * @version 1.1.0
 */
export const EMAILJS_PUBLIC_KEY_HEADER = "origin";

/**
 * @description Longitud maxima del nombre en el mensaje de contacto.
 * @author Steveen Cues
 * @version 1.0.0
 */
export const CONTACT_NAME_MAX_LENGTH = 80;

/**
 * @description Longitud maxima del correo en el mensaje de contacto.
 * @author Steveen Cues
 * @version 1.0.0
 */
export const CONTACT_EMAIL_MAX_LENGTH = 120;

/**
 * @description Longitud maxima del mensaje de contacto.
 * @author Steveen Cues
 * @version 1.0.0
 */
export const CONTACT_MESSAGE_MAX_LENGTH = 1000;
