import { ContactMessageMapper } from "../../mappers";

import type { EmailRepositoryContract } from "../../repository/contracts";
import type { EmailInteractorContract } from "../contracts";
import type { ContactMessage, ContactSendResult, EmailConfig } from "@domain";

/**
 * @description Implementacion del interactor de correo que orquesta el mapper y el repositorio abstracto.
 * @author Steveen Cues
 * @version 1.0.0
 */
export class EmailInteractor implements EmailInteractorContract {
  private readonly repository: EmailRepositoryContract;
  private readonly mapper: ContactMessageMapper;

  /**
   * @description Crea el interactor con sus dependencias inyectadas.
   * @param repository Repositorio abstracto de correo.
   * @param mapper Mapper de mensajes de contacto.
   */
  constructor(
    repository: EmailRepositoryContract,
    mapper: ContactMessageMapper = new ContactMessageMapper(),
  ) {
    this.repository = repository;
    this.mapper = mapper;
  }

  /**
   * @description Inicializa el proveedor de correo.
   * @param config Configuracion con los IDs de servicio y plantilla.
   */
  initialize(config: EmailConfig): void {
    this.repository.initialize(config);
  }

  /**
   * @description Envia un mensaje de transporte en el repositorio.
   * @param message Mensaje de transporte con servicio, plantilla y parametros.
   * @returns Resultado con el estado del envio.
   */
  async sendContactMessage(
    message: ContactMessage,
  ): Promise<ContactSendResult> {
    const isSent = await this.repository.send({
      serviceId: "",
      templateId: "",
      templateParams: {
        from_name: message.name,
        reply_to: message.email,
        message: message.message,
      },
    });

    return { isSent };
  }

  /**
   * @description Sanea el mensaje de dominio con el mapper y lo envia descartando los invalidos.
   * @param message Mensaje de dominio con nombre, correo y texto.
   * @returns Resultado con el estado del envio.
   */
  async sendDomainMessage(message: ContactMessage): Promise<ContactSendResult> {
    const dto = this.mapper.toDto(message);

    if (dto === null) {
      return { isSent: false };
    }

    const isSent = await this.repository.send(dto);

    return { isSent };
  }
}
