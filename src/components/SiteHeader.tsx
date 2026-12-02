"use client";

import type { MouseEvent, ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import HomeLink from "@/components/HomeLink";
import Logo from "@/components/Logo";
import { BAND_NAME, COMMUNITY_URL, INSTAGRAM_URL } from "@/data/band";
import type { NavLink } from "@/data/nav";
import { BOOKING_LINK } from "@/data/nav";
import { scrollBehavior, useScrolledPast, useScrollToHash } from "@/lib/scroll";
import { cx } from "@/lib/cx";
import styles from "./SiteHeader.module.css";

// Barra fija arriba de todo. Arriba de la página es transparente (va sobre la
// foto del hero) y al scrollear toma fondo. A la izquierda, el logo chico.
export default function SiteHeader({ links }: { links: NavLink[] }): ReactNode {
  const pathname: string = usePathname();
  const router = useRouter();
  const scrolled: boolean = useScrolledPast(16);
  useScrollToHash(pathname);

  // Los links con # (Contratar, Integrantes) scrollean suave si la sección está en esta página.
  // Con Ctrl/Cmd/Shift/Alt o un botón que no es el principal, el navegador hace
  // lo suyo (abrirlo en otra pestaña o ventana) en vez del scroll.
  const handleNavClick = (e: MouseEvent, href: string): void => {
    const hashIndex: number = href.indexOf("#");
    if (hashIndex === -1 || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const hash: string = href.slice(hashIndex);
    const path: string = href.slice(0, hashIndex) || "/";
    e.preventDefault();
    if (pathname === path) {
      const el: Element | null = document.querySelector(hash);
      el?.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
    } else {
      router.push(href);
    }
  };

  return (
    <header className={cx(styles.siteHeader, scrolled && styles.scrolled)}>
      <nav aria-label="Principal" className={cx("page-container", styles.nav)}>
        <HomeLink className={styles.home} label={`${BAND_NAME} — inicio`}>
          <Logo className={styles.logo} />
        </HomeLink>
        <ul className={styles.links}>
          {links.map((link: NavLink) => {
            const isActive: boolean = link.href !== "/" && pathname.startsWith(link.href);
            return (
              <li key={link.href}>
                <Link
                  className={styles.link}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  onClick={(e: MouseEvent): void => handleNavClick(e, link.href)}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
          {/* Externos: en celular ya están la barra de abajo (Instagram) y el hero (Comunidad). */}
          <li className={styles.externalItem}>
            <a className={styles.link} href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
              Instagram ↗
            </a>
          </li>
          <li className={styles.externalItem}>
            <a className={styles.link} href={COMMUNITY_URL} target="_blank" rel="noopener noreferrer">
              Comunidad ↗
            </a>
          </li>
          <li className={styles.bookingItem}>
            <Link className="button button--solid" href={BOOKING_LINK.href} onClick={(e: MouseEvent): void => handleNavClick(e, BOOKING_LINK.href)}>
              {BOOKING_LINK.label}
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
