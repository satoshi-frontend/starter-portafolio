import { EmailAdapterContract } from "@application";
import { EMAILJS_API_URL, EMAILJS_TIMEOUT_MS } from "@domain";

import type { ContactMessageDto, EmailConfig } from "@domain";

/**
 * @description Cuerpo de la peticion REST de EmailJS.
 * @author Steveen Cues
 * @version 1.2.0
 */
interface EmailJsRequestBody {
  readonly service_id: string;
  readonly template_id: string;
  readonly user_id: string;
  readonly template_params: Record<string, string>;
}

/**
 * @description Adaptador concreto de EmailJS que implementa el contrato abstracto consumiendo su API REST.
 * @author Steveen Cues
 * @version 1.2.0
 */
export class EmailJsAdapter extends EmailAdapterContract {
  private publicKey = "";
  private serviceId = "";
  private templateId = "";

  /**
   * @description Guarda la configuracion del servicio, la plantilla y la clave publica.
   * @param config Configuracion con los IDs de servicio, plantilla y clave publica.
   */
  protected initializeProvider(config: EmailConfig): void {
    this.publicKey = config.publicKey;
    this.serviceId = config.serviceId;
    this.templateId = config.templateId;
  }

  /**
   * @description Despacha el mensaje hacia la API REST de EmailJS.
   * @param message Mensaje de transporte con servicio, plantilla y parametros.
   * @returns True cuando la API acepto el envio.
   */
  protected async dispatch(message: ContactMessageDto): Promise<boolean> {
    const body: EmailJsRequestBody = {
      service_id:
        message.serviceId.length > 0 ? message.serviceId : this.serviceId,
      template_id:
        message.templateId.length > 0 ? message.templateId : this.templateId,
      user_id: this.publicKey,
      template_params: message.templateParams,
    };

    try {
      const response = await fetch(EMAILJS_API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(EMAILJS_TIMEOUT_MS),
      });

      return response.ok;
    } catch {
      return false;
    }
  }
}
