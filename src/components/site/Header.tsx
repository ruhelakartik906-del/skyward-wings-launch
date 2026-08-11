import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, Phone, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { navLinks, site, telLink } from "@/data/site";
import logo from "@/assets/cwa-logo.png.asset.json";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-white/10 bg-[oklch(0.19_0.052_261_/_0.88)] backdrop-blur-xl"
          : "bg-transparent",
      )}
    >
      <div
        className={cn(
          "mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 transition-all duration-300 sm:px-6",
          scrolled ? "h-16" : "h-20",
        )}
      >
        <Link to="/" className="flex min-w-0 items-center gap-3" aria-label={site.name}>
          <span className="grid shrink-0 place-items-center rounded-xl bg-white p-1.5">
            <img
              src={logo.url}
              alt="Cloud Wing Aviation logo"
              width={120}
              height={56}
              className={cn("w-auto transition-all", scrolled ? "h-7" : "h-8")}
            />
          </span>
          <span className="hidden min-w-0 flex-col leading-tight sm:flex">
            <span className="text-navy-foreground truncate text-sm font-extrabold tracking-tight">
              Cloud Wing Aviation
            </span>
            <span className="text-sky/80 truncate text-[10px] font-semibold tracking-[0.18em] uppercase">
              Airhostess Academy
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              activeOptions={{ exact: link.to === "/" }}
              className="text-navy-foreground/75 hover:text-navy-foreground data-[status=active]:text-sky rounded-full px-3 py-2 text-xs font-bold tracking-wide uppercase transition-colors data-[status=active]:bg-white/10"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={telLink(site.phones[0])}
            className="text-navy-foreground/80 hover:text-sky hidden items-center gap-2 text-sm font-semibold xl:flex"
          >
            <Phone className="size-4" /> {site.phones[0]}
          </a>
          <Button asChild variant="accent" size="sm" className="hidden sm:inline-flex">
            <Link to="/apply">Apply Now</Link>
          </Button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="text-navy-foreground grid size-10 shrink-0 place-items-center rounded-xl border border-white/15 bg-white/5 lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <div
        className={cn(
          "overflow-hidden border-t border-white/10 bg-[oklch(0.19_0.052_261_/_0.97)] backdrop-blur-xl transition-[max-height,opacity] duration-300 lg:hidden",
          open ? "max-h-[32rem] opacity-100" : "max-h-0 opacity-0",
        )}
      >
        <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6" aria-label="Mobile">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              activeOptions={{ exact: link.to === "/" }}
              className="text-navy-foreground/80 data-[status=active]:text-sky rounded-xl px-3 py-3 text-sm font-semibold data-[status=active]:bg-white/10"
            >
              {link.label}
            </Link>
          ))}
          <Button asChild variant="accent" className="mt-2 w-full">
            <Link to="/apply">Apply Now</Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
