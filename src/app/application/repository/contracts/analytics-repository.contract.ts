import type {
  AnalyticsConfig,
  AnalyticsConsent,
  AnalyticsEventDto,
} from "@domain";

/**
 * @description Contrato abstracto del repositorio de analitica con las operaciones que necesita la aplicacion.
 * @author Steveen Cues
 * @version 1.0.0
 */
export abstract class AnalyticsRepositoryContract {
  /**
   * @description Inicializa el repositorio con la configuracion del proveedor.
   * @param config Configuracion con el ID de medicion.
   */
  abstract initialize(config: AnalyticsConfig): void;

  /**
   * @description Actualiza el consentimiento de almacenamiento de analitica.
   * @param consent Consentimiento otorgado o rechazado por el usuario.
   */
  abstract setConsent(consent: AnalyticsConsent): void;

  /**
   * @description Registra un evento de transporte en el proveedor.
   * @param event Evento de transporte saneado con nombre y parametros.
   */
  abstract trackEvent(event: AnalyticsEventDto): void;
}
