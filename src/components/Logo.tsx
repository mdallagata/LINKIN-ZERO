import type { ReactNode } from "react";
import { cx } from "@/lib/cx";
import styles from "./Logo.module.css";

// El logo de la banda (las letras tipo katakana de public/icons/logo-wordmark.svg).
// Es una máscara: toma el color del texto (currentColor), así sirve sobre el
// fondo verde, sobre las fotos y sobre el bloque rojo. El ancho lo pone quien lo
// usa (el alto sale de la proporción del logo). Es decorativo: el nombre de la
// banda tiene que estar en texto al lado (aria-label o texto oculto).
export default function Logo({ className }: { className?: string }): ReactNode {
  return <span className={cx(styles.logo, className)} aria-hidden="true" />;
}
