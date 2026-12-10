import { useEffect, useState } from "react";

import {
  CONTACT_ALERT_VISIBLE_SECONDS,
  MILLISECONDS_PER_SECOND,
} from "@portafolio";

import type { ContactMessage, ContactSendResult } from "@domain";
import type {
  ContactFormResult,
  ContactFormTouched,
  ContactFormValues,
  ContactSendStatus,
  Translate,
} from "@portafolio";
import type { FormEvent } from "react";

const INITIAL_VALUES: ContactFormValues = {
  name: "",
  email: "",
  message: "",
};

const INITIAL_ERRORS: Record<keyof ContactFormValues, string> = {
  email: "",
  message: "",
  name: "",
};

/**
 * @description Longitud minima del nombre en el formulario de contacto.
 * @author Steveen Cues
 * @version 2.1.0
 */
const NAME_MIN_LENGTH = 2;

/**
 * @description Longitud maxima del nombre en el formulario de contacto.
 * @author Steveen Cues
 * @version 2.1.0
 */
const NAME_MAX_LENGTH = 80;

/**
 * @description Longitud maxima del correo en el formulario de contacto.
 * @author Steveen Cues
 * @version 2.1.0
 */
const EMAIL_MAX_LENGTH = 120;

/**
 * @description Longitud minima del mensaje en el formulario de contacto.
 * @author Steveen Cues
 * @version 2.1.0
 */
const MESSAGE_MIN_LENGTH = 10;

/**
 * @description Longitud maxima del mensaje en el formulario de contacto.
 * @author Steveen Cues
 * @version 2.1.0
 */
const MESSAGE_MAX_LENGTH = 1000;

/**
 * @description Patron basico de validacion de correo electronico.
 * @author Steveen Cues
 * @version 2.1.0
 */
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * @description Codigo del ultimo caracter de control C0 que se elimina de la entrada.
 * @author Steveen Cues
 * @version 2.5.0
 */
const CONTROL_C0_LAST_CODE = 0x1f;

/**
 * @description Codigo del caracter de control DEL que se elimina de la entrada.
 * @author Steveen Cues
 * @version 2.5.0
 */
const CONTROL_DEL_CODE = 0x7f;

/**
 * @description Codigo del ultimo caracter de control C1 que se elimina de la entrada.
 * @author Steveen Cues
 * @version 2.5.0
 */
const CONTROL_C1_LAST_CODE = 0x9f;

/**
 * @description Longitud maxima aceptada por cada campo al escribir o pegar texto.
 * @author Steveen Cues
 * @version 2.5.0
 */
const FIELD_MAX_LENGTHS: Record<keyof ContactFormValues, number> = {
  email: EMAIL_MAX_LENGTH,
  message: MESSAGE_MAX_LENGTH,
  name: NAME_MAX_LENGTH,
};

/**
 * @description Gestiona el formulario de contacto, envia por EmailJS y usa el borrador como respaldo.
 * @param t Funcion de traduccion del contexto de idioma.
 * @param emailjsServiceId Service ID de EmailJS inyectado por el host.
 * @param emailjsTemplateId Template ID de EmailJS inyectado por el host.
 * @param emailjsPublicKey Clave publica de EmailJS inyectada por el host.
 * @param onSubmitTracked Envio opcional del mensaje por el interactor de correo.
 * @returns Los valores, el estado del envio y las acciones del formulario.
 * @author Steveen Cues
 * @version 2.4.0
 */
