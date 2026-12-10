import type {
  AnalyticsConfig,
  AnalyticsConsent,
  AnalyticsEventDto,
  AnalyticsProvider,
} from "@domain";

/**
 * @description Contrato abstracto del adaptador de analitica con estado comun de inicializacion y consentimiento.
 * @author Steveen Cues
 * @version 1.0.0
 */
export abstract class AnalyticsAdapterContract implements AnalyticsProvider {
  protected config: AnalyticsConfig | null = null;
  protected consent: AnalyticsConsent = "denied";
  protected isInitialized = false;

  /**
   * @description Inicializa el adaptador con la configuracion del proveedor.
   * @param config Configuracion con el ID de medicion.
   */
  initialize(config: AnalyticsConfig): void {
    if (this.isInitialized) {
      return;
    }

    this.config = config;
    this.initializeProvider(config);
    this.isInitialized = true;
  }

  /**
   * @description Actualiza el consentimiento y lo propaga al proveedor.
   * @param consent Consentimiento otorgado o rechazado por el usuario.
   */
  setConsent(consent: AnalyticsConsent): void {
    this.consent = consent;
    this.applyConsent(consent);
  }

  /**
   * @description Envia un evento saneado solo con consentimiento otorgado.
   * @param event Evento de transporte con nombre y parametros.
   */
  sendEvent(event: AnalyticsEventDto): void {
    if (!this.isInitialized || this.consent !== "granted") {
      return;
    }

    this.dispatch(event);
  }

  /**
   * @description Inicializa el proveedor concreto. Implementa cada adaptador.
   * @param config Configuracion con el ID de medicion.
   */
  protected abstract initializeProvider(config: AnalyticsConfig): void;

  /**
   * @description Aplica el consentimiento en el proveedor concreto.
   * @param consent Consentimiento otorgado o rechazado por el usuario.
   */
  protected abstract applyConsent(consent: AnalyticsConsent): void;

  /**
   * @description Despacha el evento hacia el proveedor concreto.
   * @param event Evento de transporte con nombre y parametros.
   */
  protected abstract dispatch(event: AnalyticsEventDto): void;
}
