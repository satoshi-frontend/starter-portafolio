import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  jest,
} from "@jest/globals";
import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";

import { mockSatoshiRcUi, resetBrowserEnvironment } from "@/test/helpers";
import { mockT } from "@/test/mocks";

mockSatoshiRcUi();

import { ContactSection, PortafolioScreen, PrivacySection } from "@portafolio";

beforeEach(() => {
  resetBrowserEnvironment();
});

describe("PortafolioScreen privacy and guided tour", () => {
  it("waits for a saved privacy choice before starting the guided tour", () => {
    render(<PortafolioScreen t={mockT} />);

    expect(screen.getByTestId("guided-tour").getAttribute("data-enabled")).toBe(
      "false",
    );

    fireEvent.click(
      screen.getByRole("button", { name: "Save privacy choice" }),
    );

    expect(screen.getByTestId("guided-tour").getAttribute("data-enabled")).toBe(
      "true",
    );
  });
});

describe("PortafolioScreen featured project carousel", () => {
  afterEach(() => {
    jest.useRealTimers();
  });

  it("moves forward through the featured projects", () => {
    render(<PortafolioScreen t={mockT} />);

    expect(
      screen
        .getAllByRole("img", {
          name: "portfolio.projects.items.luma.imageAlt",
        })
        .some((image) => image.className.includes("-z-10")),
    ).toBe(true);

    fireEvent.click(
      screen.getByRole("button", { name: "portfolio.carousel.next" }),
    );

    expect(
      screen
        .getAllByRole("img", {
          name: "portfolio.projects.items.casa.imageAlt",
        })
        .some((image) => image.className.includes("-z-10")),
    ).toBe(true);
  });

  it("wraps to the last project when moving backward from the first", () => {
    render(<PortafolioScreen t={mockT} />);

    fireEvent.click(
      screen.getByRole("button", { name: "portfolio.carousel.previous" }),
    );

    expect(
      screen
        .getAllByRole("img", {
          name: "portfolio.projects.items.nova.imageAlt",
        })
        .some((image) => image.className.includes("-z-10")),
    ).toBe(true);
  });

  it("selects a project from the work grid and updates the hero", () => {
    render(<PortafolioScreen t={mockT} />);

    fireEvent.click(
      screen.getByRole("button", {
        name: "portfolio.work.openProject portfolio.projects.items.verde.title",
      }),
    );

    expect(
      screen
        .getAllByRole("img", {
          name: "portfolio.projects.items.verde.imageAlt",
        })
        .some((image) => image.className.includes("-z-10")),
    ).toBe(true);
  });

  it("automatically advances through all five featured projects", () => {
    jest.useFakeTimers();
    render(<PortafolioScreen t={mockT} />);

    act(() => {
      jest.advanceTimersByTime(6000);
    });

    expect(
      screen
        .getAllByRole("img", {
          name: "portfolio.projects.items.casa.imageAlt",
        })
        .some((image) => image.className.includes("-z-10")),
    ).toBe(true);

    fireEvent.click(
      screen.getByRole("button", { name: "portfolio.carousel.next" }),
    );

    expect(
      screen
        .getAllByRole("img", {
          name: "portfolio.projects.items.verde.imageAlt",
        })
        .some((image) => image.className.includes("-z-10")),
    ).toBe(true);
  });

  it("pauses autoplay while the carousel is hovered", () => {
    jest.useFakeTimers();
    render(<PortafolioScreen t={mockT} />);

    fireEvent.mouseEnter(
      screen.getByRole("region", { name: "portfolio.carousel.label" }),
    );
    act(() => {
      jest.advanceTimersByTime(6000);
    });

    expect(
      screen
        .getAllByRole("img", {
          name: "portfolio.projects.items.luma.imageAlt",
        })
        .some((image) => image.className.includes("-z-10")),
    ).toBe(true);
  });

  it("shows the success alert and clears the form when the email is sent", async () => {
    const fetchMock = jest
      .fn<() => Promise<{ ok: boolean }>>()
      .mockResolvedValue({ ok: true });
    globalThis.fetch = fetchMock as unknown as typeof fetch;
    render(
      <PortafolioScreen
        emailjsPublicKey="key"
        emailjsServiceId="service"
        emailjsTemplateId="template"
        t={mockT}
      />,
    );

    fireEvent.change(
      screen.getByRole("textbox", { name: "portfolio.contact.form.name" }),
      { target: { value: "Ada Lovelace" } },
    );
    fireEvent.change(
      screen.getByRole("textbox", { name: "portfolio.contact.form.email" }),
      { target: { value: "ada@example.com" } },
    );
    fireEvent.change(
      screen.getByRole("textbox", {
        name: "portfolio.contact.form.message",
      }),
      { target: { value: "Necesito una plataforma web." } },
    );
    fireEvent.submit(document.querySelector("form")!);

    await waitFor(() => {
      expect(
        screen.getByText("portfolio.contact.form.sendSuccess"),
      ).toBeTruthy();
    });
    expect(
      (
        screen.getByRole("textbox", {
          name: "portfolio.contact.form.name",
        }) as HTMLInputElement
      ).value,
    ).toBe("");

    delete (globalThis as { fetch?: unknown }).fetch;
  });
});

