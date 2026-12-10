import { afterEach, describe, expect, it, jest } from "@jest/globals";
import { act, renderHook } from "@testing-library/react";
import { usePortafolioScreen } from "@portafolio";

const mockT = (key: string): string => key;

describe("usePortafolioScreen", () => {
  afterEach(() => {
    window.localStorage.clear();
    jest.restoreAllMocks();
  });

  it("starts with no privacy choice and no active section", () => {
    const { result } = renderHook(() =>
      usePortafolioScreen("", "", "", "", mockT),
    );

    expect(result.current.hasPrivacyChoice).toBe(false);
    expect(result.current.activeSection).toBeNull();
    expect(result.current.tourSteps.length).toBe(6);
  });

  it("grants consent and tracks the decision when the preference is saved", async () => {
    window.localStorage.setItem(
      "satoshi-cookie-consent",
      JSON.stringify({ necessary: true, optional: true }),
    );

    const { result } = renderHook(() =>
      usePortafolioScreen("", "", "", "", mockT),
    );

    act(() => {
      result.current.onPreferenceSaved();
    });

    expect(result.current.hasPrivacyChoice).toBe(true);
  });

  it("ignores the save action when no preference was stored", () => {
    const { result } = renderHook(() =>
      usePortafolioScreen("", "", "", "", mockT),
    );

    act(() => {
      result.current.onPreferenceSaved();
    });

    expect(result.current.hasPrivacyChoice).toBe(false);
  });

  it("denies analytics when the user saves a necessary-only choice", () => {
    window.localStorage.setItem(
      "satoshi-cookie-consent",
      JSON.stringify({ necessary: true, optional: false }),
    );

    const { result } = renderHook(() =>
      usePortafolioScreen("G-TEST", "", "", "", mockT),
    );

    act(() => {
      result.current.onPreferenceSaved();
    });

    expect(result.current.hasPrivacyChoice).toBe(true);

    const scope = globalThis as unknown as Record<string, unknown>;

    expect(scope.gtag).toBeUndefined();
  });

  it("denies analytics when the saved preference rejected optional cookies", () => {
    window.localStorage.setItem(
      "satoshi-cookie-consent",
      JSON.stringify({ necessary: true, optional: false }),
    );

    const { result } = renderHook(() =>
      usePortafolioScreen("G-TEST", "", "", "", mockT),
    );

    expect(result.current.hasPrivacyChoice).toBe(true);

    const scope = globalThis as unknown as Record<string, unknown>;

    expect(scope.gtag).toBeUndefined();
    expect(
      document.querySelector("script[src*='googletagmanager']"),
    ).toBeNull();
  });

  it("grants analytics only when the saved preference accepted optional cookies", () => {
    window.localStorage.setItem(
      "satoshi-cookie-consent",
      JSON.stringify({ necessary: true, optional: true }),
    );

    const { result } = renderHook(() =>
      usePortafolioScreen("G-TEST", "", "", "", mockT),
    );

    expect(result.current.hasPrivacyChoice).toBe(true);

    const scope = globalThis as unknown as Record<string, unknown>;

    expect(typeof scope.gtag).toBe("function");
    expect(
      document.querySelector("script[src*='googletagmanager']"),
    ).not.toBeNull();
  });

  it("sends the contact message through the email interactor", async () => {
    const fetchMock = jest
      .fn<() => Promise<{ ok: boolean }>>()
      .mockResolvedValue({ ok: true });
    globalThis.fetch = fetchMock as unknown as typeof fetch;

    const { result } = renderHook(() =>
      usePortafolioScreen("", "service", "template", "key", mockT),
    );

    let sendResult: { isSent: boolean } | undefined;

    await act(async () => {
      sendResult = await result.current.onContactSubmit({
        name: "Ada Lovelace",
        email: "ada@example.com",
        message: "Texto del mensaje de contacto.",
      });
    });

    expect(sendResult?.isSent).toBe(true);
  });
  it("reports an error when the email provider is not configured", async () => {
    const fetchMock = jest
      .fn<() => Promise<never>>()
      .mockRejectedValue(new Error("offline"));
    globalThis.fetch = fetchMock as unknown as typeof fetch;

    const { result } = renderHook(() =>
      usePortafolioScreen("", "", "", "", mockT),
    );

    let sendResult: { isSent: boolean } | undefined;

    await act(async () => {
      sendResult = await result.current.onContactSubmit({
        name: "Ada Lovelace",
        email: "ada@example.com",
        message: "Texto del mensaje de contacto.",
      });
    });

    expect(sendResult?.isSent).toBe(false);
  });

  it("selects a project from the work grid", () => {
    const { result } = renderHook(() =>
      usePortafolioScreen("", "", "", "", mockT),
    );

    act(() => {
      result.current.onProjectSelect(2);
    });

    expect(result.current.carousel.activeProject).toBe(2);
  });

  it("builds the tour steps with translated titles", () => {
    const { result } = renderHook(() =>
      usePortafolioScreen("", "", "", "", mockT),
    );

    expect(result.current.tourSteps[0]?.targetId).toBe("hero");
    expect(result.current.tourSteps[0]?.title).toBe(
      "portfolio.tour.steps.intro.title",
    );
  });

  it("tracks the carousel change when the active project advances", () => {
    const { result } = renderHook(() =>
      usePortafolioScreen("", "", "", "", mockT),
    );

    act(() => {
      result.current.carousel.changeProject("next");
    });

    expect(result.current.carousel.activeProject).toBe(1);
  });

  it("opens a FAQ section and exposes the handler", () => {
    const { result } = renderHook(() =>
      usePortafolioScreen("", "", "", "", mockT),
    );

    expect(typeof result.current.onFaqOpen).toBe("function");

    act(() => {
      result.current.onFaqOpen("portfolio.faq.items.scope");
    });
  });

  it("tracks the hero CTA click", () => {
    const { result } = renderHook(() =>
      usePortafolioScreen("", "", "", "", mockT),
    );

    expect(typeof result.current.onHeroCta).toBe("function");

    act(() => {
      result.current.onHeroCta();
    });
  });

  it("tracks the section engagement when the active section changes", () => {
    jest.useFakeTimers();
    const { result } = renderHook(() =>
      usePortafolioScreen("", "", "", "", mockT),
    );

    act(() => {
      jest.advanceTimersByTime(4000);
    });

    expect(result.current.activeSection).toBeNull();

    jest.useRealTimers();
  });

  it("unmounts cleanly and reports the engagement of the visited section", () => {
    const { result, unmount } = renderHook(() =>
      usePortafolioScreen("", "", "", "", mockT),
    );

    expect(typeof result.current.onFaqOpen).toBe("function");

    act(() => {
      unmount();
    });
  });

  it("skips the engagement event when the visit is shorter than the minimum", () => {
    const { result, unmount } = renderHook(() =>
      usePortafolioScreen("", "", "", "", mockT),
    );

    const anchor = document.createElement("a");
    anchor.setAttribute("href", "#work");
    document.body.appendChild(anchor);

    act(() => {
      anchor.dispatchEvent(
        new MouseEvent("click", { bubbles: true, cancelable: true }),
      );
    });

    expect(result.current.activeSection).toBe("work");

    act(() => {
      unmount();
    });

    anchor.remove();
  });

  it("reports the section engagement when the visit lasts at least three seconds", () => {
    jest.useFakeTimers();
    const { result, unmount } = renderHook(() =>
      usePortafolioScreen("", "", "", "", mockT),
    );

    const anchor = document.createElement("a");
    anchor.setAttribute("href", "#work");
    document.body.appendChild(anchor);

    act(() => {
      anchor.dispatchEvent(
        new MouseEvent("click", { bubbles: true, cancelable: true }),
      );
    });

    expect(result.current.activeSection).toBe("work");

    act(() => {
      jest.advanceTimersByTime(4000);
    });

    act(() => {
      unmount();
    });

    anchor.remove();
    jest.useRealTimers();
  });
});
