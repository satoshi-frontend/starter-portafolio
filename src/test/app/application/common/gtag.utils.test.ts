import { afterEach, describe, expect, it } from "@jest/globals";
import {
  createDataLayer,
  isGtagDataLayer,
  isGtagFunction,
  readGlobalScope,
  resolveDataLayer,
  resolveGtag,
} from "@application";

describe("gtag utils", () => {
  afterEach(() => {
    const scope = readGlobalScope();

    delete scope.dataLayer;
    delete scope.gtag;
  });

  it("detects a valid dataLayer array", () => {
    expect(isGtagDataLayer([])).toBe(true);
    expect(isGtagDataLayer("no")).toBe(false);
    expect(isGtagDataLayer(null)).toBe(false);
  });

  it("detects a callable gtag function", () => {
    expect(isGtagFunction(() => undefined)).toBe(true);
    expect(isGtagFunction("no")).toBe(false);
  });

  it("reads the global scope", () => {
    const scope = readGlobalScope();

    expect(scope).toBe(globalThis);
  });

  it("creates an empty dataLayer array", () => {
    const dataLayer = createDataLayer();

    expect(Array.isArray(dataLayer)).toBe(true);
    expect(dataLayer.length).toBe(0);
  });

  it("resolves the same dataLayer instance on repeated calls", () => {
    const first = resolveDataLayer();
    const second = resolveDataLayer();

    expect(second).toBe(first);
  });

  it("reuses an existing global dataLayer array", () => {
    const existing: unknown[] = [];
    (readGlobalScope() as Record<string, unknown>).dataLayer = existing;

    expect(resolveDataLayer()).toBe(existing);
  });

  it("replaces an invalid global dataLayer value", () => {
    (readGlobalScope() as Record<string, unknown>).dataLayer = "invalid";

    const dataLayer = resolveDataLayer();

    expect(Array.isArray(dataLayer)).toBe(true);
  });

  it("resolves the gtag function when it exists", () => {
    const gtag = (): void => {
      return;
    };
    (readGlobalScope() as Record<string, unknown>).gtag = gtag;

    expect(resolveGtag()).toBe(gtag);
  });

  it("returns undefined when gtag does not exist", () => {
    expect(resolveGtag()).toBeUndefined();
  });
});
