import { AnalyticsRepositoryContract } from "../contracts";

import type { AnalyticsAdapterContract } from "../../adapter/contracts";
import type {
  AnalyticsConfig,
  AnalyticsConsent,
  AnalyticsEventDto,
} from "@domain";

/**
 * @description Implementacion del repositorio de analitica que delega en el adaptador de infraestructura.
 * @author Steveen Cues
 * @version 1.0.0
 */
export class AnalyticsRepository extends AnalyticsRepositoryContract {
  private readonly adapter: AnalyticsAdapterContract;

  /**
   * @description Crea el repositorio con el adaptador inyectado.
   * @param adapter Adaptador concreto que cumple el contrato de analitica.
   */
  constructor(adapter: AnalyticsAdapterContract) {
    super();
    this.adapter = adapter;
  }

  /**
   * @description Inicializa el adaptador del proveedor.
   * @param config Configuracion con el ID de medicion.
   */
  initialize(config: AnalyticsConfig): void {
    this.adapter.initialize(config);
  }

  /**
   * @description Actualiza el consentimiento en el adaptador.
   * @param consent Consentimiento otorgado o rechazado por el usuario.
   */
  setConsent(consent: AnalyticsConsent): void {
    this.adapter.setConsent(consent);
  }

  /**
   * @description Registra el evento de transporte en el adaptador.
   * @param event Evento de transporte saneado con nombre y parametros.
   */
  trackEvent(event: AnalyticsEventDto): void {
    this.adapter.sendEvent(event);
  }
}
