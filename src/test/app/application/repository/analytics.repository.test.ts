import { describe, expect, it, jest } from "@jest/globals";
import { AnalyticsRepository } from "@application";

import type { AnalyticsAdapterContract } from "@application";

describe("AnalyticsRepository", () => {
  const createAdapter = (): AnalyticsAdapterContract =>
    ({
      initialize: jest.fn<(config: unknown) => void>(),
      setConsent: jest.fn<(consent: string) => void>(),
      sendEvent: jest.fn<(event: unknown) => void>(),
    }) as unknown as AnalyticsAdapterContract;

  it("delegates initialization to the adapter", () => {
    const adapter = createAdapter();
    const repository = new AnalyticsRepository(adapter);

    repository.initialize({ measurementId: "G-TEST" });

    expect(adapter.initialize).toHaveBeenCalledWith({
      measurementId: "G-TEST",
    });
  });

  it("delegates the consent update to the adapter", () => {
    const adapter = createAdapter();
    const repository = new AnalyticsRepository(adapter);

    repository.setConsent("denied");

    expect(adapter.setConsent).toHaveBeenCalledWith("denied");
  });

  it("delegates the event to the adapter", () => {
    const adapter = createAdapter();
    const repository = new AnalyticsRepository(adapter);

    repository.trackEvent({ name: "event", params: {} });

    expect(adapter.sendEvent).toHaveBeenCalledWith({
      name: "event",
      params: {},
    });
  });
});
