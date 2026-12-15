import { useRef, useState } from "react";
import useMenuDialog from "@/components/kit/useMenuDialog";

type DrawerLink = { label: string; href: string };

type CornerMorphDrawerMenuProps = {
  brand: string;
  brandHref?: string;
  links: DrawerLink[];
  menuLabel?: string;
  closeLabel?: string;
  className?: string;
  ariaLabel?: string;
};

const QUINT = "cubic-bezier(.22,1,.36,1)";

const CornerMorphDrawerMenu = ({
  brand,
  brandHref = "/",
  links,
  menuLabel = "Menu",
  closeLabel = "Close menu",
  className = "",
  ariaLabel = "Main",
}: CornerMorphDrawerMenuProps) => {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const close = () => setOpen(false);
  useMenuDialog(open, panelRef, close);

  return (
    <div className={className}>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-40 flex h-20 items-center justify-between px-6 lg:px-12">
        <a
          href={brandHref}
          className="pointer-events-auto cursor-pointer font-[family-name:var(--font-heading)] text-xl md:text-2xl tracking-tight text-foreground hover:opacity-80 transition-opacity"
        >
          {brand}
        </a>
        <button
          type="button"
          aria-expanded={open}
          aria-label={menuLabel}
          onClick={() => setOpen(true)}
          className="pointer-events-auto flex h-10 cursor-pointer items-center gap-3 rounded-full border border-border bg-card/80 backdrop-blur-md px-4 py-2 text-foreground transition-all duration-300 hover:border-foreground/20 hover:bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/50"
        >
          <span className="text-xs md:text-sm font-medium tracking-wider uppercase font-mono">{menuLabel}</span>
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-[20px] w-[20px]" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
      </header>

      <div
        aria-hidden="true"
        onClick={close}
        className="fixed inset-0 z-40 cursor-pointer bg-black/60 backdrop-blur-md transition-[opacity,visibility] motion-reduce:duration-[1ms]"
        style={{
          opacity: open ? 1 : 0,
          visibility: open ? "visible" : "hidden",
          transitionDuration: open ? "500ms" : "200ms",
          transitionTimingFunction: QUINT,
        }}
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={ariaLabel}
        inert={!open}
        className="fixed bottom-4 left-4 right-4 top-4 z-50 overflow-hidden rounded-[var(--radius-card,1rem)] border border-border bg-card text-card-foreground shadow-2xl transition-[clip-path,visibility] motion-reduce:duration-[1ms] lg:left-auto lg:w-[min(35vw,480px)] lg:min-w-[380px]"
        style={{
          clipPath: open ? "inset(0px 0px 0px 0px round 16px)" : "inset(0px 0px calc(100% - 38px) calc(100% - 38px) round 19px)",
          visibility: open ? "visible" : "hidden",
          transitionDuration: open ? "500ms, 0s" : "200ms, 0s",
          transitionDelay: open ? "0s, 0s" : "0s, 200ms",
          transitionTimingFunction: QUINT,
        }}
      >
        <div className="flex h-full flex-col justify-between p-8 lg:p-12">
          <div className="flex items-center justify-between border-b border-border/80 pb-6">
            <a
              href={brandHref}
              onClick={close}
              className="font-[family-name:var(--font-heading)] text-2xl tracking-tight text-foreground hover:opacity-80 transition-opacity"
            >
              {brand}
            </a>
            <button
              type="button"
              aria-label={closeLabel}
              onClick={close}
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-border bg-foreground/5 text-foreground transition-colors hover:bg-foreground/10 hover:border-foreground/20 focus-visible:outline-none"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>

          <nav aria-label={ariaLabel} className="my-auto py-8">
            <ul className="group/list flex flex-col gap-3 md:gap-4">
              {links.map((link, i) => (
                <li
                  key={link.label}
                  className="transition-[opacity,transform] motion-reduce:!translate-y-0 motion-reduce:duration-[1ms]"
                  style={{
                    opacity: open ? 1 : 0,
                    transform: open ? "translateY(0)" : "translateY(1em)",
                    transitionDuration: open ? "600ms" : "150ms",
                    transitionDelay: open ? `${180 + i * 50}ms` : "0ms",
                    transitionTimingFunction: QUINT,
                  }}
                >
                  <a
                    href={link.href}
                    onClick={close}
                    className="block cursor-pointer py-1 text-[clamp(1.75rem,3.2vw,2.5rem)] font-[family-name:var(--font-heading)] leading-none tracking-tight text-foreground/80 transition-all duration-300 hover:text-foreground hover:translate-x-2 focus-visible:text-foreground group-hover/list:opacity-40 group-hover/list:hover:opacity-100"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="border-t border-border/80 pt-6 text-xs text-muted-foreground flex flex-col gap-2 font-mono">
            <p>© {new Date().getFullYear()} {brand}</p>
            <a href="mailto:tarik@oorloffandsons.com" className="text-foreground/70 hover:text-foreground transition-colors">
              tarik@oorloffandsons.com
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CornerMorphDrawerMenu;
