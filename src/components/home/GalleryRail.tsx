import { getTranslations } from "next-intl/server";
import { SmartImage } from "@/components/media/SmartImage";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { galleryImageIds } from "@/content/images";
import { GalleryRailClient } from "./GalleryRailClient";
import styles from "./GalleryRail.module.css";

export async function GalleryRail() {
  const t = await getTranslations();

  return (
    <GalleryRailClient>
      <section className={styles.section}>
        <div className={styles.header}>
          <Reveal>
            <SectionHeading
              label={t("gallery.label")}
              title={t("gallery.title")}
            />
          </Reveal>
          <Button href="/gallery" variant="secondary">
            {t("gallery.cta")}
          </Button>
        </div>
        <div
          className={styles.rail}
          data-gallery-rail
          tabIndex={0}
          aria-label={t("gallery.title")}
        >
          {galleryImageIds.map((id) => (
            <div key={id} className={styles.slide}>
              <SmartImage id={id} fill sizes="(max-width: 768px) 80vw, 28rem" />
            </div>
          ))}
        </div>
      </section>
    </GalleryRailClient>
  );
}
