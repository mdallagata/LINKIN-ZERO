import type { ReactNode } from "react";
import HomeLink from "@/components/HomeLink";
import Logo from "@/components/Logo";
import ZeroMark from "@/components/ZeroMark";
import { BAND_NAME, LEGAL_DISCLAIMER } from "@/data/band";
import { cx } from "@/lib/cx";
import styles from "./SiteFooter.module.css";

// El pie: el logo, la Ø como firma a la derecha y la leyenda de tributo. Los
// links están en el menú de arriba.
export default function SiteFooter(): ReactNode {
  return (
    <footer className={styles.siteFooter}>
      <div className={cx("page-container", styles.top)}>
        <HomeLink className={styles.brand} label={`${BAND_NAME} — inicio`}>
          <Logo className={styles.logo} />
        </HomeLink>
        <ZeroMark className={styles.zero} />
      </div>
      <div className="page-container">
        <p className={styles.legal}>
          © {new Date().getFullYear()} {BAND_NAME} — {LEGAL_DISCLAIMER}
        </p>
      </div>
    </footer>
  );
}
