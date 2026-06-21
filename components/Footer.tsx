import { ShieldCheck, Mail, MapPin } from "lucide-react";
import { GOOGLE_FORM_URL, serviceCategories, industries } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="relative border-t border-navy-line bg-base-raised/40">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-16 sm:py-20">
        <div className="grid lg:grid-cols-[1.4fr_1fr_1fr_1fr] gap-12">
          <div>
            <a href="#" className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-md bg-navy border border-navy-line">
                <ShieldCheck className="h-4.5 w-4.5 text-orange" strokeWidth={2} />
              </span>
              <span className="font-display font-semibold text-base text-ink">
                QUANTUM EDGE
              </span>
            </a>
            <p className="mt-5 max-w-sm text-sm text-ink-dim leading-relaxed">
              Global EHS engineering and risk advisory firm delivering safety
              management systems for industrial, infrastructure, and energy
              operations.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={GOOGLE_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contact via consultation form"
                className="flex h-9 w-9 items-center justify-center rounded-md border border-navy-line text-ink-dim hover:text-orange hover:border-slate transition-colors"
              >
                <Mail className="h-4 w-4" />
              </a>
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-md border border-navy-line text-ink-dim hover:text-orange hover:border-slate transition-colors"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.03-1.85-3.03-1.85 0-2.14 1.45-2.14 2.94v5.66H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM3.56 20.45h3.55V9H3.56v11.45z" />
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-readout text-xs text-slate mb-5">SERVICES</h4>
            <ul className="space-y-3">
              {serviceCategories.map((cat) => (
                <li key={cat.id}>
                  <a
                    href="#services"
                    className="text-sm text-ink-dim hover:text-ink transition-colors"
                  >
                    {cat.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-readout text-xs text-slate mb-5">INDUSTRIES</h4>
            <ul className="space-y-3">
              {industries.slice(0, 7).map((ind) => (
                <li key={ind.name}>
                  <a
                    href="#industries"
                    className="text-sm text-ink-dim hover:text-ink transition-colors"
                  >
                    {ind.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-readout text-xs text-slate mb-5">GET STARTED</h4>
            <ul className="space-y-3 text-sm text-ink-dim">
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 text-orange shrink-0" />
                Operating across global industrial and infrastructure markets
              </li>
            </ul>
            <a
              href={GOOGLE_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-signal rounded-md px-5 py-2.5 text-sm mt-5 inline-flex"
            >
              Contact Expert
            </a>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-navy-line flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-dim">
            © {new Date().getFullYear()} Quantum Edge Safety Consultants. All
            rights reserved.
          </p>
          <p className="text-readout text-xs text-slate-dim">
            ENGINEERING SAFETY. PROTECTING PEOPLE. TRANSFORMING INDUSTRIES.
          </p>
        </div>
      </div>
    </footer>
  );
}
