/**
 * @description Niveles de consentimiento de analitica aceptados por el usuario.
 * @author Steveen Cues
 * @version 1.0.0
 */
export type AnalyticsConsent = "granted" | "denied";

/**
 * @description Parametros tipados que puede llevar un evento de analitica.
 * @author Steveen Cues
 * @version 1.0.0
 */
export type AnalyticsEventParams = Record<string, string | number | boolean>;

/**
 * @description Evento de dominio de analitica emitido por la aplicacion.
 * @author Steveen Cues
 * @version 1.0.0
 */
export interface AnalyticsEvent {
  readonly name: string;
  readonly params: AnalyticsEventParams;
}

/**
 * @description Evento de analitica saneado listo para el transporte hacia el proveedor.
 * @author Steveen Cues
 * @version 1.0.0
 */
export interface AnalyticsEventDto {
  readonly name: string;
  readonly params: AnalyticsEventParams;
}

/**
 * @description Configuracion del proveedor de analitica.
 * @author Steveen Cues
 * @version 1.0.0
 */
export interface AnalyticsConfig {
  readonly measurementId: string;
}
