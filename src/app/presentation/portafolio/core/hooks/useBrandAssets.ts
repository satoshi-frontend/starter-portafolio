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
 * @description Resuelve una ruta publica usando el base path de Vite.
 * @param assetName Nombre del archivo publico.
 * @param baseUrl Base URL activa del documento.
 * @returns Ruta compatible con el base path desplegado.
 * @author Steveen Cues
 * @version 1.0.0
 */
export function resolveBrandAsset(
  assetName: string,
  baseUrl: string = document.baseURI,
): string {
  return new URL(assetName, baseUrl).pathname;
}

/**
 * @description Define los recursos de marca por familia de tema.
 * @author Steveen Cues
 * @version 1.0.0
 */
const BRAND_ASSET_NAMES: Record<"light" | "dark", BrandAssets> = {
  light: {
    logo: "LightBackgroundLogo.png",
    isotype: "LightBackgroundIsotype.png",
  },
  dark: {
    logo: "DarkBackgroundLogo.png",
    isotype: "DarkBackgroundIsotype.png",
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
  const assetNames = DARK_THEMES.includes(theme.name)
    ? BRAND_ASSET_NAMES.dark
    : BRAND_ASSET_NAMES.light;

  return {
    logo: resolveBrandAsset(assetNames.logo),
    isotype: resolveBrandAsset(assetNames.isotype),
  };
}

export default useBrandAssets;