export function useContactForm(
  t: Translate,
  emailjsServiceId: string,
  emailjsTemplateId: string,
  emailjsPublicKey: string,
  onSubmitTracked?: (message: ContactMessage) => Promise<ContactSendResult>,
): ContactFormResult {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] =
    useState<Record<keyof ContactFormValues, string>>(INITIAL_ERRORS);
  const [touched, setTouched] = useState<ContactFormTouched>({
    email: false,
    message: false,
    name: false,
  });
  const [sendStatus, setSendStatus] = useState<ContactSendStatus>("idle");

  useEffect(() => {
    if (sendStatus !== "success" && sendStatus !== "error") {
      return;
    }

    const timeoutId = window.setTimeout(
      () => setSendStatus("idle"),
      CONTACT_ALERT_VISIBLE_SECONDS * MILLISECONDS_PER_SECOND,
    );

    return (): void => {
      window.clearTimeout(timeoutId);
    };
  }, [sendStatus]);

  const validateField = (
    field: keyof ContactFormValues,
    value: string,
  ): string => {
    const trimmed = value.trim();

    if (field === "name") {
      if (trimmed.length === 0) {
        return t("portfolio.contact.form.nameRequired");
      }
      if (trimmed.length < NAME_MIN_LENGTH) {
        return t("portfolio.contact.form.nameTooShort");
      }

      return "";
    }

    if (field === "email") {
      if (trimmed.length === 0) {
        return t("portfolio.contact.form.emailRequired");
      }
      if (!EMAIL_PATTERN.test(trimmed)) {
        return t("portfolio.contact.form.emailInvalid");
      }

      return "";
    }

    if (trimmed.length === 0) {
      return t("portfolio.contact.form.messageRequired");
    }
    if (trimmed.length < MESSAGE_MIN_LENGTH) {
      return t("portfolio.contact.form.messageTooShort");
    }

    return "";
  };

  const updateField = (field: keyof ContactFormValues, value: string): void => {
    const sanitized = Array.from(value)
      .filter((character) => {
        const code = character.codePointAt(0);

        return (
          code !== undefined &&
          code > CONTROL_C0_LAST_CODE &&
          (code < CONTROL_DEL_CODE || code > CONTROL_C1_LAST_CODE)
        );
      })
      .join("");
    const capped = sanitized.slice(0, FIELD_MAX_LENGTHS[field]);

    setValues((current) => ({ ...current, [field]: capped }));

    const isFieldActive = touched[field] || capped.length > 0;

    if (isFieldActive) {
      setErrors((current) => ({
        ...current,
        [field]: validateField(field, capped),
      }));
    }
    setSendStatus("idle");
  };

  const blurField = (field: keyof ContactFormValues): void => {
    setTouched((current) => ({ ...current, [field]: true }));
    setErrors((current) => ({
      ...current,
      [field]: validateField(field, values[field]),
    }));
  };

  const validateAll = (): boolean => {
    const nextErrors: Record<keyof ContactFormValues, string> = {
      email: validateField("email", values.email),
      message: validateField("message", values.message),
      name: validateField("name", values.name),
    };

    setErrors(nextErrors);
    setTouched({ email: true, message: true, name: true });

    return (
      nextErrors.name.length === 0 &&
      nextErrors.email.length === 0 &&
      nextErrors.message.length === 0
    );
  };

  const submit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();

    if (sendStatus === "sending") {
      return;
    }

    if (!validateAll()) {
      return;
    }

    const message: ContactMessage = {
      name: values.name.trim(),
      email: values.email.trim(),
      message: values.message.trim(),
    };

    const hasEmailConfig =
      emailjsServiceId.length > 0 &&
      emailjsTemplateId.length > 0 &&
      emailjsPublicKey.length > 0;

    if (!hasEmailConfig || onSubmitTracked === undefined) {
      setSendStatus("error");

      return;
    }

    setSendStatus("sending");

    onSubmitTracked(message)
      .then((result) => {
        setSendStatus(result.isSent ? "success" : "error");

        if (result.isSent) {
          setValues(INITIAL_VALUES);
          setTouched({ email: false, message: false, name: false });
        }
      })
      .catch(() => {
        setSendStatus("error");
      });
  };

  return {
    blurField,
    errors,
    touched,
    values,
    sendStatus,
    updateField,
    submit,
  };
}
