import { useCallback, useMemo } from "react";

import { AnalyticsInteractor } from "@application";

import type { AnalyticsInteractorContract } from "@application";
import type {
  AnalyticsEvent,
  AnalyticsEventParams,
  UseAnalyticsProps,
} from "@domain";

/**
 * @description Hook de presentacion del modulo de analitica que expone el contrato del interactor.
 * @param props Contiene el repositorio abstracto y el ID de medicion inyectados.
 * @returns Acciones de consentimiento y registro de eventos.
 * @author Steveen Cues
 * @version 1.1.0
 */
export function useAnalytics(props: UseAnalyticsProps): {
  readonly grantConsent: () => void;
  readonly denyConsent: () => void;
  readonly trackEvent: (name: string, params?: AnalyticsEventParams) => void;
} {
  const { repository, measurementId } = props;
  const interactor: AnalyticsInteractorContract = useMemo(
    () => new AnalyticsInteractor(repository),
    [repository],
  );

  const grantConsent = useCallback((): void => {
    interactor.initialize({ measurementId });
    interactor.setConsent("granted");
  }, [interactor, measurementId]);

  const denyConsent = useCallback((): void => {
    interactor.setConsent("denied");
  }, [interactor]);

  const trackEvent = useCallback(
    (name: string, params: AnalyticsEventParams = {}): void => {
      const event: AnalyticsEvent = { name, params };

      interactor.trackDomainEvent(event);
    },
    [interactor],
  );

  return { grantConsent, denyConsent, trackEvent };
}
