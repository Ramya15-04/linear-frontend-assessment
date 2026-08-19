import { Logo } from "./ui";

const columns = [
  {
    title: "Product",
    links: ["Issues", "Projects", "Cycles", "Insights"],
  },
  {
    title: "Company",
    links: ["About", "Careers", "Changelog"],
  },
  {
    title: "Resources",
    links: ["Documentation", "Help", "Blog"],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-line py-14">
      <div className="container-page">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
          <div className="col-span-2 sm:col-span-1">
            <Logo />
            <p className="mt-3 max-w-[220px] text-[13px] leading-relaxed text-mute2">
              An independent frontend redesign concept, not an official
              Linear product.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-mute2">
                {col.title}
              </p>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#top"
                      className="text-[13.5px] text-mute transition-colors hover:text-bone"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* drawing-sheet title block, in place of a generic copyright bar */}
        <div className="mt-12 grid grid-cols-2 gap-4 border-t border-line pt-6 font-mono text-[11px] uppercase tracking-[0.1em] text-mute2 sm:grid-cols-4">
          <span>Sheet — Home / 01</span>
          <span>Scale — 1:1</span>
          <span>Rev — 04</span>
          <span>© {new Date().getFullYear()} Linear redesign concept</span>
        </div>
      </div>
    </footer>
  );
}
