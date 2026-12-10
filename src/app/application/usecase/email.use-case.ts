import type { ContactMessage, ContactSendResult, EmailConfig } from "@domain";

/**
 * @description Caso de uso de correo con las operaciones de negocio que orquesta el interactor.
 * @author Steveen Cues
 * @version 1.0.0
 */
export interface EmailUseCase {
  /**
   * @description Inicializa el proveedor de correo.
   * @param config Configuracion con los IDs de servicio y plantilla.
   */
  initialize(config: EmailConfig): void;

  /**
   * @description Envia un mensaje de contacto al proveedor.
   * @param message Mensaje de dominio con nombre, correo y texto.
   * @returns Resultado con el estado del envio.
   */
  sendContactMessage(message: ContactMessage): Promise<ContactSendResult>;
}
