import { useEffect, useState } from "react";
import { Logo } from "./ui";

const links = [
  { label: "Product", href: "#product" },
  { label: "Features", href: "#features" },
  { label: "Workflow", href: "#workflow" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "border-b border-line bg-void/90 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav className="container-page flex h-16 items-center justify-between">
        <a href="#top" aria-label="Linear home">
          <Logo />
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((link, i) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="group flex items-center gap-1.5 font-mono text-[13px] text-mute transition-colors hover:text-bone"
              >
                <span className="text-[10px] text-mute2 group-hover:text-signal">
                  0{i + 1}
                </span>
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <a
            href="#cta"
            className="inline-flex items-center rounded-md border border-signal/60 bg-signal/10 px-4 py-2 font-mono text-[13px] font-medium text-signal transition-colors duration-200 hover:bg-signal/20"
          >
            Get Started
          </a>
        </div>

        <button
          type="button"
          className="flex h-9 w-9 items-center justify-center rounded-md border border-line2 text-bone md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            {open ? (
              <path d="M4 4L14 14M14 4L4 14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            ) : (
              <path d="M2 5H16M2 9H16M2 13H16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </nav>

      {open && (
        <div className="border-t border-line bg-void px-5 pb-6 pt-2 md:hidden">
          <ul className="flex flex-col gap-1">
            {links.map((link, i) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2 rounded-md px-2 py-3 font-mono text-[14px] text-mute hover:bg-surface hover:text-bone"
                >
                  <span className="text-[10px] text-mute2">0{i + 1}</span>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#cta"
            onClick={() => setOpen(false)}
            className="mt-3 flex items-center justify-center rounded-md border border-signal/60 bg-signal/10 px-4 py-3 font-mono text-[13px] font-medium text-signal"
          >
            Get Started
          </a>
        </div>
      )}
    </header>
  );
}
