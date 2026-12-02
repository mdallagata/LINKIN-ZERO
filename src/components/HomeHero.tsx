import type { ReactNode } from "react";
import Link from "next/link";
import { SiInstagram } from "react-icons/si";
import HeroImage from "@/components/HeroImage";
import Logo from "@/components/Logo";
import { BAND_LOCATION, BAND_NAME, BAND_TAGLINE, COMMUNITY_NAME, COMMUNITY_URL } from "@/data/band";
import { BOOKING_LINK } from "@/data/nav";
import type { Show } from "@/data/shows";
import { showDateParts, showStartDate } from "@/lib/show-schedule";
import { UPCOMING_SHOWS } from "@/lib/shows";
import { cx } from "@/lib/cx";
import styles from "./HomeHero.module.css";

// Hero de la home: foto a pantalla completa con manchas rojas, el logo enorme
// (el h1, con el nombre en texto oculto) dentro de un visor de cámara y, abajo
// de todo, la próxima fecha como un ticket y la invitación a la comunidad, para
// que se vean sin scrollear.
export default function HomeHero(): ReactNode {
  const next: Show | undefined = UPCOMING_SHOWS[0];

  return (
    <section className={styles.hero}>
      <HeroImage src="/images/show-hero.webp" position="26%" className={styles.shade} />
      <div className={cx("page-container", styles.content)}>
        <p className={styles.tagline}>
          <span className="bracketed">{BAND_TAGLINE}</span> {BAND_LOCATION}
        </p>
        <h1 className={styles.wordmark}>
          <span className="visually-hidden">{BAND_NAME}</span>
          <span className={styles.logoInk}>
            <Logo className={styles.logo} />
          </span>
        </h1>
        {next ? <NextShow show={next} /> : <NoUpcomingShows />}
        <CommunityInvite />
      </div>
    </section>
  );
}

function NextShow({ show }: { show: Show }): ReactNode {
  const { day, month, weekday } = showDateParts(show.date);
  return (
    <Link href="/shows#proximo" className={cx(styles.strip, styles.stripShow)}>
      <span className={styles.stripWhen}>
        <span className={styles.stripLabel}>Próximo show</span>
        <time dateTime={showStartDate(show.date, show.time)} className={styles.stripDate}>
          {weekday} {day} {month}
          {show.time && ` · ${show.time} hs`}
        </time>
      </span>
      {/* El evento arriba y el lugar abajo, cada uno entero en su línea. */}
      <span className={styles.stripMain}>
        <strong>{show.event ?? show.venue}</strong>
        <span className={styles.stripPlace}>{show.event ? show.venue : show.city}</span>
      </span>
      {show.entry && <span className={cx(styles.stripMuted, styles.stripEntry)}>{show.entry}</span>}
      <span className={styles.stripMore}>Más info →</span>
    </Link>
  );
}

function NoUpcomingShows(): ReactNode {
  return (
    <Link href={BOOKING_LINK.href} className={styles.strip}>
      <span className={styles.stripLabel}>Sin fechas confirmadas</span>
      <span className={styles.stripMain}>¿Querés que toquemos en tu evento?</span>
      <span className={styles.stripMore}>Escribinos →</span>
    </Link>
  );
}

// Justo debajo de la próxima fecha: el canal de Instagram donde sorteamos entradas y avisamos todo primero.
function CommunityInvite(): ReactNode {
  return (
    <div className={styles.community}>
      <p className="mb-0">¿Querés participar por entradas y enterarte primero de todo?</p>
      <a href={COMMUNITY_URL} className="text-link" target="_blank" rel="noopener noreferrer">
        <SiInstagram aria-hidden />
        Unite a {COMMUNITY_NAME} ↗
      </a>
    </div>
  );
}
