import type {
  AnalyticsConfig,
  AnalyticsConsent,
  AnalyticsEventDto,
} from "@domain";

/**
 * @description Puerto del proveedor de analitica que implementa la infraestructura.
 * @author Steveen Cues
 * @version 1.0.0
 */
export interface AnalyticsProvider {
  /**
   * @description Inicializa el proveedor con su configuracion.
   * @param config Configuracion con el ID de medicion.
   */
  initialize(config: AnalyticsConfig): void;

  /**
   * @description Actualiza el consentimiento de almacenamiento de analitica.
   * @param consent Consentimiento otorgado o rechazado por el usuario.
   */
  setConsent(consent: AnalyticsConsent): void;

  /**
   * @description Envia un evento ya saneado al proveedor.
   * @param event Evento de transporte con nombre y parametros.
   */
  sendEvent(event: AnalyticsEventDto): void;
}
