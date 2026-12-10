import { useTheme } from "@satoshi/rc-ui";

/**
 * @description Define los recursos de marca segun el tema activo.
 * @author Steveen Cues
 * @version 1.0.0
 */
interface BrandAssets {
  readonly logo: string;
  readonly isotype: string;
}

/**
 * @description Define los recursos de marca por familia de tema.
 * @author Steveen Cues
 * @version 1.0.0
 */
const BRAND_ASSETS: Record<"light" | "dark", BrandAssets> = {
  light: {
    logo: "/LightBackgroundLogo.png",
    isotype: "/LightBackgroundIsotype.png",
  },
  dark: {
    logo: "/DarkBackgroundLogo.png",
    isotype: "/DarkBackgroundIsotype.png",
  },
};

/**
 * @description Define los temas que usan la marca para fondo oscuro.
 * @author Steveen Cues
 * @version 1.0.0
 */
const DARK_THEMES: readonly string[] = ["dark", "semi-dark", "magenta"];

/**
 * @description Devuelve el logo e isotope adecuados segun el tema activo.
 * @returns Los recursos de marca para el tema actual.
 * @author Steveen Cues
 * @version 1.0.0
 */
export function useBrandAssets(): BrandAssets {
  const { theme } = useTheme();

  return DARK_THEMES.includes(theme.name)
    ? BRAND_ASSETS.dark
    : BRAND_ASSETS.light;
}

export default useBrandAssets;
