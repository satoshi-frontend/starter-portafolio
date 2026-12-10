import type { AnalyticsUseCase } from "../../usecase";
import type { AnalyticsEvent } from "@domain";

/**
 * @description Contrato del interactor de analitica que expone el caso de uso a la presentacion.
 * @author Steveen Cues
 * @version 1.0.0
 */
export interface AnalyticsInteractorContract extends AnalyticsUseCase {
  /**
   * @description Registra un evento de dominio saneandolo con el mapper.
   * @param event Evento de dominio con nombre y parametros.
   */
  trackDomainEvent(event: AnalyticsEvent): void;
}
