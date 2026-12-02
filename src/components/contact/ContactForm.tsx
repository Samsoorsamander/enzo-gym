"use client";

import { useTranslations } from "next-intl";
import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/Button";
import { isConfigured, site } from "@/content/site";
import styles from "./ContactForm.module.css";

export function ContactForm() {
  const t = useTranslations("contact");
  const [status, setStatus] = useState<"idle" | "error" | "draft">("idle");
  const emailReady = isConfigured(site.email);
  const whatsappReady = isConfigured(site.whatsapp);
  const whatsappHref = whatsappReady
    ? `https://wa.me/${site.whatsapp.replace(/\D/g, "")}`
    : "";

  if (!emailReady && !whatsappReady) {
    return (
      <div className={styles.unavailable}>
        <h3 className="text-h3">{t("formUnavailable")}</h3>
        <p>{t("formUnavailableBody")}</p>
      </div>
    );
  }

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!emailReady) return;

    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    if (!name || !email || !message) {
      setStatus("error");
      return;
    }

    const subject = encodeURIComponent(`ENZO GYM demo inquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}\n\n(This draft was opened from the ENZO GYM demo website.)`,
    );
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setStatus("draft");
  };

  return (
    <div className={styles.wrap}>
      <p className={styles.demoNote}>{t("formDemoNote")}</p>
      {emailReady ? (
        <form className={styles.form} onSubmit={onSubmit} noValidate>
          <div className={styles.field}>
            <label htmlFor="name">{t("name")}</label>
            <input id="name" name="name" autoComplete="name" required />
          </div>
          <div className={styles.field}>
            <label htmlFor="email">{t("email")}</label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
            />
          </div>
          <div className={styles.field}>
            <label htmlFor="message">{t("message")}</label>
            <textarea id="message" name="message" required />
          </div>
          <div className={styles.actions}>
            <Button type="submit">{t("submit")}</Button>
            {whatsappReady ? (
              <Button href={whatsappHref} variant="secondary">
                {t("whatsappCta")}
              </Button>
            ) : null}
          </div>
          {status === "error" ? (
            <p className={`${styles.status} ${styles.error}`} role="alert">
              {t("error")}
            </p>
          ) : null}
          {status === "draft" ? (
            <p className={`${styles.status} ${styles.success}`} role="status">
              {t("success")}
            </p>
          ) : null}
        </form>
      ) : (
        <div className={styles.unavailable}>
          <h3 className="text-h3">{t("formUnavailable")}</h3>
          <p>{t("formUnavailableBody")}</p>
          {whatsappReady ? (
            <div className={styles.actions}>
              <Button href={whatsappHref}>{t("whatsappCta")}</Button>
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}
