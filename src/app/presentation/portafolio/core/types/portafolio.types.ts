import type { ContactMessage, ContactSendResult } from "@domain";
import type { Project } from "@portafolio";
import type { FormEvent } from "react";

/**
 * @description Traduccion de la libreria satoshi-rc-ui usada en todo el modulo.
 * @author Steveen Cues
 * @version 1.0.0
 */
export type Translate = (key: string) => string;

/**
 * @description Propiedades comunes de las secciones del portafolio.
 * @author Steveen Cues
 * @version 1.0.0
 */
export interface SectionProps {
  readonly t: Translate;
}

/**
 * @description Propiedades de una palabra animada del hero.
 * @author Steveen Cues
 * @version 1.0.0
 */
export interface HeroWordProps {
  readonly word: string;
  readonly delayMs: number;
  readonly accent: boolean;
}

/**
 * @description Propiedades de la seccion hero con el carrusel de proyectos.
 * @author Steveen Cues
 * @version 1.1.0
 */
export interface HeroSectionProps extends SectionProps {
  readonly project: Project;
  readonly onChange: (direction: CarouselDirection) => void;
  readonly onInteract: (value: boolean) => void;
  readonly onCtaClick?: () => void;
}

/**
 * @description Propiedades de la seccion de proyectos destacados.
 * @author Steveen Cues
 * @version 1.0.0
 */
export interface ProjectsSectionProps extends SectionProps {
  readonly onSelect: (index: number) => void;
}

/**
 * @description Propiedades de la pantalla principal del portafolio.
 * @author Steveen Cues
 * @version 2.4.0
 */
export interface PortafolioScreenProps {
  readonly t: Translate;
  readonly measurementId?: string;
  readonly emailjsPublicKey?: string;
  readonly emailjsServiceId?: string;
  readonly emailjsTemplateId?: string;
}

/**
 * @description Elemento de la lista de redes sociales del hero.
 * @author Steveen Cues
 * @version 1.0.0
 */
export interface SocialLink {
  readonly name: string;
  readonly href: string;
  readonly icon: string;
}

/**
 * @description Direccion de navegacion del carrusel de proyectos.
 * @author Steveen Cues
 * @version 1.0.0
 */
export type CarouselDirection = "next" | "previous";

/**
 * @description Estado interno del formulario de contacto.
 * @author Steveen Cues
 * @version 1.0.0
 */
export interface ContactFormValues {
  readonly name: string;
  readonly email: string;
  readonly message: string;
}

/**
 * @description Estado de campos tocados del formulario de contacto.
 * @author Steveen Cues
 * @version 2.1.0
 */
export interface ContactFormTouched {
  readonly email: boolean;
  readonly message: boolean;
  readonly name: boolean;
}

/**
 * @description Propiedades de la seccion de contacto con envio y tracking opcionales.
 * @author Steveen Cues
 * @version 2.4.0
 */
export interface ContactSectionProps extends SectionProps {
  readonly emailjsPublicKey?: string;
  readonly emailjsServiceId?: string;
  readonly emailjsTemplateId?: string;
  readonly onSubmitTracked?: (
    message: ContactMessage,
  ) => Promise<ContactSendResult>;
}

/**
 * @description Estados del aviso de envio del formulario de contacto.
 * @author Steveen Cues
 * @version 2.4.0
 */
export type ContactSendStatus = "idle" | "sending" | "success" | "error";

/**
 * @description Resultado del hook del formulario de contacto.
 * @author Steveen Cues
 * @version 2.4.0
 */
export interface ContactFormResult {
  readonly values: ContactFormValues;
  readonly errors: ContactFormValues;
  readonly touched: ContactFormTouched;
  readonly sendStatus: ContactSendStatus;
  readonly updateField: (field: keyof ContactFormValues, value: string) => void;
  readonly blurField: (field: keyof ContactFormValues) => void;
  readonly submit: (event: FormEvent<HTMLFormElement>) => void;
}

/**
 * @description Resultado del hook del carrusel de proyectos.
 * @author Steveen Cues
 * @version 1.0.0
 */
export interface ProjectCarouselResult {
  readonly activeProject: number;
  readonly project: Project;
  readonly changeProject: (direction: CarouselDirection) => void;
  readonly setActiveProject: (index: number) => void;
  readonly isInteracting: boolean;
  readonly setIsInteracting: (value: boolean) => void;
}

/**
 * @description Propiedades de la seccion de preguntas frecuentes con apertura rastreada.
 * @author Steveen Cues
 * @version 2.1.0
 */
export interface FaqSectionProps extends SectionProps {
  readonly onOpen?: (questionKey: string) => void;
}

/**
 * @description Propiedades del header del sitio con la seccion activa.
 * @author Steveen Cues
 * @version 2.3.0
 */
export interface SiteHeaderProps extends SectionProps {
  readonly activeSection: SectionId | null;
}

/**
 * @description Propiedades de la seccion de clientes con el ancho de tarjetas.
 * @author Steveen Cues
 * @version 2.1.0
 */
export interface ClientsSectionProps extends SectionProps {
  readonly wideCardCount?: number;
}

/**
 * @description Identificadores de las secciones enlazadas desde el header.
 * @author Steveen Cues
 * @version 1.0.0
 */
export type SectionId = "work" | "services" | "faq" | "about" | "contact";
