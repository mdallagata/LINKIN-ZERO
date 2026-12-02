import type { ReactNode } from "react";
import Link from "next/link";
import { SiGooglemaps, SiInstagram } from "react-icons/si";
import FadeInImage from "@/components/FadeInImage";
import InstagramEmbed from "@/components/InstagramEmbed";
import JsonLd from "@/components/JsonLd";
import ShowGalleryButton from "@/components/ShowGalleryButton";
import ShowPhotos from "@/components/ShowPhotos";
import { BAND_NAME, OG_IMAGE, SITE_URL } from "@/data/band";
import { BOOKING_LINK } from "@/data/nav";
import type { PressLink, ScheduleSlot, Show } from "@/data/shows";
import { instagramPoster } from "@/lib/instagram-poster";
import type { LineupPart } from "@/lib/show-schedule";
import { lineupParts, otherBands, showDateParts, showStartDate } from "@/lib/show-schedule";
import { PAST_SHOWS, UPCOMING_SHOWS } from "@/lib/shows";
import { cx } from "@/lib/cx";
import styles from "./ShowsSections.module.css";

/** Shows anteriores en la lista de la home (el resto, en /shows). */
const HOME_PAST_SHOWS: number = 4;

const BAND_JSON_LD: object = { "@type": "MusicGroup", name: BAND_NAME, url: SITE_URL };

// Evento para Google (https://developers.google.com/search/docs/appearance/structured-data/event):
// además de lo obligatorio (nombre, inicio y lugar) lleva estado, modalidad,
// organizador, bandas e imagen, que Search Console marca si faltan.
function upcomingShowJsonLd(show: Show): object {
  const poster: string | undefined = show.postUrl ? instagramPoster(show.postUrl) : undefined;
  return {
    "@context": "https://schema.org",
    "@type": "MusicEvent",
    name: `${BAND_NAME} en ${show.event ?? show.venue}`,
    startDate: showStartDate(show.date, show.time),
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: {
      "@type": "Place",
      name: show.venue,
      address: show.address ? `${show.address}, ${show.city}` : show.city,
    },
    image: `${SITE_URL}${poster ?? OG_IMAGE.url}`,
    organizer: show.invitedBy ? { "@type": "Organization", name: show.invitedBy, ...(show.invitedByUrl ? { url: show.invitedByUrl } : {}) } : BAND_JSON_LD,
    performer: [
      BAND_JSON_LD,
      ...otherBands(show).map((slot: ScheduleSlot): object => ({
        "@type": "MusicGroup",
        name: slot.label,
        ...(slot.instagramUrl ? { sameAs: slot.instagramUrl } : {}),
      })),
    ],
    ...(show.description ? { description: show.description } : {}),
    ...(show.ticketUrl ? { offers: { "@type": "Offer", url: show.ticketUrl } } : {}),
  };
}

function UpcomingShowsJsonLd(): ReactNode {
  return UPCOMING_SHOWS.map((show: Show) => <JsonLd key={`${show.date}-${show.venue}`} data={upcomingShowJsonLd(show)} />);
}

// Sin nombre de evento, el título es el lugar y debajo va solo la ciudad.
function showTitle(show: Show): string {
  return show.event ?? show.venue;
}

function showPlace(show: Show): string {
  return show.event ? `${show.venue} · ${show.city}` : show.city;
}

