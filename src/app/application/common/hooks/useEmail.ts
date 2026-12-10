import { useCallback, useMemo } from "react";

import { EmailInteractor } from "@application";

import type { EmailInteractorContract } from "@application";
import type { ContactMessage, ContactSendResult, UseEmailProps } from "@domain";

/**
 * @description Hook de presentacion del modulo de correo que expone el contrato del interactor.
 * @param props Contiene el repositorio abstracto y los IDs de servicio, plantilla y clave publica.
 * @returns Accion de envio del mensaje de contacto.
 * @author Steveen Cues
 * @version 1.1.0
 */
export function useEmail(props: UseEmailProps): {
  readonly sendContactMessage: (
    message: ContactMessage,
  ) => Promise<ContactSendResult>;
} {
  const { repository, serviceId, templateId, publicKey } = props;
  const interactor: EmailInteractorContract = useMemo(
    () => new EmailInteractor(repository),
    [repository],
  );

  const sendContactMessage = useCallback(
    async (message: ContactMessage): Promise<ContactSendResult> => {
      interactor.initialize({ serviceId, templateId, publicKey });

      return interactor.sendDomainMessage(message);
    },
    [interactor, publicKey, serviceId, templateId],
  );

  return { sendContactMessage };
}
