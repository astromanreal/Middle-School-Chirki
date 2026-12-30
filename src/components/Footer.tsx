import {ExternalLink, Mail, MapPin} from 'lucide-react';
import {NAV_ITEMS, type PageId, SCHOOL_INFO} from '../data/schoolData';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export function Footer({onNavigate}: FooterProps) {
  return (
    <footer className="bg-[#09192D] text-[#E8E2D6] border-t border-[#1C3554]">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <h2 className="font-serif text-2xl font-semibold text-[#FAF8F4]">
              {SCHOOL_INFO.name}
            </h2>
            <p className="mt-1 text-sm text-[#EED49B] font-medium">
              {SCHOOL_INFO.hindiName}
            </p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#CBD5E1]">
              A historic co-educational Hindi-medium government school serving Chirki Panchayat
              and surrounding communities in Pirtand Block, Giridih District, Jharkhand since 1935.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-[#CBD5E1] tabular-nums">
              <span>UDISE: {SCHOOL_INFO.udise}</span>
              <span aria-hidden="true" className="text-[#C88A1E]">·</span>
              <span>Est. {SCHOOL_INFO.established}</span>
              <span aria-hidden="true" className="text-[#C88A1E]">·</span>
              <span>Classes 1–8</span>
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-sans text-xs font-semibold tracking-wider text-[#EED49B]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href="#home"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('home');
                  }}
                  className="text-[#CBD5E1] hover:text-[#FAF8F4] transition-colors"
                >
                  Home
                </a>
              </li>
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                    className="text-[#CBD5E1] hover:text-[#FAF8F4] transition-colors"
                  >
                    {item.fullLabel}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('contact');
                  }}
                  className="text-[#CBD5E1] hover:text-[#FAF8F4] transition-colors"
                >
                  Location &amp; Contact
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-sans text-xs font-semibold tracking-wider text-[#EED49B]">
              Address &amp; Contact
            </h3>
            <div className="mt-4 space-y-3 text-sm text-[#CBD5E1]">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C88A1E]" aria-hidden="true" />
                <p className="leading-relaxed">
                  {SCHOOL_INFO.postalAddress}
                  <br />
                  <span className="text-xs text-[#A8B4C6]">
                    Block: Pirtand · District: Giridih · Jharkhand
                  </span>
                </p>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#C88A1E]" aria-hidden="true" />
                <a
                  href={`mailto:${SCHOOL_INFO.email}`}
                  className="hover:text-[#FAF8F4] underline-offset-4 hover:underline transition-colors break-all"
                >
                  {SCHOOL_INFO.email}
                </a>
              </div>
              <div className="pt-1">
                <a
                  href={SCHOOL_INFO.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#EED49B] hover:text-[#FAF8F4] transition-colors"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[#1C3554] pt-6 text-xs text-[#A8B4C6] sm:flex-row sm:items-center sm:justify-between">
          <p>
            Institutional profile &amp; statistics cited from UDISE+ (Session {SCHOOL_INFO.session}).
            Affiliated with {SCHOOL_INFO.affiliation}.
          </p>
          <p className="whitespace-nowrap">
            © {new Date().getFullYear()} {SCHOOL_INFO.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
