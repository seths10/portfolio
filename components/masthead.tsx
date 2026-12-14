"use client";

import { Moon, Sun } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { pages } from "@/config/site";

export function Masthead() {
  const path = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <header className="masthead">
      <Link href="/" className="brand" aria-label="Field notes by Seth Addo, home">
        <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden>
          {[0, 30, 60, 90, 120, 150].map(angle => (
            <path key={angle} transform={`rotate(${angle} 16 16)`} d="M16 0v32" stroke="currentColor" strokeWidth="4" />
          ))}
        </svg>
        Field notes
      </Link>
      <nav aria-label="Main">
        {pages.map(({ href, label }) => (
          <Link key={href} href={href} aria-current={path === href ? "page" : undefined}>{label}</Link>
        ))}
      </nav>
      <button className="round" aria-label="Toggle color theme" onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}>
        <Sun className="hidden dark:block" size={19} aria-hidden />
        <Moon className="dark:hidden" size={18} aria-hidden />
      </button>
    </header>
  );
}