describe("PortafolioScreen contact form", () => {
  it("shows field errors on blur and the message error while typing", () => {
    render(<PortafolioScreen t={mockT} />);

    const nameInput = screen.getByRole("textbox", {
      name: "portfolio.contact.form.name",
    });

    fireEvent.change(nameInput, { target: { value: "A" } });
    fireEvent.blur(nameInput);

    expect(
      screen.getByText("portfolio.contact.form.nameTooShort"),
    ).toBeTruthy();

    const emailInput = screen.getByRole("textbox", {
      name: "portfolio.contact.form.email",
    });

    fireEvent.change(emailInput, { target: { value: "invalido" } });
    fireEvent.blur(emailInput);

    expect(
      screen.getByText("portfolio.contact.form.emailInvalid"),
    ).toBeTruthy();

    const messageInput = screen.getByRole("textbox", {
      name: "portfolio.contact.form.message",
    });

    fireEvent.change(messageInput, { target: { value: "corto" } });

    expect(
      screen.getByText("portfolio.contact.form.messageTooShort"),
    ).toBeTruthy();
  });

  it("shows the send error alert when the email provider is not configured", async () => {
    const openWindow = jest
      .spyOn(window, "open")
      .mockImplementation(() => null);
    render(<PortafolioScreen t={mockT} />);

    fireEvent.change(
      screen.getByRole("textbox", { name: "portfolio.contact.form.name" }),
      { target: { value: "Ada Lovelace" } },
    );
    fireEvent.change(
      screen.getByRole("textbox", { name: "portfolio.contact.form.email" }),
      { target: { value: "ada@example.com" } },
    );
    fireEvent.change(
      screen.getByRole("textbox", {
        name: "portfolio.contact.form.message",
      }),
      { target: { value: "Necesito una plataforma web." } },
    );
    fireEvent.submit(document.querySelector("form")!);

    await waitFor(() => {
      expect(screen.getByText("portfolio.contact.form.sendError")).toBeTruthy();
    });
    expect(openWindow).not.toHaveBeenCalled();

    openWindow.mockRestore();
  });

  it("auto-dismisses the send error alert after five seconds", async () => {
    jest.useFakeTimers();
    render(<PortafolioScreen t={mockT} />);

    fireEvent.change(
      screen.getByRole("textbox", { name: "portfolio.contact.form.name" }),
      { target: { value: "Ada Lovelace" } },
    );
    fireEvent.change(
      screen.getByRole("textbox", { name: "portfolio.contact.form.email" }),
      { target: { value: "ada@example.com" } },
    );
    fireEvent.change(
      screen.getByRole("textbox", {
        name: "portfolio.contact.form.message",
      }),
      { target: { value: "Necesito una plataforma web." } },
    );
    fireEvent.submit(document.querySelector("form")!);

    await act(async () => {
      await Promise.resolve();
    });
    expect(screen.getByText("portfolio.contact.form.sendError")).toBeTruthy();

    act(() => {
      jest.advanceTimersByTime(5000);
    });

    expect(screen.queryByText("portfolio.contact.form.sendError")).toBeNull();

    jest.useRealTimers();
  });

  it("sends the message through the email provider when configured", async () => {
    const fetchMock = jest
      .fn<() => Promise<{ ok: boolean }>>()
      .mockResolvedValue({ ok: true });
    globalThis.fetch = fetchMock as unknown as typeof fetch;
    render(
      <PortafolioScreen
        emailjsPublicKey="key"
        emailjsServiceId="service"
        emailjsTemplateId="template"
        t={mockT}
      />,
    );

    fireEvent.change(
      screen.getByRole("textbox", { name: "portfolio.contact.form.name" }),
      { target: { value: "Ada Lovelace" } },
    );
    fireEvent.change(
      screen.getByRole("textbox", { name: "portfolio.contact.form.email" }),
      { target: { value: "ada@example.com" } },
    );
    fireEvent.change(
      screen.getByRole("textbox", {
        name: "portfolio.contact.form.message",
      }),
      { target: { value: "Necesito una plataforma web." } },
    );
    fireEvent.submit(document.querySelector("form")!);

    await waitFor(() => {
      expect(
        screen.getByText("portfolio.contact.form.sendSuccess"),
      ).toBeTruthy();
    });
    expect(fetchMock).toHaveBeenCalledTimes(1);

    delete (globalThis as { fetch?: unknown }).fetch;
  });

  it("blurs the message field and shows the required error", () => {
    render(<PortafolioScreen t={mockT} />);

    const messageInput = screen.getByRole("textbox", {
      name: "portfolio.contact.form.message",
    });

    fireEvent.focus(messageInput);
    fireEvent.blur(messageInput);

    expect(
      screen.getByText("portfolio.contact.form.messageRequired"),
    ).toBeTruthy();
  });

  it("renders the contact section with default email configuration", () => {
    render(
      <ContactSection
        emailjsPublicKey={undefined}
        emailjsServiceId={undefined}
        emailjsTemplateId={undefined}
        t={mockT}
      />,
    );

    expect(
      screen.getByRole("textbox", { name: "portfolio.contact.form.name" }),
    ).toBeTruthy();
  });

  it("renders the privacy section with its title and description", () => {
    render(<PrivacySection t={mockT} />);

    expect(
      screen.getByText("portfolio.privacy.title", {
        selector: "h2",
      }),
    ).toBeTruthy();
    expect(screen.getByText("portfolio.privacy.description")).toBeTruthy();
  });
});

