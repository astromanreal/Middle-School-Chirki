import {useState} from 'react';
import {Check, Copy, ExternalLink, Mail, MapPin, Navigation} from 'lucide-react';
import {SchoolMap} from '../components/SchoolMap';
import {SCHOOL_INFO} from '../data/schoolData';

export function ContactPage() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SCHOOL_INFO.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <div className="animate-page-enter">
      {/* Header */}
      <section className="bg-[#0F2744] text-[#FAF8F4]">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <p className="text-xs font-medium tracking-wide text-[#EED49B]">
            Location &amp; Contact · Pirtand Block, Giridih
          </p>
          <h1 className="mt-3 font-serif text-4xl font-semibold text-[#FAF8F4] sm:text-5xl">
            Visit Government Middle School Chirki
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#CBD5E1]">
            Find our official postal address, Principal’s contact email, verified GPS coordinates,
            and direct route directions on Google Maps.
          </p>
        </div>
      </section>

      {/* Contact Details + Interactive Map */}
      <section className="py-16 sm:py-20 bg-[#FAF8F4]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
            {/* Left Details Column */}
            <div className="space-y-8 lg:col-span-5">
              <div className="rounded-sm border border-[#E3DBCD] bg-white p-6 sm:p-8">
                <h2 className="font-serif text-2xl font-semibold text-[#0F2744]">
                  Official Contact Details
                </h2>

                <div className="mt-6 space-y-6 divide-y divide-[#EAE3D7]">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#C88A1E]" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-semibold text-[#647082]">Postal Address</p>
                      <p className="mt-1 text-sm font-semibold leading-relaxed text-[#0F2744]">
                        {SCHOOL_INFO.postalAddress}
                      </p>
                      <p className="mt-1 text-xs text-[#647082]">
                        Village: Chirki · Panchayat: Chirki · Block: Pirtand · District: Giridih ·
                        Jharkhand
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 pt-6">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#C88A1E]" aria-hidden="true" />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-[#647082]">
                        Principal / Headmistress Email
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-[#0F2744]">
                        {SCHOOL_INFO.principalName}
                      </p>
                      <a
                        href={`mailto:${SCHOOL_INFO.email}`}
                        className="mt-1 block break-all text-sm font-semibold text-[#17365D] underline-offset-4 hover:underline"
                      >
                        {SCHOOL_INFO.email}
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#485466] hover:text-[#0F2744] transition-colors cursor-pointer"
                      >
                        {copiedEmail ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#166534]" aria-hidden="true" />
                            <span className="text-[#166534]">Email copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Copy email address</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="pt-6">
                    <p className="text-xs font-semibold text-[#647082]">Geographic Coordinates</p>
                    <dl className="mt-2.5 space-y-2 text-xs">
                      <div className="flex items-baseline justify-between gap-3">
                        <dt className="text-[#485466]">School Campus (Map Pin)</dt>
                        <dd className="font-mono font-medium text-[#0F2744] tabular-nums">
                          {SCHOOL_INFO.coordinates.primary.lat},{' '}
                          {SCHOOL_INFO.coordinates.primary.lng}
                        </dd>
                      </div>
                      <div className="flex items-baseline justify-between gap-3">
                        <dt className="text-[#485466]">UDISE+ Portal Geo-Tag</dt>
                        <dd className="font-mono font-medium text-[#647082] tabular-nums">
                          {SCHOOL_INFO.coordinates.udise.lat}, {SCHOOL_INFO.coordinates.udise.lng}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>

                <div className="mt-8">
                  <a
                    href={SCHOOL_INFO.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#C88A1E] px-6 py-3.5 text-sm font-semibold text-[#09192D] transition-colors duration-150 hover:bg-[#D99B2B]"
                  >
                    <Navigation className="h-4 w-4" aria-hidden="true" />
                    <span>Get Directions</span>
                    <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
                  </a>
                  <p className="mt-2.5 text-center text-[11px] text-[#647082]">
                    Opens Middle School, Chirki directly in Google Maps
                  </p>
                </div>
              </div>
            </div>

            {/* Right Map Column */}
            <div className="lg:col-span-7">
              <SchoolMap />
              <p className="mt-3 text-xs leading-relaxed text-[#647082]">
                Toggle between the verified campus map pin (
                <span className="font-mono tabular-nums">
                  {SCHOOL_INFO.coordinates.primary.lat}, {SCHOOL_INFO.coordinates.primary.lng}
                </span>
                ) and the UDISE+ portal reference geo-tag (
                <span className="font-mono tabular-nums">
                  {SCHOOL_INFO.coordinates.udise.lat}, {SCHOOL_INFO.coordinates.udise.lng}
                </span>
                ) directly above the map.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
