import { getTranslations } from "next-intl/server";
import { SmartImage } from "@/components/media/SmartImage";
import { Reveal } from "@/components/ui/Reveal";
import styles from "./Motivational.module.css";

export async function Motivational() {
  const t = await getTranslations("motivational");

  return (
    <section className={styles.section}>
      <div className={styles.media}>
        <SmartImage
          id="motivational-bg"
          fill
          sizes="(max-width: 768px) 100vw, 100vw"
          quality={70}
        />
        <div className={styles.overlay} />
      </div>
      <Reveal>
        <div className={styles.content}>
          <p className={`text-display ${styles.quote}`}>{t("quote")}</p>
          <p className={styles.sub}>{t("sub")}</p>
        </div>
      </Reveal>
    </section>
  );
}
