import type { ContactMessageDto, EmailConfig } from "@domain";

/**
 * @description Puerto del proveedor de correo que implementa la infraestructura.
 * @author Steveen Cues
 * @version 1.0.0
 */
export interface EmailProvider {
  /**
   * @description Inicializa el proveedor con su configuracion.
   * @param config Configuracion con los IDs de servicio y plantilla.
   */
  initialize(config: EmailConfig): void;

  /**
   * @description Envia un mensaje de contacto ya saneado al proveedor.
   * @param message Mensaje de transporte con servicio, plantilla y parametros.
   * @returns True cuando el proveedor acepto el envio.
   */
  send(message: ContactMessageDto): Promise<boolean>;
}
