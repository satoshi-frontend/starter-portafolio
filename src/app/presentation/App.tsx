import { useLanguage } from "@satoshi/rc-ui";

import { PortafolioScreen } from "./portafolio";

import type { JSX } from "react";

/**
 * @description Propiedades de la aplicacion raiz con los IDs de analitica y correo inyectados.
 * @author Steveen Cues
 * @version 2.3.0
 */
interface AppProps {
  readonly emailjsPublicKey?: string;
  readonly emailjsServiceId?: string;
  readonly emailjsTemplateId?: string;
  readonly measurementId?: string;
}

/**
 * @description Punto de entrada de la aplicacion que monta el modulo portafolio.
 * @param props Contiene la traduccion, el ID de medicion y los IDs de correo.
 * @returns La aplicacion con el modulo portafolio activo.
 * @author Steveen Cues
 * @version 2.3.0
 */
export default function App(props: AppProps): JSX.Element {
  const {
    emailjsPublicKey = "",
    emailjsServiceId = "",
    emailjsTemplateId = "",
    measurementId = "",
  } = props;
  const { t } = useLanguage();

  return (
    <PortafolioScreen
      emailjsPublicKey={emailjsPublicKey}
      emailjsServiceId={emailjsServiceId}
      emailjsTemplateId={emailjsTemplateId}
      measurementId={measurementId}
      t={t}
    />
  );
}
