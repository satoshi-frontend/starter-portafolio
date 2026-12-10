import {
  AnalyticsAdapterContract,
  createGtagFunction,
  readGlobalScope,
  resolveDataLayer,
  resolveGtag,
} from "@application";
import {
  GTAG_FUNCTION_NAME,
  GTAG_SCRIPT_URL,
  MEASUREMENT_ID_PATTERN,
  type AnalyticsConfig,
  type AnalyticsConsent,
  type AnalyticsEventDto,
} from "@domain";

/**
 * @description Adaptador concreto de Google Analytics 4 que implementa el contrato abstracto con gtag.js siguiendo el patron oficial de Google.
 * @author Steveen Cues
 * @version 1.1.0
 */
export class GoogleAnalyticsAdapter extends AnalyticsAdapterContract {
  /**
   * @description Inicializa el dataLayer, la funcion gtag y el script oficial de Google.
   * @param config Configuracion con el ID de medicion.
   */
  protected initializeProvider(config: AnalyticsConfig): void {
    if (!MEASUREMENT_ID_PATTERN.test(config.measurementId)) {
      return;
    }

    const dataLayer = resolveDataLayer();
    const gtag = resolveGtag() ?? createGtagFunction(dataLayer);

    readGlobalScope()[GTAG_FUNCTION_NAME] = gtag;

    gtag("js", new Date());
    gtag("config", config.measurementId);

    this.loadScript(config.measurementId);
  }

  /**
   * @description Propaga el consentimiento de analitica a Google.
   * @param consent Consentimiento otorgado o rechazado por el usuario.
   */
  protected applyConsent(consent: AnalyticsConsent): void {
    const gtag = resolveGtag();

    if (gtag === undefined) {
      return;
    }

    gtag("consent", "update", {
      analytics_storage: consent,
    });
  }

  /**
   * @description Despacha el evento hacia el dataLayer de Google.
   * @param event Evento de transporte con nombre y parametros.
   */
  protected dispatch(event: AnalyticsEventDto): void {
    const gtag = resolveGtag();

    if (gtag === undefined) {
      return;
    }

    gtag("event", event.name, event.params);
  }

  /**
   * @description Carga el script de gtag de forma diferida.
   * @param measurementId ID de medicion de Google Analytics.
   * @returns void.
   * @author Steveen Cues
   * @version 1.1.0
   */
  private loadScript(measurementId: string): void {
    const script = document.createElement("script");
    script.async = true;
    script.src = `${GTAG_SCRIPT_URL}${measurementId}`;
    document.head.appendChild(script);
  }
}