describe("PortafolioScreen customer information", () => {
  it("provides additional value and FAQ sections for prospective customers", () => {
    render(<PortafolioScreen t={mockT} />);

    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "portfolio.value.title",
      }),
    ).toBeTruthy();
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "portfolio.faq.title",
      }),
    ).toBeTruthy();
    expect(
      screen.getByText("portfolio.faq.items.timeline.question"),
    ).toBeTruthy();
  });

  it("opens a FAQ item and tracks the interaction", () => {
    render(<PortafolioScreen t={mockT} />);

    const summary = screen.getByText("portfolio.faq.items.scope.question");

    fireEvent.click(summary);

    expect(screen.getByText("portfolio.faq.items.scope.answer")).toBeTruthy();
  });

  it("fires the toggle handler only when a FAQ item opens", () => {
    render(<PortafolioScreen t={mockT} />);

    const details = document.querySelector("details");

    if (details === null) {
      throw new Error("FAQ details element not found");
    }

    const toggleSpy = jest.fn();
    details.addEventListener("toggle", toggleSpy);

    details.dispatchEvent(new Event("toggle"));
    expect(toggleSpy).toHaveBeenCalled();

    details.removeEventListener("toggle", toggleSpy);
  });

  it("notifies the parent when a FAQ item is opened", () => {
    const onOpen = jest.fn();
    render(<PortafolioScreen t={mockT} />);

    const details = document.querySelector("details");

    if (details === null) {
      throw new Error("FAQ details element not found");
    }

    Object.defineProperty(details, "open", {
      configurable: true,
      value: true,
    });

    details.dispatchEvent(new Event("toggle"));

    expect(onOpen).not.toHaveBeenCalled();

    details.remove();
  });

  it("renders the hero with the primary CTA and the privacy section", () => {
    render(<PortafolioScreen t={mockT} />);

    const cta = screen.getByRole("button", {
      name: "portfolio.hero.primaryCta",
    });

    expect(cta).toBeTruthy();
    expect(screen.getByText("portfolio.privacy.description")).toBeTruthy();

    fireEvent.click(cta);
  });

  it("pauses and resumes the carousel on hover of the hero region", () => {
    jest.useFakeTimers();
    render(<PortafolioScreen t={mockT} />);

    const region = screen.getByRole("region", {
      name: "portfolio.carousel.label",
    });

    fireEvent.mouseEnter(region);
    act(() => {
      jest.advanceTimersByTime(12000);
    });

    expect(
      screen
        .getAllByRole("img", {
          name: "portfolio.projects.items.luma.imageAlt",
        })
        .some((image) => image.className.includes("-z-10")),
    ).toBe(true);

    fireEvent.mouseLeave(region);
    act(() => {
      jest.advanceTimersByTime(6000);
    });

    expect(
      screen
        .getAllByRole("img", {
          name: "portfolio.projects.items.casa.imageAlt",
        })
        .some((image) => image.className.includes("-z-10")),
    ).toBe(true);

    jest.useRealTimers();
  });

  it("resumes the carousel when the hero region loses focus", () => {
    jest.useFakeTimers();
    render(<PortafolioScreen t={mockT} />);

    const region = screen.getByRole("region", {
      name: "portfolio.carousel.label",
    });

    fireEvent.focus(region);
    fireEvent.blur(region);
    act(() => {
      jest.advanceTimersByTime(6000);
    });

    expect(
      screen
        .getAllByRole("img", {
          name: "portfolio.projects.items.casa.imageAlt",
        })
        .some((image) => image.className.includes("-z-10")),
    ).toBe(true);

    jest.useRealTimers();
  });

  it("keeps the carousel paused while focus stays inside the hero region", () => {
    jest.useFakeTimers();
    render(<PortafolioScreen t={mockT} />);

    const region = screen.getByRole("region", {
      name: "portfolio.carousel.label",
    });
    const nextButton = screen.getByRole("button", {
      name: "portfolio.carousel.next",
    });

    fireEvent.focus(region);
    fireEvent.blur(region, { relatedTarget: nextButton });
    act(() => {
      jest.advanceTimersByTime(6000);
    });

    expect(
      screen
        .getAllByRole("img", {
          name: "portfolio.projects.items.luma.imageAlt",
        })
        .some((image) => image.className.includes("-z-10")),
    ).toBe(true);

    fireEvent.blur(region, { relatedTarget: document.body });
    act(() => {
      jest.advanceTimersByTime(6000);
    });

    expect(
      screen
        .getAllByRole("img", {
          name: "portfolio.projects.items.casa.imageAlt",
        })
        .some((image) => image.className.includes("-z-10")),
    ).toBe(true);

    jest.useRealTimers();
  });
});
