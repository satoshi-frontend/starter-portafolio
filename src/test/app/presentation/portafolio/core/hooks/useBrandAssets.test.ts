import { describe, expect, it, jest } from "@jest/globals";
import { renderHook } from "@testing-library/react";

jest.mock("@satoshi/rc-ui", () => ({
  useTheme: () => ({
    theme: { name: "dark", manifest: { name: "themes.dark.name" } },
  }),
}));

import {
  resolveBrandAsset,
  useBrandAssets,
} from "../../../../../../app/presentation/portafolio/core/hooks/useBrandAssets";

describe("useBrandAssets", () => {
  it("returns the dark brand assets when the active theme is dark", () => {
    const { result } = renderHook(() => useBrandAssets());

    expect(result.current.logo).toBe(
      resolveBrandAsset("DarkBackgroundLogo.png"),
    );
    expect(result.current.isotype).toBe(
      resolveBrandAsset("DarkBackgroundIsotype.png"),
    );
  });
});
