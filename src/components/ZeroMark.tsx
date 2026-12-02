import type { ReactNode } from "react";
import { cx } from "@/lib/cx";
import styles from "./ZeroMark.module.css";

// La Ø del logo sola (la misma del favicon), dibujada como pieza de graffiti:
// blanca, con contorno negro y el bloque 3D rojo. El ancho lo pone quien la
// usa. Es decorativa.
export default function ZeroMark({ className }: { className?: string }): ReactNode {
  return (
    <span className={cx(styles.ink, className)} aria-hidden="true">
      <span className={styles.mark} />
    </span>
  );
}
