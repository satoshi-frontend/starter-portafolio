import { afterEach, describe, expect, it } from "@jest/globals";
import { GoogleAnalyticsAdapter } from "@infrastructure";

describe("GoogleAnalyticsAdapter", () => {
  afterEach(() => {
    const scope = globalThis as unknown as Record<string, unknown>;

    delete scope.dataLayer;
    delete scope.gtag;
    document.head.innerHTML = "";
  });

  it("creates the dataLayer, the gtag function and the script on initialize", () => {
    const adapter = new GoogleAnalyticsAdapter();

    adapter.initialize({ measurementId: "G-TEST" });

    const scope = globalThis as unknown as Record<string, unknown>;
    const dataLayer = scope.dataLayer as unknown[];

    expect(Array.isArray(dataLayer)).toBe(true);
    expect(typeof scope.gtag).toBe("function");
    expect(
      document.querySelector("script[src*='gtag/js?id=G-TEST']"),
    ).not.toBeNull();
    expect(dataLayer.length).toBeGreaterThan(0);
  });

  it("does not duplicate the gtag function on repeated initialization", () => {
    const adapter = new GoogleAnalyticsAdapter();
    const scope = globalThis as unknown as Record<string, unknown>;

    adapter.initialize({ measurementId: "G-TEST" });
    const firstGtag = scope.gtag;
    adapter.initialize({ measurementId: "G-TEST" });

    expect(scope.gtag).toBe(firstGtag);
  });

  it("pushes the consent update to the dataLayer", () => {
    const adapter = new GoogleAnalyticsAdapter();

    adapter.initialize({ measurementId: "G-TEST" });
    adapter.setConsent("granted");

    const scope = globalThis as unknown as Record<string, unknown>;
    const dataLayer = scope.dataLayer as unknown[];
    const consentEntry = dataLayer.find((entry) => {
      if (entry === null || typeof entry !== "object") {
        return false;
      }

      const args = Array.prototype.slice.call(entry) as unknown[];

      return args[0] === "consent" && args[1] === "update";
    });

    expect(consentEntry).toBeDefined();
  });

  it("ignores the consent update when gtag is missing", () => {
    const adapter = new GoogleAnalyticsAdapter();

    adapter.setConsent("granted");

    const scope = globalThis as unknown as Record<string, unknown>;

    expect(scope.dataLayer).toBeUndefined();
  });

  it("ignores events when gtag is missing", () => {
    const adapter = new GoogleAnalyticsAdapter();

    adapter.sendEvent({ name: "orphan_event", params: {} });

    const scope = globalThis as unknown as Record<string, unknown>;

    expect(scope.dataLayer).toBeUndefined();
  });

  it("ignores events when gtag disappears after initialization", () => {
    const adapter = new GoogleAnalyticsAdapter();

    adapter.initialize({ measurementId: "G-TEST" });
    adapter.setConsent("granted");

    const scope = globalThis as unknown as Record<string, unknown>;
    delete scope.gtag;

    adapter.sendEvent({ name: "orphan_event", params: {} });

    const dataLayer = scope.dataLayer as unknown[];
    const eventCount = dataLayer.filter((entry) => {
      if (entry === null || typeof entry !== "object") {
        return false;
      }

      const args = Array.prototype.slice.call(entry) as unknown[];

      return args[0] === "event" && args[1] === "orphan_event";
    }).length;

    expect(eventCount).toBe(0);
  });

  it("ignores an invalid measurement id instead of loading a foreign script", () => {
    const adapter = new GoogleAnalyticsAdapter();

    adapter.initialize({ measurementId: "//evil.example.com/x.js" });

    const scope = globalThis as unknown as Record<string, unknown>;

    expect(scope.gtag).toBeUndefined();
    expect(
      document.querySelector("script[src*='evil.example.com']"),
    ).toBeNull();
  });

  it("reuses an existing gtag function instead of creating a new one", () => {
    const existingGtag = jest.fn();
    const scope = globalThis as unknown as Record<string, unknown>;
    scope.gtag = existingGtag;

    const adapter = new GoogleAnalyticsAdapter();
    adapter.initialize({ measurementId: "G-TEST" });

    expect(scope.gtag).toBe(existingGtag);
    expect(existingGtag).toHaveBeenCalledWith("config", "G-TEST");
  });

  it("dispatches events only with granted consent", () => {
    const adapter = new GoogleAnalyticsAdapter();

    adapter.initialize({ measurementId: "G-TEST" });
    adapter.sendEvent({ name: "denied_event", params: {} });

    const scope = globalThis as unknown as Record<string, unknown>;
    let dataLayer = scope.dataLayer as unknown[];
    const deniedCount = dataLayer.filter((entry) => {
      if (entry === null || typeof entry !== "object") {
        return false;
      }

      const args = Array.prototype.slice.call(entry) as unknown[];

      return args[0] === "event" && args[1] === "denied_event";
    }).length;

    expect(deniedCount).toBe(0);

    adapter.setConsent("granted");
    adapter.sendEvent({ name: "granted_event", params: { a: 1 } });

    dataLayer = scope.dataLayer as unknown[];
    const grantedEntry = dataLayer.find((entry) => {
      if (entry === null || typeof entry !== "object") {
        return false;
      }

      const args = Array.prototype.slice.call(entry) as unknown[];

      return args[0] === "event" && args[1] === "granted_event";
    });

    expect(grantedEntry).toBeDefined();
  });
});
