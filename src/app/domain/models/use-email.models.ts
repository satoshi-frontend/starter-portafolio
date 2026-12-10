import type { EmailRepositoryContract } from "@application";

/**
 * @description Propiedades del hook de correo con repositorio e IDs inyectados.
 * @author Steveen Cues
 * @version 1.1.0
 */
export interface UseEmailProps {
  readonly repository: EmailRepositoryContract;
  readonly serviceId: string;
  readonly templateId: string;
  readonly publicKey: string;
}
