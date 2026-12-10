import type { ContactMessageDto, EmailConfig, EmailProvider } from "@domain";

/**
 * @description Contrato abstracto del adaptador de correo con estado comun de inicializacion.
 * @author Steveen Cues
 * @version 1.0.0
 */
export abstract class EmailAdapterContract implements EmailProvider {
  protected config: EmailConfig | null = null;
  protected isInitialized = false;

  /**
   * @description Inicializa el adaptador con la configuracion del proveedor.
   * @param config Configuracion con los IDs de servicio y plantilla.
   */
  initialize(config: EmailConfig): void {
    if (this.isInitialized) {
      return;
    }

    this.config = config;
    this.initializeProvider(config);
    this.isInitialized = true;
  }

  /**
   * @description Envia un mensaje saneado solo con el adaptador inicializado.
   * @param message Mensaje de transporte con servicio, plantilla y parametros.
   * @returns True cuando el proveedor acepto el envio.
   */
  async send(message: ContactMessageDto): Promise<boolean> {
    if (!this.isInitialized || this.config === null) {
      return false;
    }

    return this.dispatch(message);
  }

  /**
   * @description Inicializa el proveedor concreto. Implementa cada adaptador.
   * @param config Configuracion con los IDs de servicio y plantilla.
   */
  protected abstract initializeProvider(config: EmailConfig): void;

  /**
   * @description Despacha el mensaje hacia el proveedor concreto.
   * @param message Mensaje de transporte con servicio, plantilla y parametros.
   * @returns True cuando el proveedor acepto el envio.
   */
  protected abstract dispatch(message: ContactMessageDto): Promise<boolean>;
}
