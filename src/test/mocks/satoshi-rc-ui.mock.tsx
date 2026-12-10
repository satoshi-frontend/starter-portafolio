import type { ReactNode } from "react";

/**
 * @description Traduccion de prueba que devuelve la clave tal cual.
 * @param key Clave de traduccion solicitada.
 * @returns La misma clave recibida.
 * @author Steveen Cues
 * @version 1.0.0
 */
export const mockT = (key: string): string => key;

/**
 * @description Mock del modulo @satoshi/rc-ui para pruebas de pantalla.
 * @author Steveen Cues
 * @version 1.0.0
 */
export const satoshiRcUiMock: Record<string, unknown> = {
  ActionLink: ({ children, href }: { children: ReactNode; href: string }) => (
    <a href={href}>
      {children}
      <span aria-hidden="true">→</span>
    </a>
  ),
  Button: ({
    children,
    onClick,
  }: {
    children: ReactNode;
    onClick?: () => void;
  }) => (
    <button onClick={onClick} type="button">
      {children}
    </button>
  ),
  Card: ({ children }: { children: ReactNode }) => (
    <article>{children}</article>
  ),
  Container: ({
    as: Tag = "div",
    children,
    id,
  }: {
    as?: "div" | "section";
    children: ReactNode;
    id?: string;
  }) => <Tag id={id}>{children}</Tag>,
  CookieConsent: ({
    onPreferenceSaved,
  }: {
    onPreferenceSaved?: () => void;
  }) => (
    <button
      onClick={() => {
        window.localStorage.setItem(
          "satoshi-cookie-consent",
          JSON.stringify({ necessary: true, optional: true }),
        );
        onPreferenceSaved?.();
      }}
      type="button"
    >
      Save privacy choice
    </button>
  ),
  FormField: ({
    className,
    errorMessage,
    label,
    onChange,
    required,
    type,
    value,
  }: {
    className?: string;
    errorMessage?: string;
    label: string;
    onChange?: (value: string) => void;
    required?: boolean;
    type?: string;
    value?: string;
  }) => (
    <label className={className}>
      {label}
      {errorMessage !== undefined && (
        <span className="text-sm text-error" role="alert">
          {errorMessage}
        </span>
      )}
      <input
        onChange={(event) => onChange?.(event.target.value)}
        required={required}
        type={type}
        value={value ?? ""}
      />
    </label>
  ),
  FeatureCard: ({
    children,
    description,
    icon,
    number,
    title,
  }: {
    children?: ReactNode;
    description?: ReactNode;
    icon: ReactNode;
    number?: string;
    title: ReactNode;
  }) => (
    <article>
      {icon}
      {number}
      <h3>{title}</h3>
      {description}
      {children}
    </article>
  ),
  GuidedTour: ({ enabled }: { enabled?: boolean }) => (
    <div data-testid="guided-tour" data-enabled={enabled} />
  ),
  Header: () => <header />,
  HeaderSpacer: ({ className = "" }: { className?: string }) => (
    <div data-testid="header-spacer" className={className} />
  ),
  SocialIcon: ({ name }: { name: string }) => (
    <span data-testid={`social-icon-${name}`} />
  ),
  SocialLinks: ({
    links,
  }: {
    links: readonly { href: string; label: string; name: string }[];
  }) => (
    <div>
      {links.map((link) => (
        <a aria-label={link.label} href={link.href} key={link.name}>
          <span data-testid={`social-icon-${link.name}`} />
        </a>
      ))}
    </div>
  ),
  Stat: () => <div />,
  useTheme: () => ({
    theme: { name: "light", manifest: { name: "themes.light.name" } },
  }),
  SectionHeading: ({
    id,
    eyebrow,
    subtitle,
    title,
  }: {
    id?: string;
    eyebrow?: string;
    subtitle?: string;
    title: string;
  }) => (
    <header>
      {eyebrow !== undefined && eyebrow !== "" && <p>{eyebrow}</p>}
      <h2 id={id}>{title}</h2>
      {subtitle !== undefined && subtitle !== "" && <p>{subtitle}</p>}
    </header>
  ),
  Textarea: ({
    ariaLabel,
    onChange,
    required,
    value,
  }: {
    ariaLabel: string;
    onChange?: (value: string) => void;
    required?: boolean;
    value?: string;
  }) => (
    <textarea
      aria-label={ariaLabel}
      onChange={(event) => onChange?.(event.target.value)}
      required={required}
      value={value ?? ""}
    />
  ),
  useLanguage: () => ({ t: mockT }),
};
