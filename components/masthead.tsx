"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { pages } from "@/config/site";

function Links({ path, onPick }: { path: string; onPick?: () => void }) {
  const active = pages.findIndex(({ href }) => href === path);
  return (
    <ul className="nav-list" data-active={active >= 0} style={{ "--i": Math.max(active, 0) } as CSSProperties}>
      {pages.map(({ href, label }, n) => (
        <li key={href} style={{ "--n": n } as CSSProperties}>
          <Link href={href} aria-current={n === active ? "page" : undefined} onClick={onPick}>{label}</Link>
        </li>
      ))}
    </ul>
  );
}

export function Masthead() {
  const path = usePathname();
  const menu = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const wide = matchMedia("(min-width: 1180px)");
    const close = () => wide.matches && menu.current?.close();
    wide.addEventListener("change", close);
    return () => wide.removeEventListener("change", close);
  }, []);

  return (
    <header className="rail">
      <Link href="/" className="brand" aria-label="Field notes by Seth Addo, home">
        <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden>
          {[0, 30, 60, 90, 120, 150].map(angle => (
            <path key={angle} transform={`rotate(${angle} 16 16)`} d="M16 0v32" stroke="currentColor" strokeWidth="4" />
          ))}
        </svg>
        Field notes
      </Link>
      <nav aria-label="Main" className="rail-nav">
        <Links path={path} />
      </nav>
      <button
        ref={opener}
        type="button"
        className="menu-toggle"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls="site-menu"
        onClick={() => {
          menu.current?.showModal();
          setOpen(true);
        }}
      >
        <Menu size={18} aria-hidden /> Menu
      </button>
      <dialog
        ref={menu}
        id="site-menu"
        className="menu"
        aria-label="Site menu"
        onClose={() => {
          setOpen(false);
          opener.current?.focus();
        }}
      >
        <p className="kicker">Contents</p>
        <nav aria-label="Main">
          <Links path={path} onPick={() => menu.current?.close()} />
        </nav>
        <button type="button" className="menu-toggle" onClick={() => menu.current?.close()}>
          <X size={18} aria-hidden /> Close
        </button>
      </dialog>
    </header>
  );
}
