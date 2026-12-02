import type { ReactNode } from "react";
import ContactButtons from "@/components/ContactButtons";
import FadeInImage from "@/components/FadeInImage";
import PhotoModalTrigger from "@/components/PhotoModalTrigger";
import ZoomableImage from "@/components/ZoomableImage";
import { BAND_NAME, CONTACT_EMAIL, CONTACT_PHONE } from "@/data/band";
import { cx } from "@/lib/cx";
import styles from "./BookingSection.module.css";

const GROUP_PHOTO = { src: "/images/todos.webp", alt: `Los integrantes de ${BAND_NAME} en Obscene Fest`, width: 2800, height: 1864 } as const;

/**
 * Cierre de la home: el bloque de contrataciones, rojo y sucio, con la pintura
 * chorreando por abajo. De fondo va la foto de la banda: tocarla (fuera del
 * texto y los botones) la abre completa, con zoom.
 */
export default function BookingSection(): ReactNode {
  return (
    <section id="contacto" className={styles.booking}>
      <div className={styles.photo}>
        <PhotoModalTrigger
          bodyClassName="p-0"
          triggerLabel={`Ver imagen completa: ${GROUP_PHOTO.alt}`}
          thumbnail={<FadeInImage {...GROUP_PHOTO} sizes="(min-width: 992px) 60vw, 100vw" className={cx(styles.photoImage, "photo-bw")} />}
        >
          <ZoomableImage {...GROUP_PHOTO} sizes="(min-width: 1200px) 1140px, 100vw" className={cx("w-100 h-auto", styles.photoFull)} />
        </PhotoModalTrigger>
      </div>
      <div className={cx("page-container", styles.content)}>
        <p className={styles.eyebrow}>Contrataciones</p>
        <h2 className={cx("bracketed", styles.title)}>¿Querés {BAND_NAME} en tu evento?</h2>
        <p className={styles.text}>
          Tocamos en todo el país. Si sos productor, organizás un evento o querés un show privado, escribinos y armamos la propuesta.
        </p>
        <ContactButtons />
        <p className={styles.details}>
          {CONTACT_EMAIL}
          {" // "}
          {CONTACT_PHONE}
        </p>
      </div>
    </section>
  );
}
