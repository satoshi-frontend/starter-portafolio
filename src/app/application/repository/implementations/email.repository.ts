import { EmailRepositoryContract } from "../contracts";

import type { EmailAdapterContract } from "../../adapter/contracts";
import type { ContactMessageDto, EmailConfig } from "@domain";

/**
 * @description Implementacion del repositorio de correo que delega en el adaptador de infraestructura.
 * @author Steveen Cues
 * @version 1.0.0
 */
export class EmailRepository extends EmailRepositoryContract {
  private readonly adapter: EmailAdapterContract;

  /**
   * @description Crea el repositorio con el adaptador inyectado.
   * @param adapter Adaptador concreto que cumple el contrato de correo.
   */
  constructor(adapter: EmailAdapterContract) {
    super();
    this.adapter = adapter;
  }

  /**
   * @description Inicializa el adaptador del proveedor.
   * @param config Configuracion con los IDs de servicio y plantilla.
   */
  initialize(config: EmailConfig): void {
    this.adapter.initialize(config);
  }

  /**
   * @description Envia el mensaje de transporte en el adaptador.
   * @param message Mensaje de transporte con servicio, plantilla y parametros.
   * @returns True cuando el proveedor acepto el envio.
   */
  async send(message: ContactMessageDto): Promise<boolean> {
    return this.adapter.send(message);
  }
}
