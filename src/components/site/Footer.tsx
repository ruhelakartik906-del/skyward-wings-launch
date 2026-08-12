import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { navLinks, site, telLink } from "@/data/site";
import { courses } from "@/data/courses";
import logo from "@/assets/cwa-logo.png.asset.json";

export function Footer() {
  return (
    <footer className="surface-navy grid-lines relative overflow-hidden">
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <span className="inline-grid place-items-center rounded-xl bg-white p-2">
              <img
                src={logo.url}
                alt="CloudWings Aviation logo"
                width={160}
                height={74}
                loading="lazy"
                className="h-10 w-auto"
              />
            </span>
            <p className="text-navy-foreground/70 mt-5 max-w-sm text-sm leading-relaxed">
              CloudWings Aviation is an aviation and hospitality training institute preparing
              students for professional careers across cabin crew, airport operations, hospitality
              and retail.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold tracking-[0.16em] uppercase">Quick Links</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-navy-foreground/70 hover:text-sky transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold tracking-[0.16em] uppercase">Courses</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {courses.map((course) => (
                <li key={course.slug}>
                  <Link
                    to="/courses/$slug"
                    params={{ slug: course.slug }}
                    className="text-navy-foreground/70 hover:text-sky transition-colors"
                  >
                    {course.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold tracking-[0.16em] uppercase">Contact</h3>
            <ul className="text-navy-foreground/70 mt-5 space-y-4 text-sm">
              <li className="flex gap-3">
                <MapPin className="text-sky mt-0.5 size-4 shrink-0" />
                <span>
                  {site.address.lines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </span>
              </li>
              <li className="flex gap-3">
                <Phone className="text-sky mt-0.5 size-4 shrink-0" />
                <span className="flex flex-col">
                  {site.phones.map((phone) => (
                    <a key={phone} href={telLink(phone)} className="hover:text-sky">
                      {phone}
                    </a>
                  ))}
                </span>
              </li>
              <li className="flex gap-3">
                <Mail className="text-sky mt-0.5 size-4 shrink-0" />
                <a href={`mailto:${site.email}`} className="hover:text-sky break-all">
                  {site.email}
                </a>
              </li>
              <li className="text-navy-foreground/60">Office Hours: {site.officeHours}</li>
            </ul>
          </div>
        </div>

        <div className="text-navy-foreground/60 mt-14 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 CloudWings Aviation. All Rights Reserved.</p>
          <div className="flex gap-6">
            <Link to="/rules-and-regulations" className="hover:text-sky">
              Rules &amp; Regulations
            </Link>
            <Link to="/privacy-policy" className="hover:text-sky">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-sky">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
