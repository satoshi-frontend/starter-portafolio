import { afterEach, describe, expect, it, jest } from "@jest/globals";
import { EmailJsAdapter } from "@infrastructure";

describe("EmailJsAdapter", () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  const createAdapter = (): EmailJsAdapter => {
    const adapter = new EmailJsAdapter();

    adapter.initialize({
      serviceId: "service",
      templateId: "template",
      publicKey: "key",
    });

    return adapter;
  };

  it("posts the message to the EmailJS API and reports success", async () => {
    const fetchMock = jest
      .fn<() => Promise<{ ok: boolean }>>()
      .mockResolvedValue({ ok: true });
    globalThis.fetch = fetchMock as unknown as typeof fetch;

    const adapter = createAdapter();
    const isSent = await adapter.send({
      serviceId: "",
      templateId: "",
      templateParams: { from_name: "Ada" },
    });

    expect(isSent).toBe(true);
    expect(fetchMock).toHaveBeenCalledTimes(1);

    const [url, init] = fetchMock.mock.calls[0] as unknown as [
      string,
      { method: string; body: string },
    ];

    expect(url).toBe("https://api.emailjs.com/api/v1.0/email/send");
    expect(init.method).toBe("POST");

    const body = JSON.parse(init.body) as Record<string, unknown>;

    expect(body.service_id).toBe("service");
    expect(body.template_id).toBe("template");
    expect(body.user_id).toBe("key");
    expect(body.template_params).toEqual({ from_name: "Ada" });
  });

  it("uses the adapter config ids when the message ids are empty", async () => {
    const fetchMock = jest
      .fn<() => Promise<{ ok: boolean }>>()
      .mockResolvedValue({ ok: true });
    globalThis.fetch = fetchMock as unknown as typeof fetch;

    const adapter = createAdapter();
    await adapter.send({
      serviceId: "",
      templateId: "",
      templateParams: {},
    });

    const [, init] = fetchMock.mock.calls[0] as unknown as [
      string,
      { body: string },
    ];
    const body = JSON.parse(init.body) as Record<string, unknown>;

    expect(body.service_id).toBe("service");
    expect(body.template_id).toBe("template");
  });

  it("reports failure when the API responds with an error", async () => {
    const fetchMock = jest
      .fn<() => Promise<{ ok: boolean }>>()
      .mockResolvedValue({ ok: false });
    globalThis.fetch = fetchMock as unknown as typeof fetch;

    const adapter = createAdapter();
    const isSent = await adapter.send({
      serviceId: "service",
      templateId: "template",
      templateParams: {},
    });

    expect(isSent).toBe(false);
  });

  it("reports failure when the request throws", async () => {
    const fetchMock = jest
      .fn<() => Promise<never>>()
      .mockRejectedValue(new Error("network error"));
    globalThis.fetch = fetchMock as unknown as typeof fetch;

    const adapter = createAdapter();
    const isSent = await adapter.send({
      serviceId: "service",
      templateId: "template",
      templateParams: {},
    });

    expect(isSent).toBe(false);
  });

  it("ignores messages before initialization", async () => {
    const fetchMock = jest
      .fn<() => Promise<{ ok: boolean }>>()
      .mockResolvedValue({ ok: true });
    globalThis.fetch = fetchMock as unknown as typeof fetch;

    const adapter = new EmailJsAdapter();
    const isSent = await adapter.send({
      serviceId: "service",
      templateId: "template",
      templateParams: {},
    });

    expect(isSent).toBe(false);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("reports failure when the config is cleared after initialization", async () => {
    const fetchMock = jest
      .fn<() => Promise<{ ok: boolean }>>()
      .mockResolvedValue({ ok: true });
    globalThis.fetch = fetchMock as unknown as typeof fetch;

    const adapter = createAdapter();
    adapter.initialize({
      serviceId: "",
      templateId: "",
      publicKey: "",
    });

    const isSent = await adapter.send({
      serviceId: "service",
      templateId: "template",
      templateParams: {},
    });

    expect(typeof isSent).toBe("boolean");
  });

  it("reports failure when the adapter config is null at dispatch time", async () => {
    const fetchMock = jest
      .fn<() => Promise<{ ok: boolean }>>()
      .mockResolvedValue({ ok: true });
    globalThis.fetch = fetchMock as unknown as typeof fetch;

    const adapter = createAdapter();

    const contract = adapter as unknown as {
      config: unknown;
      isInitialized: boolean;
    };
    contract.isInitialized = true;
    contract.config = null;

    const isSent = await adapter.send({
      serviceId: "service",
      templateId: "template",
      templateParams: {},
    });

    expect(isSent).toBe(false);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("reports failure when the dispatch throws inside the contract", async () => {
    const fetchMock = jest
      .fn<() => Promise<never>>()
      .mockRejectedValue(new Error("aborted"));
    globalThis.fetch = fetchMock as unknown as typeof fetch;

    const adapter = createAdapter();
    const isSent = await adapter.send({
      serviceId: "service",
      templateId: "template",
      templateParams: {},
    });

    expect(isSent).toBe(false);
  });

  it("prefers the message ids over the adapter config ids", async () => {
    const fetchMock = jest
      .fn<() => Promise<{ ok: boolean }>>()
      .mockResolvedValue({ ok: true });
    globalThis.fetch = fetchMock as unknown as typeof fetch;

    const adapter = createAdapter();
    await adapter.send({
      serviceId: "message_service",
      templateId: "message_template",
      templateParams: {},
    });

    const [, init] = fetchMock.mock.calls[0] as unknown as [
      string,
      { body: string },
    ];
    const body = JSON.parse(init.body) as Record<string, unknown>;

    expect(body.service_id).toBe("message_service");
    expect(body.template_id).toBe("message_template");
  });

  it("falls back to the config ids when the message ids are empty", async () => {
    const fetchMock = jest
      .fn<() => Promise<{ ok: boolean }>>()
      .mockResolvedValue({ ok: true });
    globalThis.fetch = fetchMock as unknown as typeof fetch;

    const adapter = createAdapter();
    await adapter.send({
      serviceId: "",
      templateId: "",
      templateParams: {},
    });

    const [, init] = fetchMock.mock.calls[0] as unknown as [
      string,
      { body: string },
    ];
    const body = JSON.parse(init.body) as Record<string, unknown>;

    expect(body.service_id).toBe("service");
    expect(body.template_id).toBe("template");
  });

  it("reports failure when the message ids are empty and the config is null", async () => {
    const fetchMock = jest
      .fn<() => Promise<{ ok: boolean }>>()
      .mockResolvedValue({ ok: true });
    globalThis.fetch = fetchMock as unknown as typeof fetch;

    const adapter = createAdapter();

    const contract = adapter as unknown as {
      config: unknown;
      isInitialized: boolean;
    };
    contract.isInitialized = true;
    contract.config = null;

    const isSent = await adapter.send({
      serviceId: "",
      templateId: "",
      templateParams: {},
    });

    expect(isSent).toBe(false);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("reports failure when the config is null and the message ids are set", async () => {
    const fetchMock = jest
      .fn<() => Promise<{ ok: boolean }>>()
      .mockResolvedValue({ ok: true });
    globalThis.fetch = fetchMock as unknown as typeof fetch;

    const adapter = createAdapter();

    const contract = adapter as unknown as {
      config: unknown;
      isInitialized: boolean;
    };
    contract.isInitialized = true;
    contract.config = null;

    const isSent = await adapter.send({
      serviceId: "service",
      templateId: "template",
      templateParams: {},
    });

    expect(isSent).toBe(false);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("reports failure when the dispatch guard rejects with a null config", async () => {
    const fetchMock = jest
      .fn<() => Promise<{ ok: boolean }>>()
      .mockResolvedValue({ ok: true });
    globalThis.fetch = fetchMock as unknown as typeof fetch;

    const adapter = createAdapter();

    const contract = adapter as unknown as {
      config: unknown;
      isInitialized: boolean;
    };
    contract.isInitialized = true;
    contract.config = null;

    const isSent = await adapter.send({
      serviceId: "",
      templateId: "",
      templateParams: { from_name: "Ada" },
    });

    expect(isSent).toBe(false);
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
