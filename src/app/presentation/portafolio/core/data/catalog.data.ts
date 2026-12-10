import {
  LuBrainCircuit,
  LuChartLine,
  LuCloud,
  LuCodeXml,
  LuCompass,
  LuDatabase,
  LuGlobe,
  LuHandshake,
  LuMonitorSmartphone,
  LuPencilRuler,
  LuSmartphone,
  LuTrendingUp,
  LuWandSparkles,
} from "react-icons/lu";

import type { ProcessStep, Service, TeamPillar } from "@portafolio";

/**
 * @description Catalogo de servicios ofrecidos por Satoshi.
 * @author Steveen Cues
 * @version 2.0.0
 */
export const SERVICES: readonly Service[] = [
  {
    description: "portfolio.services.brand.description",
    icon: LuWandSparkles,
    number: "01",
    title: "portfolio.services.brand.title",
  },
  {
    description: "portfolio.services.digital.description",
    icon: LuMonitorSmartphone,
    number: "02",
    title: "portfolio.services.digital.title",
  },
  {
    description: "portfolio.services.space.description",
    icon: LuBrainCircuit,
    number: "03",
    title: "portfolio.services.space.title",
  },
] as const;

/**
 * @description Pasos del proceso de trabajo mostrados en la seccion de proceso.
 * @author Steveen Cues
 * @version 2.0.0
 */
export const PROCESS_STEPS: readonly ProcessStep[] = [
  {
    description: "portfolio.process.steps.discover.description",
    icon: LuCompass,
    number: "01",
    title: "portfolio.process.steps.discover.title",
  },
  {
    description: "portfolio.process.steps.design.description",
    icon: LuPencilRuler,
    number: "02",
    title: "portfolio.process.steps.design.title",
  },
  {
    description: "portfolio.process.steps.build.description",
    icon: LuCodeXml,
    number: "03",
    title: "portfolio.process.steps.build.title",
  },
  {
    description: "portfolio.process.steps.evolve.description",
    icon: LuChartLine,
    number: "04",
    title: "portfolio.process.steps.evolve.title",
  },
] as const;

/**
 * @description Puntos de valor mostrados en la seccion de propuesta de valor.
 * @author Steveen Cues
 * @version 1.0.0
 */
export const VALUE_POINTS = [
  "portfolio.value.points.partnership",
  "portfolio.value.points.practical",
  "portfolio.value.points.scale",
] as const;

/**
 * @description Preguntas frecuentes mostradas en la seccion de FAQ.
 * @author Steveen Cues
 * @version 1.0.0
 */
export const FAQ_ITEMS = [
  "portfolio.faq.items.scope",
  "portfolio.faq.items.timeline",
  "portfolio.faq.items.collaboration",
] as const;

/**
 * @description Pilares del equipo mostrados en la seccion sobre nosotros.
 * @author Steveen Cues
 * @version 2.0.0
 */
export const TEAM_PILLARS: readonly TeamPillar[] = [
  {
    icon: LuHandshake,
    number: "01",
    title: "portfolio.about.stats.years",
  },
  {
    icon: LuCodeXml,
    number: "02",
    title: "portfolio.about.stats.projects",
  },
  {
    icon: LuTrendingUp,
    number: "03",
    title: "portfolio.about.stats.awards",
  },
] as const;

/**
 * @description Redes sociales enlazadas desde el hero del portafolio.
 * @author Steveen Cues
 * @version 1.1.0
 */
export const SOCIAL_LINKS = [
  {
    name: "linkedin",
    href: "https://www.linkedin.com/in/satoshi-software-solution-106728455",
    icon: "in",
  },
  {
    name: "github",
    href: "https://github.com/SatoshiSoftwareSolutionEC",
    icon: "⌥",
  },
  {
    name: "instagram",
    href: "https://www.instagram.com/satoshisoftware.ec?cnvx=MWhyaDR5MXBlMGw5Yg==",
    icon: "◉",
  },
  { name: "whatsapp", href: "https://wa.me/593989923813", icon: "✆" },
] as const;

/**
 * @description Retos tecnologicos con icono y plataformas clave de la seccion de clientes.
 * @author Steveen Cues
 * @version 2.0.0
 */
export const TECH_CHALLENGES = [
  {
    description: "portfolio.clients.items.web.description",
    icon: LuGlobe,
    number: "01",
    tags: ["React", "Next.js", "Node.js", "TypeScript"],
    title: "portfolio.clients.items.web.title",
  },
  {
    description: "portfolio.clients.items.cloud.description",
    icon: LuCloud,
    number: "02",
    tags: ["AWS", "Azure", "Docker", "Kubernetes"],
    title: "portfolio.clients.items.cloud.title",
  },
  {
    description: "portfolio.clients.items.data.description",
    icon: LuDatabase,
    number: "03",
    tags: ["PostgreSQL", "Power BI", "Python"],
    title: "portfolio.clients.items.data.title",
  },
  {
    description: "portfolio.clients.items.mobile.description",
    icon: LuSmartphone,
    number: "04",
    tags: ["React Native", "Flutter", "iOS", "Android"],
    title: "portfolio.clients.items.mobile.title",
  },
  {
    description: "portfolio.clients.items.ai.description",
    icon: LuBrainCircuit,
    number: "05",
    tags: ["OpenAI", "LangChain", "Automatización"],
    title: "portfolio.clients.items.ai.title",
  },
] as const;
