import { describe, expect, it, jest } from "@jest/globals";
import { EmailRepository } from "@application";

import type { EmailAdapterContract } from "@application";

describe("EmailRepository", () => {
  const createAdapter = (): EmailAdapterContract =>
    ({
      initialize: jest.fn<(config: unknown) => void>(),
      send: jest.fn<() => Promise<boolean>>().mockResolvedValue(true),
    }) as unknown as EmailAdapterContract;

  it("delegates initialization to the adapter", () => {
    const adapter = createAdapter();
    const repository = new EmailRepository(adapter);

    repository.initialize({
      serviceId: "service",
      templateId: "template",
      publicKey: "key",
    });

    expect(adapter.initialize).toHaveBeenCalledWith({
      serviceId: "service",
      templateId: "template",
      publicKey: "key",
    });
  });

  it("delegates the message to the adapter", async () => {
    const adapter = createAdapter();
    const repository = new EmailRepository(adapter);

    const isSent = await repository.send({
      serviceId: "service",
      templateId: "template",
      templateParams: { from_name: "Ada" },
    });

    expect(isSent).toBe(true);
    expect(adapter.send).toHaveBeenCalledWith({
      serviceId: "service",
      templateId: "template",
      templateParams: { from_name: "Ada" },
    });
  });
});
