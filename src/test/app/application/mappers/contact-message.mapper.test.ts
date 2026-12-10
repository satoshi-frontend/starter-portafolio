import { describe, expect, it } from "@jest/globals";
import { ContactMessageMapper } from "@application";

describe("ContactMessageMapper", () => {
  const mapper = new ContactMessageMapper();

  it("returns a sanitized dto for a valid message", () => {
    const dto = mapper.toDto({
      name: "Ada Lovelace",
      email: "ada@example.com",
      message: "Necesito una plataforma web.",
    });

    expect(dto?.templateParams).toEqual({
      from_name: "Ada Lovelace",
      reply_to: "ada@example.com",
      message: "Necesito una plataforma web.",
    });
  });

  it("returns null when the name is empty", () => {
    const dto = mapper.toDto({
      name: "   ",
      email: "ada@example.com",
      message: "Texto del mensaje.",
    });

    expect(dto).toBeNull();
  });

  it("returns null when the email is invalid", () => {
    const dto = mapper.toDto({
      name: "Ada Lovelace",
      email: "correo-invalido",
      message: "Texto del mensaje.",
    });

    expect(dto).toBeNull();
  });

  it("returns null when the message is empty", () => {
    const dto = mapper.toDto({
      name: "Ada Lovelace",
      email: "ada@example.com",
      message: "   ",
    });

    expect(dto).toBeNull();
  });

  it("truncates fields longer than the maximum lengths", () => {
    const dto = mapper.toDto({
      name: "n".repeat(100),
      email: "ada@example.com",
      message: "m".repeat(1200),
    });

    expect(dto?.templateParams.from_name.length).toBe(80);
    expect(dto?.templateParams.message.length).toBe(1000);
  });
});
