"use client";

import type { MouseEvent, ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { scrollBehavior } from "@/lib/scroll";

/**
 * El logo del header y del footer: siempre lleva a la home, arriba de todo. Si
 * ya estás en la home (por ejemplo en /#contacto), sube con scroll y le saca
 * el #ancla a la dirección, en vez de no hacer nada. Con Ctrl/Cmd/Shift/Alt o
 * un botón que no es el principal, el navegador hace lo suyo.
 */
export default function HomeLink({ className, label, children }: { className?: string; label: string; children: ReactNode }): ReactNode {
  const pathname: string = usePathname();

  const handleClick = (e: MouseEvent): void => {
    if (pathname !== "/" || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (window.location.hash) window.history.replaceState(null, "", "/");
    window.scrollTo({ top: 0, behavior: scrollBehavior() });
  };

  return (
    <Link href="/" className={className} aria-label={label} onClick={handleClick}>
      {children}
    </Link>
  );
}
