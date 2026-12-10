import type {
  AnalyticsConfig,
  AnalyticsConsent,
  AnalyticsEventDto,
} from "@domain";

/**
 * @description Caso de uso de analitica con las operaciones de negocio que orquesta el interactor.
 * @author Steveen Cues
 * @version 1.0.0
 */
export interface AnalyticsUseCase {
  /**
   * @description Inicializa el proveedor de analitica.
   * @param config Configuracion con el ID de medicion.
   */
  initialize(config: AnalyticsConfig): void;

  /**
   * @description Actualiza el consentimiento de analitica.
   * @param consent Consentimiento otorgado o rechazado por el usuario.
   */
  setConsent(consent: AnalyticsConsent): void;

  /**
   * @description Registra un evento de negocio en el proveedor.
   * @param event Evento de transporte saneado con nombre y parametros.
   */
  trackEvent(event: AnalyticsEventDto): void;
}
