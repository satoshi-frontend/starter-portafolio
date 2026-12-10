import { describe, expect, it, jest } from "@jest/globals";
import { act, renderHook, waitFor } from "@testing-library/react";
import { useEmail } from "@application";

import type { EmailRepositoryContract } from "@application";

describe("useEmail", () => {
  type TestRepository = Pick<EmailRepositoryContract, "initialize" | "send"> & {
    initialize: jest.Mock<(config: unknown) => void>;
    send: jest.Mock<(message: unknown) => Promise<boolean>>;
  };

  const createRepository = (): TestRepository => ({
    initialize: jest.fn<(config: unknown) => void>(),
    send: jest.fn<() => Promise<boolean>>().mockResolvedValue(true),
  });

  it("initializes the provider and sends the contact message", async () => {
    const repository = createRepository();
    const { result } = renderHook(() =>
      useEmail({
        repository,
        serviceId: "service",
        templateId: "template",
        publicKey: "key",
      }),
    );

    let promise: Promise<{ isSent: boolean }> | undefined;

    act(() => {
      promise = result.current.sendContactMessage({
        name: "Ada Lovelace",
        email: "ada@example.com",
        message: "Texto del mensaje.",
      });
    });

    const sendResult = await waitFor(() => promise);

    expect(sendResult?.isSent).toBe(true);
    expect(repository.initialize).toHaveBeenCalledWith({
      serviceId: "service",
      templateId: "template",
      publicKey: "key",
    });
    expect(repository.send).toHaveBeenCalledWith({
      serviceId: "",
      templateId: "",
      templateParams: {
        from_name: "Ada Lovelace",
        reply_to: "ada@example.com",
        message: "Texto del mensaje.",
      },
    });
  });

  it("reports failure when the repository rejects the message", async () => {
    const repository = createRepository();
    repository.send.mockResolvedValue(false);
    const { result } = renderHook(() =>
      useEmail({
        repository,
        serviceId: "service",
        templateId: "template",
        publicKey: "key",
      }),
    );

    let promise: Promise<{ isSent: boolean }> | undefined;

    act(() => {
      promise = result.current.sendContactMessage({
        name: "Ada Lovelace",
        email: "ada@example.com",
        message: "Texto del mensaje.",
      });
    });

    const sendResult = await waitFor(() => promise);

    expect(sendResult?.isSent).toBe(false);
  });
});
