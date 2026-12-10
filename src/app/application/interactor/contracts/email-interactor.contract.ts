import type { EmailUseCase } from "../../usecase";
import type { ContactMessage, ContactSendResult } from "@domain";

/**
 * @description Contrato del interactor de correo que expone el caso de uso a la presentacion.
 * @author Steveen Cues
 * @version 1.0.0
 */
export interface EmailInteractorContract extends EmailUseCase {
  /**
   * @description Envia un mensaje de dominio saneandolo con el mapper.
   * @param message Mensaje de dominio con nombre, correo y texto.
   * @returns Resultado con el estado del envio.
   */
  sendDomainMessage(message: ContactMessage): Promise<ContactSendResult>;
}
