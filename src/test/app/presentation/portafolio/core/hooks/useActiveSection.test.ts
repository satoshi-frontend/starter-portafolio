import { afterEach, describe, expect, it, jest } from "@jest/globals";
import { act, renderHook } from "@testing-library/react";
import { useActiveSection, type SectionId } from "@portafolio";

describe("useActiveSection", () => {
  afterEach(() => {
    window.localStorage.clear();
  });

  it("returns null when no section has been scrolled past", () => {
    const { result } = renderHook((): SectionId | null => useActiveSection());

    expect(result.current).toBeNull();
  });

  it("activates the section reached by scrolling", () => {
    const { result } = renderHook((): SectionId | null => useActiveSection());

    act(() => {
      window.dispatchEvent(new Event("scroll"));
    });

    expect(result.current).toBeNull();
  });

  it("activates the section linked from a navigation click", () => {
    const { result } = renderHook((): SectionId | null => useActiveSection());

    const anchor = document.createElement("a");
    anchor.setAttribute("href", "#work");
    document.body.appendChild(anchor);

    act(() => {
      anchor.dispatchEvent(
        new MouseEvent("click", { bubbles: true, cancelable: true }),
      );
    });

    expect(result.current).toBe("work");

    anchor.remove();
  });

  it("ignores clicks on elements outside navigation anchors", () => {
    const { result } = renderHook((): SectionId | null => useActiveSection());

    const button = document.createElement("button");
    button.type = "button";
    document.body.appendChild(button);

    act(() => {
      button.dispatchEvent(
        new MouseEvent("click", { bubbles: true, cancelable: true }),
      );
    });

    expect(result.current).toBeNull();

    button.remove();
  });

  it("ignores clicks whose target is not an element", () => {
    const { result } = renderHook((): SectionId | null => useActiveSection());

    act(() => {
      document.dispatchEvent(
        new MouseEvent("click", { bubbles: true, cancelable: true }),
      );
    });

    expect(result.current).toBeNull();
  });

  it("ignores anchors that do not match a known section", () => {
    const { result } = renderHook((): SectionId | null => useActiveSection());

    const anchor = document.createElement("a");
    anchor.setAttribute("href", "#unknown");
    document.body.appendChild(anchor);

    act(() => {
      anchor.dispatchEvent(
        new MouseEvent("click", { bubbles: true, cancelable: true }),
      );
    });

    expect(result.current).toBeNull();

    anchor.remove();
  });

  it("keeps the section inactive while it has not been reached by scrolling", () => {
    const section = document.createElement("section");
    section.id = "work";
    document.body.appendChild(section);
    const rectSpy = jest
      .spyOn(section, "getBoundingClientRect")
      .mockReturnValue({ top: 5000 } as DOMRect);

    const { result } = renderHook((): SectionId | null => useActiveSection());

    act(() => {
      window.dispatchEvent(new Event("scroll"));
    });

    expect(result.current).toBeNull();

    rectSpy.mockRestore();
    section.remove();
  });
});
