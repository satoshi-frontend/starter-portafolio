import type { ComponentType } from "react";

/**
 * @description Paso del proceso de trabajo mostrado en la seccion de proceso.
 * @author Steveen Cues
 * @version 2.0.0
 */
export interface ProcessStep {
  readonly description: string;
  readonly icon: ComponentType<{ size?: number; className?: string }>;
  readonly number: string;
  readonly title: string;
}

/**
 * @description Reto tecnologico mostrado como tarjeta en la seccion de clientes.
 * @author Steveen Cues
 * @version 2.0.0
 */
export interface TechChallenge {
  readonly description: string;
  readonly icon: ComponentType<{ size?: number; className?: string }>;
  readonly number: string;
  readonly tags: readonly string[];
  readonly title: string;
}

/**
 * @description Proyecto destacado mostrado en el hero y la seccion de trabajos.
 * @author Steveen Cues
 * @version 1.0.0
 */
export interface Project {
  readonly title: string;
  readonly category: string;
  readonly description: string;
  readonly image: string;
  readonly imageAlt: string;
  readonly number: string;
}

/**
 * @description Servicio ofrecido por Satoshi Software Solutions.
 * @author Steveen Cues
 * @version 2.0.0
 */
export interface Service {
  readonly description: string;
  readonly icon: ComponentType<{ size?: number; className?: string }>;
  readonly number: string;
  readonly title: string;
}

/**
 * @description Pilar del equipo mostrado en la seccion sobre nosotros.
 * @author Steveen Cues
 * @version 2.0.0
 */
export interface TeamPillar {
  readonly icon: ComponentType<{ size?: number; className?: string }>;
  readonly number: string;
  readonly title: string;
}
