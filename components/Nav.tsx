"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";
import { email, navLinks } from "@/lib/site";

export default function Nav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const links = navLinks.map((link) => (
    <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
      {link.label}
    </a>
  ));

  return (
    <header className="nav">
      <div className="container nav__bar">
        <a href="#hero" className="nav__name">
          Peter Essibu
        </a>
        <nav className="nav__links" aria-label="Sections">
          {links}
        </nav>
        <div className="nav__end">
          <ThemeToggle />
          <a className="btn btn--primary btn--small nav__mail" href={`mailto:${email}`}>
            Email me
          </a>
          <button
            type="button"
            className="iconbtn nav__toggle"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      <nav id="mobile-nav" className="nav__sheet container" aria-label="Sections" hidden={!open}>
        {links}
      </nav>
    </header>
  );
}