// Búsqueda en Google Maps (no hace falta el link exacto del lugar): https://developers.google.com/maps/documentation/urls/get-started
function showMapUrl(show: Show, address: string): string {
  const query: string = `${show.venue}, ${address}, ${show.city}`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

function showHost(show: Show): string {
  return show.invitedBy ? `Invitados por ${show.invitedBy}` : "Fecha propia";
}

/** "Invitados por …" o "Fecha propia"; en /shows, quien nos invitó lleva a su Instagram si lo tenemos. */
function ShowHost({ show }: { show: Show }): ReactNode {
  if (!show.invitedBy || !show.invitedByUrl) return <p className={styles.host}>{showHost(show)}</p>;
  return (
    <p className={styles.host}>
      Invitados por{" "}
      <a href={show.invitedByUrl} className={styles.inlineLink} target="_blank" rel="noopener noreferrer">
        {show.invitedBy}
      </a>
    </p>
  );
}

/** id de cada show en /shows, para linkearlo desde la home: "2025-11-08-mendoza-1084". */
function showAnchor(show: Show): string {
  const venue: string = show.venue
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return `${show.date}-${venue}`;
}

// Con `time` (solo en los próximos), la hora va en una tercera línea: "21:30 hs".
function ShowDate({ date, time, highlight = false, large = false }: { date: string; time?: string; highlight?: boolean; large?: boolean }): ReactNode {
  const { day, month, weekday, year } = showDateParts(date);
  return (
    <time dateTime={showStartDate(date, time)} className={cx(styles.date, highlight && styles.dateHighlight, large && styles.dateLarge)}>
      <span className={styles.dateDay}>
        {day} {month}
      </span>
      <span className={styles.dateMeta}>
        {weekday} · {year}
      </span>
      {time && <span className={styles.dateTime}>{time} hs</span>}
    </time>
  );
}

/**
 * "Compartimos escenario con…", si hay otras bandas en el cronograma. Con
 * `linked`, cada banda lleva a su Instagram (no en la lista de la home: ahí toda
 * la fila ya es un link al show).
 */
function Lineup({ show, linked = false }: { show: Show; linked?: boolean }): ReactNode {
  const parts: LineupPart[] = lineupParts(show);
  if (parts.length === 0) return null;
  return (
    <p className={styles.lineup}>
      {parts.map((part: LineupPart, i: number): ReactNode =>
        linked && part.url ? (
          <a key={i} href={part.url} className={styles.inlineLink} target="_blank" rel="noopener noreferrer">
            {part.text}
          </a>
        ) : (
          part.text
        ),
      )}
    </p>
  );
}

// Una fila de la lista de fechas de la home: fecha, foto (siempre a color), show, quién nos invitó y la acción.
// Toda la fila lleva al show en /shows (el link del título se estira sobre ella).
function ShowRow({ show, upcoming }: { show: Show; upcoming: boolean }): ReactNode {
  const title: string = showTitle(show);
  const href: string = `/shows#${showAnchor(show)}`;
  const thumbnail: string | undefined = show.photos?.[(show.coverPhoto ?? 1) - 1];
  return (
    <li className={styles.row}>
      <ShowDate date={show.date} time={upcoming ? show.time : undefined} highlight={upcoming} />
      <div className={styles.rowMedia}>
        {upcoming ? (
          <span className={styles.upcomingBox}>Próximo</span>
        ) : (
          thumbnail && <FadeInImage src={thumbnail} alt="" width={132} height={88} className={styles.rowThumb} />
        )}
      </div>
      <div className={styles.rowMain}>
        {upcoming && <span className={styles.upcomingLabel}>Próximo</span>}
        <h3 className={styles.title}>
          <Link href={href} className={styles.rowLink}>
            {title}
          </Link>
        </h3>
        <p className={styles.place}>{showPlace(show)}</p>
        {upcoming && <Lineup show={show} />}
      </div>
      <p className={styles.rowNote}>{upcoming ? (show.entry ?? showHost(show)) : showHost(show)}</p>
      <div className={styles.rowAction}>
        {upcoming ? (
          <Link href={href} className="text-link">
            Más info →
          </Link>
        ) : show.photos && show.photos.length > 0 ? (
          <ShowGalleryButton eventName={title} photos={show.photos} className="text-link" />
        ) : (
          show.postUrl && (
            <a href={show.postUrl} className="text-link" target="_blank" rel="noopener noreferrer">
              Instagram ↗
            </a>
          )
        )}
      </div>
    </li>
  );
}

/** Home: los próximos shows y los últimos anteriores, como lista de gira. */
export function ShowListSection(): ReactNode {
  const past: Show[] = PAST_SHOWS.slice(0, HOME_PAST_SHOWS);
  return (
    <section id="fechas" className={cx("page-container section", styles.listSection)}>
      <UpcomingShowsJsonLd />
      <div className="section-header">
        <div>
          <p className="eyebrow">Dónde tocamos</p>
          <h2>Shows</h2>
        </div>
        <Link href="/shows" className="text-link">
          Historial completo →
        </Link>
      </div>
      <ul className={styles.rows}>
        {UPCOMING_SHOWS.map((show: Show) => (
          <ShowRow key={`${show.date}-${show.venue}`} show={show} upcoming />
        ))}
        {past.map((show: Show) => (
          <ShowRow key={`${show.date}-${show.venue}`} show={show} upcoming={false} />
        ))}
      </ul>
    </section>
  );
}

// Cronograma del día como el del flyer: hora y qué pasa; nuestro horario resaltado.
function Schedule({ slots }: { slots: ScheduleSlot[] }): ReactNode {
  return (
    <div className={styles.schedule}>
      <h4 className={styles.scheduleTitle}>Cronograma</h4>
      <ol className={styles.scheduleList}>
        {slots.map((slot: ScheduleSlot) => (
          <li key={`${slot.time}-${slot.label}`} className={cx(styles.slot, slot.band && styles.slotBand, slot.label === BAND_NAME && styles.slotUs)}>
            <span className={styles.slotTime}>{slot.time}</span>
            <span>{slot.label}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function UpcomingShow({ show }: { show: Show }): ReactNode {
  return (
    <article id={showAnchor(show)} className={styles.upcomingShow}>
      <div className={styles.upcomingInfo}>
        <ShowDate date={show.date} time={show.time} highlight large />
        <h3 className={styles.upcomingTitle}>{showTitle(show)}</h3>
        <p className={styles.place}>{showPlace(show)}</p>
        <ShowHost show={show} />
        <Lineup show={show} linked />
        {show.description && <p className={styles.description}>{show.description}</p>}
        {(show.entry || show.audience) && (
          <ul className={styles.badges}>
            {show.entry && <li className={styles.badge}>{show.entry}</li>}
            {show.audience && <li className={styles.badge}>{show.audience}</li>}
          </ul>
        )}
        <div className={styles.links}>
          {show.ticketUrl && (
            <a href={show.ticketUrl} className="button button--solid">
              Entradas
            </a>
          )}
          {show.address && (
            <a href={showMapUrl(show, show.address)} className="text-link" target="_blank" rel="noopener noreferrer">
              <SiGooglemaps aria-hidden />
              {show.address} ↗
            </a>
          )}
          {show.postUrl && (
            <a href={show.postUrl} className="text-link" target="_blank" rel="noopener noreferrer">
              <SiInstagram aria-hidden />
              Ver publicación ↗
            </a>
          )}
        </div>
        {show.schedule && show.schedule.length > 0 && <Schedule slots={show.schedule} />}
      </div>
      {show.postUrl && (
        <div className={styles.upcomingEmbed}>
          <InstagramEmbed url={show.postUrl} poster={instagramPoster(show.postUrl)} />
        </div>
      )}
    </article>
  );
}

/** /shows: la próxima fecha en detalle, con la publicación de Instagram. */
export function UpcomingShowsSection(): ReactNode {
  return (
    <section id="proximo" className={cx("page-container section", styles.upcomingSection)}>
      <UpcomingShowsJsonLd />
      <h2 className={cx("plate", styles.sectionTitle)}>{UPCOMING_SHOWS.length > 1 ? "Próximos shows" : "Próximo show"}</h2>
      {UPCOMING_SHOWS.length === 0 ? (
        <div className={styles.empty}>
          <p className="mb-0">No hay fechas confirmadas en este momento.</p>
          <Link href={BOOKING_LINK.href} className="text-link">
            ¿Querés que toquemos en tu evento? Escribinos →
          </Link>
        </div>
      ) : (
        UPCOMING_SHOWS.map((show: Show) => <UpcomingShow key={`${show.date}-${show.venue}`} show={show} />)
      )}
    </section>
  );
}

function PastShow({ show }: { show: Show }): ReactNode {
  const title: string = showTitle(show);
  return (
    <li id={showAnchor(show)} className={styles.pastShow}>
      <ShowDate date={show.date} />
      <div className={styles.pastMain}>
        <h4 className={styles.title}>{title}</h4>
        <p className={styles.place}>{showPlace(show)}</p>
        <ShowHost show={show} />
        <Lineup show={show} linked />
        {show.description && <p className={styles.description}>{show.description}</p>}
        {(show.postUrl || show.pressLinks) && (
          <div className={styles.links}>
            {show.postUrl && (
              <a href={show.postUrl} className="text-link" target="_blank" rel="noopener noreferrer">
                <SiInstagram aria-hidden />
                Ver publicación ↗
              </a>
            )}
            {show.pressLinks?.map((link: PressLink) => (
              <a key={link.url} href={link.url} className="text-link" target="_blank" rel="noopener noreferrer">
                {link.label} ↗
              </a>
            ))}
          </div>
        )}
        {show.photos && show.photos.length > 0 && <ShowPhotos eventName={title} photos={show.photos} />}
      </div>
    </li>
  );
}

/** /shows: todos los shows anteriores, agrupados por año. */
export function PastShowsSection(): ReactNode {
  const byYear: Map<string, Show[]> = Map.groupBy(PAST_SHOWS, (show: Show): string => show.date.slice(0, 4));
  return (
    <section id="shows-anteriores" className="page-container section pt-0">
      <h2 className={cx("plate", styles.sectionTitle)}>Shows anteriores</h2>
      {Array.from(byYear.entries()).map(([year, shows]: [string, Show[]]) => (
        <div key={year} className={styles.year}>
          <div className={styles.yearHead}>
            <h3 className={styles.yearTitle}>{year}</h3>
            <p className={styles.yearCount}>
              {shows.length} {shows.length === 1 ? "show" : "shows"}
            </p>
          </div>
          <ul className={styles.pastList}>
            {shows.map((show: Show) => (
              <PastShow key={`${show.date}-${show.venue}`} show={show} />
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
