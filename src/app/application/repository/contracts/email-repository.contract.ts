import type { ContactMessageDto, EmailConfig } from "@domain";

/**
 * @description Contrato abstracto del repositorio de correo con las operaciones que necesita la aplicacion.
 * @author Steveen Cues
 * @version 1.0.0
 */
export abstract class EmailRepositoryContract {
  /**
   * @description Inicializa el repositorio con la configuracion del proveedor.
   * @param config Configuracion con los IDs de servicio y plantilla.
   */
  abstract initialize(config: EmailConfig): void;

  /**
   * @description Envia un mensaje de contacto saneado al proveedor.
   * @param message Mensaje de transporte con servicio, plantilla y parametros.
   * @returns True cuando el proveedor acepto el envio.
   */
  abstract send(message: ContactMessageDto): Promise<boolean>;
}
