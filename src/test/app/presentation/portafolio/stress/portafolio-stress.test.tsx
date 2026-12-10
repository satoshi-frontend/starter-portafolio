import { afterEach, describe, expect, it } from "@jest/globals";
import { act, fireEvent, render, screen } from "@testing-library/react";

import { mockSatoshiRcUi, resetBrowserEnvironment } from "@/test/helpers";
import { mockT } from "@/test/mocks";

mockSatoshiRcUi();

import { PortafolioScreen } from "@portafolio";

/**
 * @description Mide el tiempo de ejecucion de una accion repetida.
 * @param iterations Numero de repeticiones.
 * @param action Accion a ejecutar en cada repeticion.
 * @returns Duracion total en milisegundos.
 */
function measure(iterations: number, action: (index: number) => void): number {
  const startedAt = performance.now();

  for (let index = 0; index < iterations; index += 1) {
    action(index);
  }

  return performance.now() - startedAt;
}

afterEach(() => {
  resetBrowserEnvironment();
});

describe("PortafolioScreen stress", () => {
  it("mounts and unmounts 50 times without breaking the scroll handler", () => {
    for (let cycle = 0; cycle < 50; cycle += 1) {
      const { unmount } = render(<PortafolioScreen t={mockT} />);
      unmount();
    }

    expect(() => {
      window.dispatchEvent(new Event("scroll"));
    }).not.toThrow();
  });

  it("survives 500 rapid carousel interactions without degradation", () => {
    render(<PortafolioScreen t={mockT} />);

    const nextButton = screen.getByRole("button", {
      name: "portfolio.carousel.next",
    });
    const previousButton = screen.getByRole("button", {
      name: "portfolio.carousel.previous",
    });

    const elapsed = measure(500, (index) => {
      fireEvent.click(index % 2 === 0 ? nextButton : previousButton);
    });

    expect(elapsed).toBeLessThan(10000);
    expect(document.body).toBeTruthy();
  });

  it("survives 300 rapid form updates without degradation", () => {
    render(<PortafolioScreen t={mockT} />);

    const nameInput = screen.getByRole("textbox", {
      name: "portfolio.contact.form.name",
    });
    const emailInput = screen.getByRole("textbox", {
      name: "portfolio.contact.form.email",
    });
    const messageInput = screen.getByRole("textbox", {
      name: "portfolio.contact.form.message",
    });

    const elapsed = measure(100, (index) => {
      fireEvent.change(nameInput, {
        target: { value: `Usuario ${index}` },
      });
      fireEvent.change(emailInput, {
        target: { value: `user${index}@example.com` },
      });
      fireEvent.change(messageInput, {
        target: { value: `Mensaje de prueba numero ${index}.` },
      });
    });

    expect(elapsed).toBeLessThan(10000);
  });

  it("rejects oversized payloads without crashing", () => {
    render(<PortafolioScreen t={mockT} />);

    const messageInput = screen.getByRole("textbox", {
      name: "portfolio.contact.form.message",
    });

    act(() => {
      fireEvent.change(messageInput, {
        target: { value: "A".repeat(100000) },
      });
    });

    expect(
      (messageInput as HTMLTextAreaElement).value.length,
    ).toBeLessThanOrEqual(1000);
  });

  it("handles corrupted and malicious storage payloads without crashing", () => {
    window.localStorage.setItem(
      "satoshi-cookie-consent",
      '{"necessary":true,"optional":',
    );
    window.localStorage.setItem(
      "satoshi-cookie-consent",
      '{"__proto__":{"polluted":true},"necessary":true,"optional":true}',
    );

    expect(() => {
      render(<PortafolioScreen t={mockT} />);
    }).not.toThrow();

    expect((globalThis as Record<string, unknown>).polluted).toBeUndefined();
  });
});
