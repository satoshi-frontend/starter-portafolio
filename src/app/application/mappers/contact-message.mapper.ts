import {
  CONTACT_EMAIL_MAX_LENGTH,
  CONTACT_MESSAGE_MAX_LENGTH,
  CONTACT_NAME_MAX_LENGTH,
} from "@domain";

import type { ContactMessage, ContactMessageDto } from "@domain";

/**
 * @description Patron basico de validacion de correo electronico.
 * @author Steveen Cues
 * @version 1.0.0
 */
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * @description Mapper de mensajes de contacto que sanea el mensaje de dominio hacia la carga util de EmailJS.
 * @author Steveen Cues
 * @version 1.0.0
 */
export class ContactMessageMapper {
  /**
   * @description Convierte un mensaje de dominio en la carga util de EmailJS.
   * @param message Mensaje de dominio con nombre, correo y texto.
   * @returns Carga util saneada o null cuando el mensaje no es enviable.
   */
  toDto(message: ContactMessage): ContactMessageDto | null {
    const name = message.name.trim().slice(0, CONTACT_NAME_MAX_LENGTH);
    const email = message.email.trim().slice(0, CONTACT_EMAIL_MAX_LENGTH);
    const text = message.message.trim().slice(0, CONTACT_MESSAGE_MAX_LENGTH);

    if (name.length === 0 || !EMAIL_PATTERN.test(email) || text.length === 0) {
      return null;
    }

    return {
      serviceId: "",
      templateId: "",
      templateParams: {
        from_name: name,
        reply_to: email,
        message: text,
      },
    };
  }
}
