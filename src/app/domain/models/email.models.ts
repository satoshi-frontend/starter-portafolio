/**
 * @description Mensaje de contacto del dominio listo para ser enviado.
 * @author Steveen Cues
 * @version 1.0.0
 */
export interface ContactMessage {
  readonly name: string;
  readonly email: string;
  readonly message: string;
}

/**
 * @description Carga util de EmailJS con los parametros de la plantilla.
 * @author Steveen Cues
 * @version 1.0.0
 */
export interface ContactMessageDto {
  readonly serviceId: string;
  readonly templateId: string;
  readonly templateParams: Record<string, string>;
}

/**
 * @description Resultado del envio de un mensaje de contacto.
 * @author Steveen Cues
 * @version 1.0.0
 */
export interface ContactSendResult {
  readonly isSent: boolean;
}

/**
 * @description Configuracion del proveedor de correo EmailJS.
 * @author Steveen Cues
 * @version 1.1.0
 */
export interface EmailConfig {
  readonly serviceId: string;
  readonly templateId: string;
  readonly publicKey: string;
}
