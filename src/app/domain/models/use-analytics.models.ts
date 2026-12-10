import type { AnalyticsRepositoryContract } from "@application";

/**
 * @description Propiedades del hook de analitica con repositorio e ID inyectados.
 * @author Steveen Cues
 * @version 1.0.0
 */
export interface UseAnalyticsProps {
  readonly repository: AnalyticsRepositoryContract;
  readonly measurementId: string;
}
