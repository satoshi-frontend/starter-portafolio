import { describe, expect, it } from "@jest/globals";
import { AnalyticsEventMapper } from "@application";

describe("AnalyticsEventMapper", () => {
  const mapper = new AnalyticsEventMapper();

  it("returns a sanitized dto for a valid event", () => {
    const dto = mapper.toDto({
      name: "section_view",
      params: { section_id: "faq" },
    });

    expect(dto).toEqual({
      name: "section_view",
      params: { section_id: "faq" },
    });
  });

  it("normalizes reserved characters in the event name", () => {
    const dto = mapper.toDto({
      name: "section view!",
      params: {},
    });

    expect(dto?.name).toBe("section_view_");
  });

  it("truncates event names longer than the maximum length", () => {
    const dto = mapper.toDto({
      name: "a".repeat(60),
      params: {},
    });

    expect(dto?.name.length).toBe(40);
  });

  it("returns null when the normalized name starts with a digit", () => {
    const dto = mapper.toDto({
      name: "1_invalid_event",
      params: {},
    });

    expect(dto).toBeNull();
  });

  it("returns null when the normalized name is empty", () => {
    const dto = mapper.toDto({
      name: "!!!",
      params: {},
    });

    expect(dto).toBeNull();
  });

  it("normalizes reserved characters in parameter keys", () => {
    const dto = mapper.toDto({
      name: "valid_event",
      params: { "my key!": "value" },
    });

    expect(dto?.params["my_key_"]).toBe("value");
  });

  it("truncates parameter keys longer than the maximum length", () => {
    const longKey = "k".repeat(60);
    const dto = mapper.toDto({
      name: "valid_event",
      params: { [longKey]: "value" },
    });

    expect(Object.keys(dto?.params ?? {}).at(0)?.length).toBe(40);
  });

  it("drops parameters whose sanitized key is empty", () => {
    const dto = mapper.toDto({
      name: "valid_event",
      params: { "": "dropped", valid: "kept" },
    });

    expect(dto?.params).toEqual({ valid: "kept" });
  });

  it("keeps string, number and boolean parameter values", () => {
    const dto = mapper.toDto({
      name: "valid_event",
      params: { text: "a", count: 2, flag: true },
    });

    expect(dto?.params).toEqual({ text: "a", count: 2, flag: true });
  });
});
