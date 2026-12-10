import { afterEach, describe, expect, it, jest } from "@jest/globals";
import { act, renderHook, waitFor } from "@testing-library/react";
import type { FormEvent } from "react";
import { useContactForm } from "@portafolio";

const mockT = (key: string): string => key;

afterEach(() => {
  jest.restoreAllMocks();
});

describe("useContactForm", () => {
  it("starts with empty values and idle status", () => {
    const { result } = renderHook(() => useContactForm(mockT, "", "", ""));

    expect(result.current.values).toEqual({
      name: "",
      email: "",
      message: "",
    });
    expect(result.current.sendStatus).toBe("idle");
  });

  it("updates a single field and resets the send status", () => {
    const { result } = renderHook(() => useContactForm(mockT, "", "", ""));

    act(() => {
      result.current.updateField("name", "Ada Lovelace");
    });

    expect(result.current.values.name).toBe("Ada Lovelace");
    expect(result.current.values.email).toBe("");
    expect(result.current.sendStatus).toBe("idle");
  });

  it("reports an error status when the email provider is not configured", async () => {
    const { result } = renderHook(() => useContactForm(mockT, "", "", ""));

    act(() => {
      result.current.updateField("name", "Ada Lovelace");
      result.current.updateField("email", "ada@example.com");
      result.current.updateField("message", "Necesito una plataforma web.");
    });

    const form = document.createElement("form");
    const submitEvent = new Event("submit", {
      bubbles: true,
      cancelable: true,
    });
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      act(() => {
        result.current.submit(event as unknown as FormEvent<HTMLFormElement>);
      });
    });
    form.dispatchEvent(submitEvent);

    await waitFor(() => {
      expect(result.current.sendStatus).toBe("error");
    });

    form.remove();
  });

  it("strips control characters and caps the input length while typing", () => {
    const { result } = renderHook(() =>
      useContactForm(mockT, "service", "template", "key"),
    );

    act(() => {
      result.current.updateField("name", "Ada\u0000\u001F Lovelace");
    });

    expect(result.current.values.name).toBe("Ada Lovelace");

    act(() => {
      result.current.updateField("message", "x".repeat(1500));
    });

    expect(result.current.values.message.length).toBe(1000);
  });

  it("strips C1 control characters while keeping printable accents", () => {
    const { result } = renderHook(() =>
      useContactForm(mockT, "service", "template", "key"),
    );

    act(() => {
      result.current.updateField("name", "Jos\u0085\u009F\u00e9");
    });

    expect(result.current.values.name).toBe("Jos\u00e9");
  });

  it("ignores a second submit while the first send is in flight", async () => {
    let releaseSend: (value: { isSent: boolean }) => void = () => {
      return;
    };
    const onSubmitTracked = jest
      .fn<() => Promise<{ isSent: boolean }>>()
      .mockImplementation(
        () =>
          new Promise((resolve) => {
            releaseSend = resolve;
          }),
      );
    const { result } = renderHook(() =>
      useContactForm(
        mockT,
        "service",
        "template",
        "key",
        onSubmitTracked as never,
      ),
    );

    act(() => {
      result.current.updateField("name", "Ada Lovelace");
      result.current.updateField("email", "ada@example.com");
      result.current.updateField("message", "Necesito una plataforma web.");
    });

    const form = document.createElement("form");
    const dispatchSubmit = (): void => {
      form.dispatchEvent(
        new Event("submit", { bubbles: true, cancelable: true }),
      );
    };
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      act(() => {
        result.current.submit(event as unknown as FormEvent<HTMLFormElement>);
      });
    });

    dispatchSubmit();

    await waitFor(() => {
      expect(result.current.sendStatus).toBe("sending");
    });

    dispatchSubmit();
    dispatchSubmit();

    expect(onSubmitTracked).toHaveBeenCalledTimes(1);

    await act(async () => {
      releaseSend({ isSent: true });
    });

    expect(result.current.sendStatus).toBe("success");

    form.remove();
  });

  it("reports a success status and clears the form when the provider accepts", async () => {
    const onSubmitTracked = jest
      .fn<() => Promise<{ isSent: boolean }>>()
      .mockResolvedValue({ isSent: true });
    const { result } = renderHook(() =>
      useContactForm(
        mockT,
        "service",
        "template",
        "public-key",
        onSubmitTracked as never,
      ),
    );

    act(() => {
      result.current.updateField("name", "Ada Lovelace");
      result.current.updateField("email", "ada@example.com");
      result.current.updateField("message", "Necesito una plataforma web.");
    });

    const form = document.createElement("form");
    const submitEvent = new Event("submit", {
      bubbles: true,
      cancelable: true,
    });
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      act(() => {
        result.current.submit(event as unknown as FormEvent<HTMLFormElement>);
      });
    });
    form.dispatchEvent(submitEvent);

    await waitFor(() => {
      expect(result.current.sendStatus).toBe("success");
    });
    expect(result.current.values).toEqual({
      name: "",
      email: "",
      message: "",
    });

    form.remove();
  });

  it("reports an error status when the provider rejects the message", async () => {
    const onSubmitTracked = jest
      .fn<() => Promise<{ isSent: boolean }>>()
      .mockResolvedValue({ isSent: false });
    const { result } = renderHook(() =>
      useContactForm(
        mockT,
        "service",
        "template",
        "public-key",
        onSubmitTracked as never,
      ),
    );

    act(() => {
      result.current.updateField("name", "Ada Lovelace");
      result.current.updateField("email", "ada@example.com");
      result.current.updateField("message", "Necesito una plataforma web.");
    });

    const form = document.createElement("form");
    const submitEvent = new Event("submit", {
      bubbles: true,
      cancelable: true,
    });
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      act(() => {
        result.current.submit(event as unknown as FormEvent<HTMLFormElement>);
      });
    });
    form.dispatchEvent(submitEvent);

    await waitFor(() => {
      expect(result.current.sendStatus).toBe("error");
    });
    expect(result.current.values.name).toBe("Ada Lovelace");

    form.remove();
  });

  it("keeps the invalid submit blocked when validation fails", () => {
    const onSubmitTracked = jest
      .fn<() => Promise<{ isSent: boolean }>>()
      .mockResolvedValue({ isSent: true });
    const { result } = renderHook(() =>
      useContactForm(
        mockT,
        "service",
        "template",
        "public-key",
        onSubmitTracked as never,
      ),
    );

    act(() => {
      result.current.updateField("name", "Ada Lovelace");
      result.current.updateField("email", "ada@example.com");
      result.current.updateField("message", "corto");
    });

    const form = document.createElement("form");
    const submitEvent = new Event("submit", {
      bubbles: true,
      cancelable: true,
    });
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      act(() => {
        result.current.submit(event as unknown as FormEvent<HTMLFormElement>);
      });
    });
    form.dispatchEvent(submitEvent);

    expect(onSubmitTracked).not.toHaveBeenCalled();
    expect(result.current.sendStatus).toBe("idle");

    form.remove();
  });

  it("does not change the status when submit is not triggered", () => {
    const { result } = renderHook(() => useContactForm(mockT, "", "", ""));

    expect(result.current.sendStatus).toBe("idle");
  });

  it("auto-dismisses the success alert after the configured seconds", async () => {
    jest.useFakeTimers();
    const onSubmitTracked = jest
      .fn<() => Promise<{ isSent: boolean }>>()
      .mockResolvedValue({ isSent: true });
    const { result } = renderHook(() =>
      useContactForm(
        mockT,
        "service",
        "template",
        "public-key",
        onSubmitTracked as never,
      ),
    );

    act(() => {
      result.current.updateField("name", "Ada Lovelace");
      result.current.updateField("email", "ada@example.com");
      result.current.updateField("message", "Necesito una plataforma web.");
    });

    const form = document.createElement("form");
    const submitEvent = new Event("submit", {
      bubbles: true,
      cancelable: true,
    });
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      act(() => {
        result.current.submit(event as unknown as FormEvent<HTMLFormElement>);
      });
    });
    form.dispatchEvent(submitEvent);

    await act(async () => {
      await Promise.resolve();
    });
    expect(result.current.sendStatus).toBe("success");

    act(() => {
      jest.advanceTimersByTime(5000);
    });

    expect(result.current.sendStatus).toBe("idle");

    jest.useRealTimers();
    form.remove();
  });

  it("auto-dismisses the error alert after the configured seconds", async () => {
    jest.useFakeTimers();
    const { result } = renderHook(() => useContactForm(mockT, "", "", ""));

    act(() => {
      result.current.updateField("name", "Ada Lovelace");
      result.current.updateField("email", "ada@example.com");
      result.current.updateField("message", "Necesito una plataforma web.");
    });

    const form = document.createElement("form");
    const submitEvent = new Event("submit", {
      bubbles: true,
      cancelable: true,
    });
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      act(() => {
        result.current.submit(event as unknown as FormEvent<HTMLFormElement>);
      });
    });
    form.dispatchEvent(submitEvent);

    await act(async () => {
      await Promise.resolve();
    });
    expect(result.current.sendStatus).toBe("error");

    act(() => {
      jest.advanceTimersByTime(5000);
    });

    expect(result.current.sendStatus).toBe("idle");

    jest.useRealTimers();
    form.remove();
  });

  it("validates every field rule on blur and update", () => {
    const { result } = renderHook(() => useContactForm(mockT, "", "", ""));

    act(() => {
      result.current.updateField("name", "");
      result.current.updateField("name", "A");
      result.current.updateField("email", "");
      result.current.updateField("email", "invalido");
      result.current.updateField("message", "");
      result.current.updateField("message", "corto");
    });

    expect(result.current.errors.name).toBe(
      "portfolio.contact.form.nameTooShort",
    );
    expect(result.current.errors.email).toBe(
      "portfolio.contact.form.emailInvalid",
    );
    expect(result.current.errors.message).toBe(
      "portfolio.contact.form.messageTooShort",
    );
  });

  it("reports the required errors for every empty field", () => {
    const { result } = renderHook(() => useContactForm(mockT, "", "", ""));

    act(() => {
      result.current.blurField("name");
      result.current.blurField("email");
      result.current.blurField("message");
    });

    expect(result.current.errors.name).toBe(
      "portfolio.contact.form.nameRequired",
    );
    expect(result.current.errors.email).toBe(
      "portfolio.contact.form.emailRequired",
    );
    expect(result.current.errors.message).toBe(
      "portfolio.contact.form.messageRequired",
    );
  });

  it("reports the minimum length errors for short fields", () => {
    const { result } = renderHook(() => useContactForm(mockT, "", "", ""));

    act(() => {
      result.current.updateField("name", "A");
      result.current.updateField("email", "ada@example.com");
      result.current.updateField("message", "corto");
    });

    expect(result.current.errors.name).toBe(
      "portfolio.contact.form.nameTooShort",
    );
    expect(result.current.errors.message).toBe(
      "portfolio.contact.form.messageTooShort",
    );
  });

  it("reports the invalid email error for a malformed address", () => {
    const { result } = renderHook(() => useContactForm(mockT, "", "", ""));

    act(() => {
      result.current.updateField("email", "correo-invalido");
    });

    expect(result.current.errors.email).toBe(
      "portfolio.contact.form.emailInvalid",
    );
  });

  it("blocks a repeated submit while the message is sending", async () => {
    const onSubmitTracked = jest
      .fn<() => Promise<{ isSent: boolean }>>()
      .mockImplementation(
        () =>
          new Promise((resolve) => {
            setTimeout(() => resolve({ isSent: true }), 100);
          }),
      );
    const { result } = renderHook(() =>
      useContactForm(
        mockT,
        "service",
        "template",
        "public-key",
        onSubmitTracked as never,
      ),
    );

    act(() => {
      result.current.updateField("name", "Ada Lovelace");
      result.current.updateField("email", "ada@example.com");
      result.current.updateField("message", "Necesito una plataforma web.");
    });

    const form = document.createElement("form");
    const submitEvent = new Event("submit", {
      bubbles: true,
      cancelable: true,
    });
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      act(() => {
        result.current.submit(event as unknown as FormEvent<HTMLFormElement>);
      });
    });

    form.dispatchEvent(submitEvent);
    form.dispatchEvent(submitEvent);

    await waitFor(() => {
      expect(result.current.sendStatus).toBe("success");
    });
    expect(onSubmitTracked).toHaveBeenCalledTimes(1);

    jest.useRealTimers();
    form.remove();
  });

  it("blocks a repeated submit when the provider is not configured", () => {
    const { result } = renderHook(() => useContactForm(mockT, "", "", ""));

    act(() => {
      result.current.updateField("name", "Ada Lovelace");
      result.current.updateField("email", "ada@example.com");
      result.current.updateField("message", "Necesito una plataforma web.");
    });

    const form = document.createElement("form");
    const submitEvent = new Event("submit", {
      bubbles: true,
      cancelable: true,
    });
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      act(() => {
        result.current.submit(event as unknown as FormEvent<HTMLFormElement>);
      });
    });

    form.dispatchEvent(submitEvent);
    form.dispatchEvent(submitEvent);

    expect(result.current.sendStatus).toBe("error");
    form.remove();
  });

  it("reports an error when the provider throws during the send", async () => {
    const onSubmitTracked = jest
      .fn<() => Promise<{ isSent: boolean }>>()
      .mockRejectedValue(new Error("network failure"));
    const { result } = renderHook(() =>
      useContactForm(
        mockT,
        "service",
        "template",
        "public-key",
        onSubmitTracked as never,
      ),
    );

    act(() => {
      result.current.updateField("name", "Ada Lovelace");
      result.current.updateField("email", "ada@example.com");
      result.current.updateField("message", "Necesito una plataforma web.");
    });

    const form = document.createElement("form");
    const submitEvent = new Event("submit", {
      bubbles: true,
      cancelable: true,
    });
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      act(() => {
        result.current.submit(event as unknown as FormEvent<HTMLFormElement>);
      });
    });
    form.dispatchEvent(submitEvent);

    await waitFor(() => {
      expect(result.current.sendStatus).toBe("error");
    });

    form.remove();
  });
});
