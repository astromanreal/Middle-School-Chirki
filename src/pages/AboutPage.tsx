import {ArrowRight} from 'lucide-react';
import {ImageWithFallback} from '../components/ImageWithFallback';
import {
  ADMIN_DETAILS,
  LEGACY_TIMELINE,
  type PageId,
  SCHOOL_IMAGES,
  SCHOOL_INFO,
} from '../data/schoolData';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

export function AboutPage({onNavigate}: AboutPageProps) {
  return (
    <div className="animate-page-enter">
      {/* Page Header */}
      <section className="relative overflow-hidden bg-[#0F2744] text-[#FAF8F4]">
        <div className="absolute inset-0">
          <ImageWithFallback
            src={SCHOOL_IMAGES.giridihLandscape}
            alt="Morning sunrise over the green hills and villages of Giridih district, Jharkhand"
            className="h-full w-full object-cover object-center"
            fallbackTitle="About & Legacy"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#09192D]/94 via-[#0F2744]/82 to-[#09192D]/55" />
        </div>

        <div className="relative mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
          <p className="text-xs font-medium tracking-wide text-[#EED49B]">
            About &amp; Legacy · Established 1935
          </p>
          <h1 className="mt-3 font-serif text-4xl font-semibold text-[#FAF8F4] sm:text-5xl">
            Nine Decades of Service in Rural Jharkhand
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#E5E7EB]">
            Founded in 1935 in Chirki village, our school has quietly anchored community literacy,
            values, and inclusive schooling across Pirtand Block in Giridih District.
          </p>
        </div>
      </section>

      {/* Narrative & Vision */}
      <section className="py-20 bg-[#FAF8F4]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-xs font-semibold tracking-wider text-[#9C6611]">
                Our Heritage &amp; Vision
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#0F2744]">
                Rooted in Community, Focused on Foundational Learning
              </h2>
              <div className="mt-6 max-w-2xl space-y-4 text-[15.5px] leading-[1.78] text-[#485466]">
                <p>
                  Established over ninety years ago, Government Middle School Chirki began as a
                  humble rural institution at a time when access to formal schooling in Giridih’s
                  villages was scarce. Over the decades, it grew alongside Chirki Panchayat,
                  serving families across farming, artisan, and tribal communities with steady
                  purpose.
                </p>
                <p>
                  As an operational, non-residential, co-educational Hindi-medium school covering
                  Classes 1 to 8 under the Jharkhand Academic Council (JAC) and State Curriculum,
                  our mission centers on strong literacy, numeracy, scientific curiosity, and
                  civic responsibility—preparing every student to transition smoothly into
                  secondary education.
                </p>
                <p>
                  We envision a safe, joyful, and equitable rural school where girls and boys
                  from all backgrounds—Scheduled Tribes, Scheduled Castes, Other Backward Classes,
                  and General households—learn side by side with pride in their roots and
                  readiness for the modern world.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <figure className="h-full flex flex-col">
                <div className="aspect-[4/3] lg:aspect-auto lg:flex-1 overflow-hidden rounded-sm border border-[#E3DBCD] bg-white">
                  <ImageWithFallback
                    src={SCHOOL_IMAGES.library}
                    alt="Sunlit school library reading table with Hindi and reference textbooks"
                    className="h-full w-full object-cover"
                    fallbackTitle="School Reading Room"
                  />
                </div>
                <figcaption className="mt-2.5 font-serif text-xs italic text-[#647082]">
                  Quiet reading culture and foundational Hindi literature anchor our academic ethos.
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Historical Timeline */}
      <section className="border-y border-[#E3DBCD] bg-white py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#9C6611]">
              Institutional Milestones
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#0F2744]">
              A Living Timeline Since 1935
            </h2>
          </div>

          <div className="mt-12 divide-y divide-[#E3DBCD] border-t border-b border-[#E3DBCD]">
            {LEGACY_TIMELINE.map((milestone) => (
              <div
                key={milestone.year}
                className="grid grid-cols-1 gap-3 py-7 md:grid-cols-12 md:items-baseline"
              >
                <div className="md:col-span-3">
                  <span className="font-mono text-sm font-medium text-[#9C6611] tabular-nums">
                    {milestone.year}
                  </span>
                </div>
                <div className="md:col-span-4">
                  <h3 className="font-serif text-xl font-semibold text-[#0F2744]">
                    {milestone.title}
                  </h3>
                </div>
                <div className="md:col-span-5">
                  <p className="text-sm leading-relaxed text-[#485466]">
                    {milestone.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Administrative Profile Table */}
      <section className="py-20 bg-[#FAF8F4]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#9C6611]">
                Official Record · UDISE+ {SCHOOL_INFO.session}
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#0F2744]">
                Administrative &amp; Jurisdictional Profile
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('academics')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F2744] hover:text-[#9C6611] transition-colors whitespace-nowrap self-start sm:self-auto cursor-pointer"
            >
              <span>Proceed to School Data</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 overflow-hidden rounded-sm border border-[#E3DBCD] bg-white">
            <dl className="grid grid-cols-1 divide-y divide-[#E3DBCD] md:grid-cols-2">
              {ADMIN_DETAILS.map((row, index) => (
                <div
                  key={row.label}
                  className={`flex flex-col justify-between gap-1 px-6 py-4 sm:flex-row sm:items-baseline sm:gap-4 ${
                    index % 2 === 0 ? 'md:border-r md:border-[#E3DBCD]' : ''
                  }`}
                >
                  <dt className="text-xs font-medium text-[#647082] shrink-0">{row.label}</dt>
                  <dd
                    className={`text-sm font-semibold text-[#0F2744] sm:text-right ${
                      'mono' in row && row.mono ? 'font-mono tabular-nums' : ''
                    }`}
                  >
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </div>
  );
}
