import {
  EVENT_NAME_MAX_LENGTH,
  EVENT_NAME_PATTERN,
  PARAM_KEY_MAX_LENGTH,
  RESERVED_KEY_PATTERN,
  type AnalyticsEvent,
  type AnalyticsEventDto,
  type AnalyticsEventParams,
} from "@domain";

/**
 * @description Mapper de eventos de analitica que sanea el evento de dominio hacia el DTO de transporte.
 * @author Steveen Cues
 * @version 1.0.0
 */
export class AnalyticsEventMapper {
  /**
   * @description Convierte un evento de dominio en un DTO de transporte.
   * @param event Evento de dominio con nombre y parametros.
   * @returns DTO saneado o null cuando el evento no es publicable.
   */
  toDto(event: AnalyticsEvent): AnalyticsEventDto | null {
    const name = this.sanitizeName(event.name);

    if (name === null) {
      return null;
    }

    return {
      name,
      params: this.sanitizeParams(event.params),
    };
  }

  /**
   * @description Sanea el nombre del evento segun las reglas de Google Analytics.
   * @param name Nombre original del evento.
   * @returns Nombre valido o null cuando no se puede normalizar.
   */
  private sanitizeName(name: string): string | null {
    const normalized = name
      .trim()
      .replace(RESERVED_KEY_PATTERN, "_")
      .slice(0, EVENT_NAME_MAX_LENGTH);

    if (!EVENT_NAME_PATTERN.test(normalized)) {
      return null;
    }

    return normalized;
  }

  /**
   * @description Sanea las claves y valores de los parametros del evento.
   * @param params Parametros originales del evento.
   * @returns Parametros con claves y valores validos para el proveedor.
   */
  private sanitizeParams(params: AnalyticsEventParams): AnalyticsEventParams {
    const sanitized: Record<string, string | number | boolean> = {};

    for (const [rawKey, value] of Object.entries(params)) {
      const key = rawKey
        .trim()
        .replace(RESERVED_KEY_PATTERN, "_")
        .slice(0, PARAM_KEY_MAX_LENGTH);

      if (key.length === 0) {
        continue;
      }

      sanitized[key] = value;
    }

    return sanitized;
  }
}
