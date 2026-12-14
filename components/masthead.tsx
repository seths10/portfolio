"use client";

import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { pages } from "@/config/site";

type Aim = { n: number; w: number; live: boolean; glide: boolean };

function Links({ path, onPick }: { path: string; onPick?: () => void }) {
  const [picked, setPicked] = useState<string>();
  const [aim, setAim] = useState<Aim>();
  useEffect(() => setPicked(undefined), [path]);

  const active = pages.findIndex(({ href }) => href === (picked ?? path));
  const point = (n: number, link: HTMLElement) => {
    const w = (link.firstElementChild as HTMLElement).offsetWidth;
    setAim((a) => ({ n, w, live: true, glide: !!a?.live }));
  };
  const rest = () => setAim((a) => a && { ...a, live: false });
  const pick = (e: MouseEvent, href: string) => {
    if (e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) setPicked(href);
    onPick?.();
  };

  return (
    <ul
      className="nav-list"
      data-active={active >= 0}
      data-aim={aim?.live ? (aim.glide ? "glide" : "jump") : undefined}
      style={{ "--i": Math.max(active, 0), "--h": aim?.n ?? 0, "--w": `${aim?.w ?? 0}px` } as CSSProperties}
      onPointerLeave={rest}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node | null) && rest()}
    >
      {pages.map(({ href, label }, n) => (
        <li key={href} style={{ "--n": n } as CSSProperties}>
          <Link
            href={href}
            className={n === active ? "on" : undefined}
            aria-current={href === path ? "page" : undefined}
            onPointerEnter={(e) => point(n, e.currentTarget)}
            onFocus={(e) => point(n, e.currentTarget)}
            onClick={(e) => pick(e, href)}
          >
            <span>{label}</span>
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
