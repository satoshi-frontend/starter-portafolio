import { describe, expect, it, jest } from "@jest/globals";
import { EmailInteractor } from "@application";

import type { EmailRepositoryContract } from "@application";

describe("EmailInteractor", () => {
  type TestRepository = EmailRepositoryContract & {
    initialize: jest.Mock<(config: unknown) => void>;
    send: jest.Mock<(message: unknown) => Promise<boolean>>;
  };

  const createRepository = (): TestRepository => ({
    initialize: jest.fn<(config: unknown) => void>(),
    send: jest.fn<() => Promise<boolean>>().mockResolvedValue(true),
  });

  it("initializes the repository with the email config", () => {
    const repository = createRepository();
    const interactor = new EmailInteractor(repository);

    interactor.initialize({
      serviceId: "service",
      templateId: "template",
      publicKey: "key",
    });

    expect(repository.initialize).toHaveBeenCalledWith({
      serviceId: "service",
      templateId: "template",
      publicKey: "key",
    });
  });

  it("sends a valid domain message and reports success", async () => {
    const repository = createRepository();
    const interactor = new EmailInteractor(repository);

    const result = await interactor.sendDomainMessage({
      name: "Ada Lovelace",
      email: "ada@example.com",
      message: "Necesito una plataforma web.",
    });

    expect(result.isSent).toBe(true);
    expect(repository.send).toHaveBeenCalledWith({
      serviceId: "",
      templateId: "",
      templateParams: {
        from_name: "Ada Lovelace",
        reply_to: "ada@example.com",
        message: "Necesito una plataforma web.",
      },
    });
  });

  it("discards an invalid domain message without calling the repository", async () => {
    const repository = createRepository();
    const interactor = new EmailInteractor(repository);

    const result = await interactor.sendDomainMessage({
      name: "",
      email: "ada@example.com",
      message: "Texto.",
    });

    expect(result.isSent).toBe(false);
    expect(repository.send).not.toHaveBeenCalled();
  });

  it("reports failure when the repository rejects the message", async () => {
    const repository = createRepository();
    repository.send.mockResolvedValue(false);
    const interactor = new EmailInteractor(repository);

    const result = await interactor.sendDomainMessage({
      name: "Ada Lovelace",
      email: "ada@example.com",
      message: "Texto.",
    });

    expect(result.isSent).toBe(false);
  });

  it("sends a transport message directly", async () => {
    const repository = createRepository();
    const interactor = new EmailInteractor(repository);

    const result = await interactor.sendContactMessage({
      name: "Ada Lovelace",
      email: "ada@example.com",
      message: "Texto.",
    });

    expect(result.isSent).toBe(true);
    expect(repository.send).toHaveBeenCalledTimes(1);
  });
});
