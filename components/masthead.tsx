"use client";

import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { pages } from "@/config/site";

const strokes = ["M2 4.4Q48 6.6 98 2.6", "M2 5.2C30 3.4 64 5.4 98 3.2", "M2 3.8Q56 5.8 98 3.6"];

function Links({ path, onPick }: { path: string; onPick?: () => void }) {
  const [picked, setPicked] = useState<string>();
  useEffect(() => setPicked(undefined), [path]);

  const active = picked ?? path;
  const pick = (e: MouseEvent, href: string) => {
    if (e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) setPicked(href);
    onPick?.();
  };

  return (
    <ul className="nav-list">
      {pages.map(({ href, label }, n) => (
        <li key={href} style={{ "--n": n } as CSSProperties}>
          <Link
            href={href}
            className={href === active ? "on" : undefined}
            aria-current={href === path ? "page" : undefined}
            onClick={(e) => pick(e, href)}
          >
            <span>
              {label}
              <span className="nav-line" aria-hidden>
                <svg viewBox="0 0 100 8" preserveAspectRatio="none">
                  <path d={strokes[n % strokes.length]} />
                </svg>
              </span>
            </span>
          </Link>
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

  const close = () => {
    const dialog = menu.current;
    if (!dialog?.open || dialog.dataset.closing !== undefined) return;
    dialog.dataset.closing = "";
    const done = () => {
      delete dialog.dataset.closing;
      dialog.close();
    };
    Promise.all(dialog.getAnimations().map((a) => a.finished)).then(done, done);
  };

  useEffect(() => {
    const wide = matchMedia("(min-width: 1180px)");
    const shut = () => wide.matches && menu.current?.close();
    wide.addEventListener("change", shut);
    return () => wide.removeEventListener("change", shut);
  }, []);

  return (
    <header className="rail">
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
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
        onClose={() => {
          setOpen(false);
          opener.current?.focus();
        }}
      >
        <p className="kicker">Contents</p>
        <nav aria-label="Main">
          <Links path={path} onPick={close} />
        </nav>
        <button type="button" className="menu-toggle" onClick={close}>
          <X size={18} aria-hidden /> Close
        </button>
      </dialog>
    </header>
  );
}
