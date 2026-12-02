import type { Metadata } from "next";
import type { ReactNode } from "react";
import BookingSection from "@/components/BookingSection";
import HomeHero from "@/components/HomeHero";
import InstagramEmbed from "@/components/InstagramEmbed";
import MemberGrid from "@/components/MemberGrid";
import { ShowListSection } from "@/components/ShowsSections";
import type { BandFact } from "@/data/band";
import { BAND_DESCRIPTION, BAND_FACTS, BAND_STATEMENT } from "@/data/band";
import { LIVE_VIDEOS_URL, REEL_URL } from "@/data/instagram";
import { instagramPoster } from "@/lib/instagram-poster";
import { cx } from "@/lib/cx";
import styles from "./page.module.css";

// Título, descripción y openGraph de la home son los del layout.
export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home(): ReactNode {
  return (
    <main>
      <HomeHero />

      {/* Quiénes somos a la izquierda (frase, descripción y datos rápidos) y, a la derecha, un video en vivo que arranca a la altura de la frase. */}
      <section id="quienes-somos" className={cx("page-container section", styles.about)}>
        <p className={cx("eyebrow", styles.aboutEyebrow)}>Quiénes somos</p>
        <div className={styles.aboutMain}>
          <h2 className={cx("bracketed", styles.statement)}>{BAND_STATEMENT}</h2>
          <p className={styles.description}>{BAND_DESCRIPTION}</p>
          <dl className={styles.facts}>
            {BAND_FACTS.map((fact: BandFact) => (
              <div key={fact.label} className={styles.fact}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className={styles.aboutVideo}>
          <InstagramEmbed url={REEL_URL} poster={instagramPoster(REEL_URL)} />
          <a href={LIVE_VIDEOS_URL} className="text-link" target="_blank" rel="noopener noreferrer">
            Más videos en Instagram ↗
          </a>
        </div>
      </section>

      <ShowListSection />

      <MemberGrid />

      <BookingSection />
    </main>
  );
}
