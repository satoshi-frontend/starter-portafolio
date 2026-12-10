import { describe, expect, it } from "@jest/globals";
import { AnalyticsAdapterContract, EmailAdapterContract } from "@application";

import type {
  AnalyticsConfig,
  AnalyticsEventDto,
  ContactMessageDto,
  EmailConfig,
} from "@domain";

class FakeAnalyticsAdapter extends AnalyticsAdapterContract {
  public initializeProviderCalls = 0;
  public dispatched: AnalyticsEventDto[] = [];

  protected initializeProvider(config: AnalyticsConfig): void {
    this.initializeProviderCalls += 1;
    void config;
  }

  protected applyConsent(): void {
    return;
  }

  protected dispatch(event: AnalyticsEventDto): void {
    this.dispatched.push(event);
  }
}

describe("AnalyticsAdapterContract", () => {
  const config: AnalyticsConfig = { measurementId: "G-TEST" };

  it("initializes the provider only once", () => {
    const adapter = new FakeAnalyticsAdapter();

    adapter.initialize(config);
    adapter.initialize(config);

    expect(adapter.initializeProviderCalls).toBe(1);
  });

  it("dispatches events after initialization", () => {
    const adapter = new FakeAnalyticsAdapter();
    adapter.initialize(config);
    adapter.setConsent("granted");

    adapter.sendEvent({ name: "event", params: {} });

    expect(adapter.dispatched).toEqual([{ name: "event", params: {} }]);
  });

  it("ignores events before initialization", () => {
    const adapter = new FakeAnalyticsAdapter();

    adapter.sendEvent({ name: "event", params: {} });

    expect(adapter.dispatched).toEqual([]);
  });

  it("ignores events when consent is denied", () => {
    const adapter = new FakeAnalyticsAdapter();
    adapter.initialize(config);

    adapter.sendEvent({ name: "event", params: {} });

    expect(adapter.dispatched).toEqual([]);
  });

  it("dispatches events when consent is granted", () => {
    const adapter = new FakeAnalyticsAdapter();
    adapter.initialize(config);
    adapter.setConsent("granted");

    adapter.sendEvent({ name: "event", params: {} });

    expect(adapter.dispatched).toEqual([{ name: "event", params: {} }]);
  });
});

class FakeEmailAdapter extends EmailAdapterContract {
  public initializeProviderCalls = 0;
  public dispatched: ContactMessageDto[] = [];

  protected initializeProvider(config: EmailConfig): void {
    this.initializeProviderCalls += 1;
    void config;
  }

  protected async dispatch(message: ContactMessageDto): Promise<boolean> {
    this.dispatched.push(message);

    return true;
  }
}

describe("EmailAdapterContract", () => {
  const config: EmailConfig = {
    serviceId: "service",
    templateId: "template",
    publicKey: "key",
  };

  it("initializes the provider only once", () => {
    const adapter = new FakeEmailAdapter();

    adapter.initialize(config);
    adapter.initialize(config);

    expect(adapter.initializeProviderCalls).toBe(1);
  });

  it("sends messages after initialization", async () => {
    const adapter = new FakeEmailAdapter();
    adapter.initialize(config);

    const isSent = await adapter.send({
      serviceId: "service",
      templateId: "template",
      templateParams: {},
    });

    expect(isSent).toBe(true);
    expect(adapter.dispatched.length).toBe(1);
  });

  it("ignores messages before initialization", async () => {
    const adapter = new FakeEmailAdapter();

    const isSent = await adapter.send({
      serviceId: "service",
      templateId: "template",
      templateParams: {},
    });

    expect(isSent).toBe(false);
    expect(adapter.dispatched).toEqual([]);
  });
});
