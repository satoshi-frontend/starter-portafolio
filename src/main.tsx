import { ThemeProvider, TranslateProvider } from "@satoshi/rc-ui";
import React from "react";
import ReactDOM from "react-dom/client";

import { translations, appThemes } from "@assets";
import "@assets/i18n";
import { App } from "@presentation";

const GA_MEASUREMENT_ID: string =
  typeof import.meta.env.VITE_GA_MEASUREMENT_ID === "string"
    ? import.meta.env.VITE_GA_MEASUREMENT_ID
    : "";

const EMAILJS_SERVICE_ID: string =
  typeof import.meta.env.VITE_EMAILJS_SERVICE_ID === "string"
    ? import.meta.env.VITE_EMAILJS_SERVICE_ID
    : "";

const EMAILJS_TEMPLATE_ID: string =
  typeof import.meta.env.VITE_EMAILJS_TEMPLATE_ID === "string"
    ? import.meta.env.VITE_EMAILJS_TEMPLATE_ID
    : "";

const EMAILJS_PUBLIC_KEY: string =
  typeof import.meta.env.VITE_EMAILJS_PUBLIC_KEY === "string"
    ? import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    : "";

import "./style.css";
import "@satoshi/rc-ui/style.css";

const container = document.getElementById("root");

if (!container) {
  throw new Error("Root container not found");
}

const INITIAL_THEME = "light";

ReactDOM.createRoot(container).render(
  <React.StrictMode>
    <TranslateProvider
      translations={translations}
      initialLanguage="es"
      fallbackLanguage="en"
      languageEncryptionKey="your-language-encryption-key"
    >
      <ThemeProvider themes={appThemes} initialTheme={INITIAL_THEME}>
        <App
          emailjsPublicKey={EMAILJS_PUBLIC_KEY}
          emailjsServiceId={EMAILJS_SERVICE_ID}
          emailjsTemplateId={EMAILJS_TEMPLATE_ID}
          measurementId={GA_MEASUREMENT_ID}
        />
      </ThemeProvider>
    </TranslateProvider>
  </React.StrictMode>,
);
