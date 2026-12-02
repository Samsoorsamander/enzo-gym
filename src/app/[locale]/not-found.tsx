import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import styles from "./system.module.css";

export default async function NotFound() {
  const t = await getTranslations("errors");

  return (
    <div className={styles.wrap}>
      <h1 className={`text-h2 ${styles.title}`}>{t("notFoundTitle")}</h1>
      <p className={styles.body}>{t("notFoundBody")}</p>
      <Link href="/" className={styles.button}>
        {t("notFoundCta")}
      </Link>
    </div>
  );
}
