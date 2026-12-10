import { describe, expect, it, jest } from "@jest/globals";
import { act, renderHook } from "@testing-library/react";
import { useAnalytics } from "@application";

import type { AnalyticsRepositoryContract } from "@application";

describe("useAnalytics", () => {
  type TestRepository = Pick<
    AnalyticsRepositoryContract,
    "initialize" | "setConsent" | "trackEvent"
  > & {
    initialize: jest.Mock<(config: unknown) => void>;
    setConsent: jest.Mock<(consent: string) => void>;
    trackEvent: jest.Mock<(event: unknown) => void>;
  };

  const createRepository = (): TestRepository => ({
    initialize: jest.fn<(config: unknown) => void>(),
    setConsent: jest.fn<(consent: string) => void>(),
    trackEvent: jest.fn<(event: unknown) => void>(),
  });

  it("initializes and grants consent on grantConsent", () => {
    const repository = createRepository();
    const { result } = renderHook(() =>
      useAnalytics({ measurementId: "G-TEST", repository }),
    );

    act(() => {
      result.current.grantConsent();
    });

    expect(repository.initialize).toHaveBeenCalledWith({
      measurementId: "G-TEST",
    });
    expect(repository.setConsent).toHaveBeenCalledWith("granted");
  });

  it("denies consent on denyConsent", () => {
    const repository = createRepository();
    const { result } = renderHook(() =>
      useAnalytics({ measurementId: "G-TEST", repository }),
    );

    act(() => {
      result.current.denyConsent();
    });

    expect(repository.setConsent).toHaveBeenCalledWith("denied");
  });

  it("tracks a domain event through the interactor", () => {
    const repository = createRepository();
    const { result } = renderHook(() =>
      useAnalytics({ measurementId: "G-TEST", repository }),
    );

    act(() => {
      result.current.trackEvent("section_view", { section_id: "faq" });
    });

    expect(repository.trackEvent).toHaveBeenCalledWith({
      name: "section_view",
      params: { section_id: "faq" },
    });
  });

  it("tracks an event without params", () => {
    const repository = createRepository();
    const { result } = renderHook(() =>
      useAnalytics({ measurementId: "G-TEST", repository }),
    );

    act(() => {
      result.current.trackEvent("plain_event");
    });

    expect(repository.trackEvent).toHaveBeenCalledWith({
      name: "plain_event",
      params: {},
    });
  });
});
