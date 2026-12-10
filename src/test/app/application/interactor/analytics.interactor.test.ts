import { describe, expect, it, jest } from "@jest/globals";
import { AnalyticsInteractor } from "@application";

import type { AnalyticsRepositoryContract } from "@application";

describe("AnalyticsInteractor", () => {
  type TestRepository = AnalyticsRepositoryContract & {
    initialize: jest.Mock<(config: unknown) => void>;
    setConsent: jest.Mock<(consent: string) => void>;
    trackEvent: jest.Mock<(event: unknown) => void>;
  };

  const createRepository = (): TestRepository => ({
    initialize: jest.fn<(config: unknown) => void>(),
    setConsent: jest.fn<(consent: string) => void>(),
    trackEvent: jest.fn<(event: unknown) => void>(),
  });

  it("initializes the repository with the measurement id", () => {
    const repository = createRepository();
    const interactor = new AnalyticsInteractor(repository);

    interactor.initialize({ measurementId: "G-TEST" });

    expect(repository.initialize).toHaveBeenCalledWith({
      measurementId: "G-TEST",
    });
  });

  it("delegates the consent update to the repository", () => {
    const repository = createRepository();
    const interactor = new AnalyticsInteractor(repository);

    interactor.setConsent("granted");

    expect(repository.setConsent).toHaveBeenCalledWith("granted");
  });

  it("tracks a valid domain event through the mapper", () => {
    const repository = createRepository();
    const interactor = new AnalyticsInteractor(repository);

    interactor.trackDomainEvent({
      name: "section_view",
      params: { section_id: "faq" },
    });

    expect(repository.trackEvent).toHaveBeenCalledWith({
      name: "section_view",
      params: { section_id: "faq" },
    });
  });

  it("discards a domain event whose name is invalid", () => {
    const repository = createRepository();
    const interactor = new AnalyticsInteractor(repository);

    interactor.trackDomainEvent({
      name: "1_invalid",
      params: {},
    });

    expect(repository.trackEvent).not.toHaveBeenCalled();
  });

  it("tracks a transport event directly", () => {
    const repository = createRepository();
    const interactor = new AnalyticsInteractor(repository);

    interactor.trackEvent({
      name: "raw_event",
      params: { key: "value" },
    });

    expect(repository.trackEvent).toHaveBeenCalledWith({
      name: "raw_event",
      params: { key: "value" },
    });
  });
});
