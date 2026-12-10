import {
  Button,
  Card,
  Container,
  FormField,
  SectionHeading,
  Textarea,
} from "@satoshi/rc-ui";

import {
  CONTACT_MESSAGE_MIN_LENGTH,
  CONTACT_NAME_MIN_LENGTH,
  CONTACT_NOTES,
  useContactForm,
  type ContactSectionProps,
} from "@portafolio";

import type { JSX } from "react";

/**
 * @description Presenta el formulario de contacto con envio por EmailJS y alertas de estado.
 * @param props Contiene la traduccion, los IDs de correo y el envio registrado.
 * @returns La seccion de contacto del portafolio.
 * @author Steveen Cues
 * @version 2.4.0
 */
export function ContactSection(props: ContactSectionProps): JSX.Element {
  const {
    t,
    emailjsPublicKey = "",
    emailjsServiceId = "",
    emailjsTemplateId = "",
    onSubmitTracked,
  } = props;
  const { blurField, errors, values, sendStatus, updateField, submit } =
    useContactForm(
      t,
      emailjsServiceId,
      emailjsTemplateId,
      emailjsPublicKey,
      onSubmitTracked,
    );

  return (
    <section
      aria-labelledby="contact-title"
      className="relative isolate scroll-mt-24 overflow-hidden bg-[color:var(--color-base-200)]"
      id="contact"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 [background-image:linear-gradient(to_right,color-mix(in_oklab,var(--color-base-content)_5%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_oklab,var(--color-base-content)_5%,transparent)_1px,transparent_1px)] [background-size:44px_44px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,black,transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 bottom-0 -z-10 h-96 w-96 rounded-full bg-[color:color-mix(in_oklab,var(--color-primary)_14%,transparent)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-0 -z-10 h-96 w-96 rounded-full bg-[color:color-mix(in_oklab,var(--color-primary)_10%,transparent)] blur-3xl"
      />
      <Container
        className="scroll-mt-24 space-y-8"
        direction="column"
        maxWidth="xl"
        padding="md"
        sectionSpacing="standard"
      >
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="min-w-0 space-y-7 lg:col-span-7">
            <SectionHeading
              eyebrow={t("portfolio.contact.badge")}
              level={2}
              size="lg"
              id="contact-title"
              subtitle={t("portfolio.contact.description")}
              title={t("portfolio.contact.title")}
            />
            <div
              aria-hidden="true"
              className="h-1 w-16 rounded-full bg-[linear-gradient(90deg,var(--color-primary),transparent)]"
            />
            <ul className="w-full space-y-3">
              {CONTACT_NOTES.map((note) => {
                const Icon = note.icon;

                return (
                  <li
                    className="group flex items-start gap-4 rounded-2xl border border-[color:color-mix(in_oklab,var(--color-base-content)_10%,transparent)] bg-[color:color-mix(in_oklab,var(--color-base-100)_60%,transparent)] p-4 backdrop-blur-sm transition-all duration-300 hover:border-[color:color-mix(in_oklab,var(--color-primary)_45%,transparent)] hover:bg-[color:color-mix(in_oklab,var(--color-base-100)_85%,transparent)] motion-reduce:transition-none"
                    key={note.text}
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[color:color-mix(in_oklab,var(--color-primary)_25%,transparent)] bg-[color:color-mix(in_oklab,var(--color-primary)_10%,transparent)] text-[color:var(--color-primary)] transition-all duration-300 group-hover:bg-[color:var(--color-primary)] group-hover:text-[color:var(--color-primary-content)] motion-reduce:transition-none">
                      <Icon aria-hidden="true" size={18} />
                    </span>
                    <p className="min-w-0 self-center break-words text-sm leading-relaxed text-[color:color-mix(in_oklab,var(--color-base-content)_75%,transparent)]">
                      {t(note.text)}
                    </p>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="relative mx-auto w-full max-w-xl min-w-0 lg:col-span-5">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 -z-10 rounded-[2rem] bg-[color:color-mix(in_oklab,var(--color-primary)_18%,transparent)] opacity-70 blur-2xl"
            />
            <div className="rounded-3xl bg-[linear-gradient(135deg,color-mix(in_oklab,var(--color-primary)_55%,transparent),color-mix(in_oklab,var(--color-base-content)_10%,transparent)_50%,color-mix(in_oklab,var(--color-primary)_25%,transparent))] p-px shadow-2xl">
              <Card
                className="card min-w-0 rounded-3xl border-0 bg-[color:var(--color-base-100)]"
                variant="base"
              >
                <form className="card-body gap-5" noValidate onSubmit={submit}>
                  <div className="space-y-1.5">
                    <h3 className="break-words text-xl font-semibold text-[color:var(--color-base-content)]">
                      {t("portfolio.contact.form.formTitle")}
                    </h3>
                    <p className="break-words text-sm leading-relaxed text-[color:color-mix(in_oklab,var(--color-base-content)_70%,transparent)]">
                      {t("portfolio.contact.form.formSubtitle")}
                    </p>
                  </div>
                  <div
                    aria-hidden="true"
                    className="h-px w-full bg-[color:color-mix(in_oklab,var(--color-base-content)_10%,transparent)]"
                  />
                  <div onBlur={() => blurField("name")}>
                    <FormField
                      className={
                        errors.name.length > 0
                          ? "[&_.input]:border-[color:var(--color-error)] [&_.input]:shadow-[0_1px_var(--color-error)]"
                          : undefined
                      }
                      errorMessage={
                        errors.name.length > 0 ? errors.name : undefined
                      }
                      label={t("portfolio.contact.form.name")}
                      onChange={(value: string) => updateField("name", value)}
                      placeholder={t("portfolio.contact.form.namePlaceholder")}
                      required
                      type="text"
                      value={values.name}
                    />
                  </div>
                  <div onBlur={() => blurField("email")}>
                    <FormField
                      className={
                        errors.email.length > 0
                          ? "[&_.input]:border-[color:var(--color-error)] [&_.input]:shadow-[0_1px_var(--color-error)]"
                          : undefined
                      }
                      errorMessage={
                        errors.email.length > 0 ? errors.email : undefined
                      }
                      label={t("portfolio.contact.form.email")}
                      onChange={(value: string) => updateField("email", value)}
                      placeholder={t("portfolio.contact.form.emailPlaceholder")}
                      required
                      type="email"
                      value={values.email}
                    />
                  </div>
                  <label
                    className="form-control gap-2"
                    onBlur={() => blurField("message")}
                  >
                    <span className="label-text flex items-center justify-between gap-2 font-medium">
                      <span>
                        {t("portfolio.contact.form.message")}
                        <span
                          aria-hidden="true"
                          className="ml-1 text-[color:var(--color-primary)]"
                        >
                          *
                        </span>
                      </span>
                      <span className="text-xs tabular-nums text-[color:color-mix(in_oklab,var(--color-base-content)_50%,transparent)]">
                        {values.message.length}/1000
                      </span>
                    </span>
                    <Textarea
                      ariaLabel={t("portfolio.contact.form.message")}
                      className={`min-h-36 ${
                        errors.message.length > 0
                          ? "border-[color:var(--color-error)] shadow-[0_1px_var(--color-error)]"
                          : ""
                      }`}
                      onChange={(value: string) =>
                        updateField("message", value)
                      }
                      placeholder={t(
                        "portfolio.contact.form.messagePlaceholder",
                      )}
                      required
                      rows={5}
                      value={values.message}
                    />
                    {errors.message.length > 0 && (
                      <span className="text-sm text-error" role="alert">
                        {errors.message}
                      </span>
                    )}
                  </label>
                  <Button
                    className="group w-full rounded-full"
                    disabled={
                      sendStatus === "sending" ||
                      values.name.trim().length < CONTACT_NAME_MIN_LENGTH ||
                      values.email.trim().length === 0 ||
                      values.message.trim().length <
                        CONTACT_MESSAGE_MIN_LENGTH ||
                      errors.name.length > 0 ||
                      errors.email.length > 0 ||
                      errors.message.length > 0
                    }
                    isLoading={sendStatus === "sending"}
                    type="submit"
                    variant="primary"
                  >
                    {t("portfolio.contact.form.submit")}
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
                    >
                      →
                    </span>
                  </Button>
                  {sendStatus === "success" && (
                    <p aria-live="polite" className="alert alert-success">
                      {t("portfolio.contact.form.sendSuccess")}
                    </p>
                  )}
                  {sendStatus === "error" && (
                    <p aria-live="assertive" className="alert alert-error">
                      {t("portfolio.contact.form.sendError")}
                    </p>
                  )}
                </form>
              </Card>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
