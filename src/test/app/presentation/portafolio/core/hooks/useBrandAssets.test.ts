import { describe, expect, it, jest } from "@jest/globals";
import { renderHook } from "@testing-library/react";

jest.mock("@satoshi/rc-ui", () => ({
  useTheme: () => ({
    theme: { name: "dark", manifest: { name: "themes.dark.name" } },
  }),
}));

import { useBrandAssets } from "../../../../../../app/presentation/portafolio/core/hooks/useBrandAssets";

describe("useBrandAssets", () => {
  it("returns the dark brand assets when the active theme is dark", () => {
    const base = document.createElement("base");
    base.href = "https://satoshi-frontend.github.io/starter-portafolio/";
    document.head.append(base);

    const { result } = renderHook(() => useBrandAssets());

    expect(result.current.logo).toBe(
      "/starter-portafolio/DarkBackgroundLogo.png",
    );
    expect(result.current.isotype).toBe(
      "/starter-portafolio/DarkBackgroundIsotype.png",
    );

    base.remove();
  });
});
