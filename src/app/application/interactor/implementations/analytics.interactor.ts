import { AnalyticsEventMapper } from "../../mappers";

import type { AnalyticsRepositoryContract } from "../../repository/contracts";
import type { AnalyticsInteractorContract } from "../contracts";
import type {
  AnalyticsConfig,
  AnalyticsConsent,
  AnalyticsEvent,
  AnalyticsEventDto,
} from "@domain";

/**
 * @description Implementacion del interactor de analitica que orquesta el mapper y el repositorio abstracto.
 * @author Steveen Cues
 * @version 1.0.0
 */
export class AnalyticsInteractor implements AnalyticsInteractorContract {
  private readonly repository: AnalyticsRepositoryContract;
  private readonly mapper: AnalyticsEventMapper;

  /**
   * @description Crea el interactor con sus dependencias inyectadas.
   * @param repository Repositorio abstracto de analitica.
   * @param mapper Mapper de eventos de analitica.
   */
  constructor(
    repository: AnalyticsRepositoryContract,
    mapper: AnalyticsEventMapper = new AnalyticsEventMapper(),
  ) {
    this.repository = repository;
    this.mapper = mapper;
  }

  /**
   * @description Inicializa el proveedor de analitica.
   * @param config Configuracion con el ID de medicion.
   */
  initialize(config: AnalyticsConfig): void {
    this.repository.initialize(config);
  }

  /**
   * @description Actualiza el consentimiento de analitica.
   * @param consent Consentimiento otorgado o rechazado por el usuario.
   */
  setConsent(consent: AnalyticsConsent): void {
    this.repository.setConsent(consent);
  }

  /**
   * @description Registra un evento de transporte en el repositorio.
   * @param event Evento de transporte saneado con nombre y parametros.
   */
  trackEvent(event: AnalyticsEventDto): void {
    this.repository.trackEvent(event);
  }

  /**
   * @description Registra el evento de dominio saneado y descarta los invalidos.
   * @param event Evento de dominio con nombre y parametros.
   */
  trackDomainEvent(event: AnalyticsEvent): void {
    const dto = this.mapper.toDto(event);

    if (dto === null) {
      return;
    }

    this.repository.trackEvent(dto);
  }
}
