import {ArrowRight, Award, MapPin, User} from 'lucide-react';
import {ImageWithFallback} from '../components/ImageWithFallback';
import {ENROLLMENT_TOTALS, type PageId, SCHOOL_IMAGES, SCHOOL_INFO} from '../data/schoolData';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
}

const HIGHLIGHTS = [
  {
    value: '1935',
    label: 'Year Established',
    detail: 'Nine decades of rural education in Pirtand',
  },
  {
    value: 'Classes 1–8',
    label: 'Academic Scope',
    detail: 'Co-educational · Hindi Medium · JAC Curriculum',
  },
  {
    value: `${ENROLLMENT_TOTALS.total}`,
    label: `Students (${SCHOOL_INFO.session})`,
    detail: `${ENROLLMENT_TOTALS.boys} boys · ${ENROLLMENT_TOTALS.girls} girls enrolled`,
  },
  {
    value: 'Grade A',
    label: 'Safety & Amenities',
    detail: '7 of 8 core campus amenities (88% score)',
  },
] as const;

const EXPLORE_LINKS: Array<{
  num: string;
  id: PageId;
  title: string;
  description: string;
}> = [
  {
    num: '01.',
    id: 'about',
    title: 'About & Legacy',
    description: 'Our founding history since 1935, administrative profile, and rural education vision.',
  },
  {
    num: '02.',
    id: 'academics',
    title: 'Academics & School Data',
    description: 'Session 2025–26 enrollment charts, social categories, faculty, and RTE notes.',
  },
  {
    num: '03.',
    id: 'facilities',
    title: 'Facilities & Infrastructure',
    description: 'Grade A campus amenities, ICT lab, library, sanitation, and transparent needs.',
  },
  {
    num: '04.',
    id: 'events',
    title: 'Events & Awareness',
    description: 'Annual functions, cultural programs, sports days, hygiene, and girl-child drives.',
  },
  {
    num: '05.',
    id: 'alumni',
    title: 'Alumni Showcase',
    description: 'Celebrating former students building purposeful careers across India.',
  },
  {
    num: '06.',
    id: 'contact',
    title: 'Location & Contact',
    description: 'Address in Chirki, Principal email, interactive map, and driving directions.',
  },
];

export function HomePage({onNavigate}: HomePageProps) {
  return (
    <div className="animate-page-enter">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#0F2744]">
        <div className="absolute inset-0">
          <ImageWithFallback
            src={SCHOOL_IMAGES.heroCampus}
            alt="Government Middle School Chirki heritage campus courtyard in morning sunlight"
            className="h-full w-full object-cover object-center"
            fallbackTitle={SCHOOL_INFO.name}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#09192D]/92 via-[#0F2744]/78 to-[#09192D]/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#09192D]/70 via-transparent to-transparent" />
        </div>

        <div className="relative mx-auto max-w-6xl px-5 py-24 sm:px-8 md:py-32 lg:py-36">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium tracking-wide text-[#EED49B]">
              Established 1935
              <span className="mx-2 text-[#C88A1E]" aria-hidden="true">·</span>
              Pirtand Block, Giridih, Jharkhand
              <span className="mx-2 text-[#C88A1E]" aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">UDISE {SCHOOL_INFO.udise}</span>
            </p>

            <h1 className="mt-4 font-serif text-4xl font-semibold leading-[1.12] tracking-tight text-[#FAF8F4] sm:text-5xl lg:text-[3.5rem]">
              {SCHOOL_INFO.name}
            </h1>

            <p className="mt-2 font-sans text-base font-medium text-[#EED49B]/95 sm:text-lg">
              {SCHOOL_INFO.hindiName}
            </p>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#E5E7EB] sm:text-lg">
              A historic co-educational Hindi-medium government school dedicated to foundational
              learning, dignity, and inclusive growth for children across Chirki Panchayat since 1935.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex items-center gap-2 rounded-sm bg-[#C88A1E] px-6 py-3 text-sm font-semibold text-[#09192D] transition-colors duration-150 hover:bg-[#D99B2B] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF8F4]"
              >
                <span>Explore Our Legacy</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 rounded-sm border border-[#EED49B]/55 bg-[#09192D]/35 px-5 py-3 text-sm font-medium text-[#FAF8F4] backdrop-blur-xs transition-colors duration-150 hover:bg-[#09192D]/65 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EED49B]"
              >
                <MapPin className="h-4 w-4 text-[#EED49B]" aria-hidden="true" />
                <span>Location &amp; Directions</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Highlight Strip */}
      <section aria-label="School Highlights" className="border-b border-[#E3DBCD] bg-white">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 divide-y divide-[#E3DBCD] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {HIGHLIGHTS.map((item) => (
              <div key={item.label} className="py-7 sm:px-6 lg:first:pl-0 lg:last:pr-0">
                <p className="font-serif text-3xl font-semibold text-[#0F2744] tabular-nums">
                  {item.value}
                </p>
                <p className="mt-1 text-sm font-semibold text-[#9C6611]">{item.label}</p>
                <p className="mt-1 text-xs leading-relaxed text-[#485466]">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Principal's Welcome Section */}
      <section className="py-20 sm:py-24 bg-[#FAF8F4]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Dignified Placeholder Portrait Frame */}
            <div className="lg:col-span-5">
              <figure className="mx-auto max-w-sm">
                <div className="rounded-sm border border-[#0F2744]/25 bg-white p-3 shadow-sm">
                  <div className="relative flex aspect-[3/4] w-full flex-col items-center justify-center overflow-hidden rounded-[2px] border border-[#E3DBCD] bg-gradient-to-b from-[#FAF8F4] via-[#F2EDE4] to-[#EAE1D1] px-6 text-center">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-4 border border-[#C88A1E]/35"
                    />

                    <div className="flex h-24 w-24 items-center justify-center rounded-full border border-[#C88A1E]/60 bg-[#0F2744] text-[#F8ECD1] shadow-xs">
                      <span className="font-serif text-3xl font-semibold tracking-wide">BK</span>
                    </div>

                    <div className="mt-6 flex items-center gap-1.5 text-xs font-medium text-[#9C6611]">
                      <User className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Portrait Frame</span>
                    </div>

                    <p className="mt-2 font-serif text-xl font-semibold text-[#0F2744]">
                      {SCHOOL_INFO.principalName}
                    </p>
                    <p className="mt-1 text-xs font-medium text-[#485466]">
                      {SCHOOL_INFO.principalRole}
                    </p>
                    <p className="mt-4 max-w-[20ch] text-[11px] leading-relaxed text-[#647082]">
                      Designated frame for the official photograph of the Principal
                    </p>
                  </div>
                </div>

                <figcaption className="mt-3 text-center font-serif text-xs italic text-[#647082]">
                  {SCHOOL_INFO.principalRole} · {SCHOOL_INFO.name}
                </figcaption>
              </figure>
            </div>

            {/* Welcome Message */}
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-wider text-[#9C6611]">
                From the Desk of the Principal
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-[#0F2744] sm:text-4xl">
                Welcoming Every Child to Learn with Confidence and Dignity
              </h2>

              <div className="mt-6 max-w-2xl space-y-4 text-[15.5px] leading-[1.75] text-[#485466]">
                <p>
                  Warm greetings to parents, guardians, alumni, and well-wishers of Government Middle
                  School Chirki. Since 1935, our school has stood as a cornerstone of learning in
                  Pirtand Block, nurturing generations of young minds from Chirki and neighboring
                  villages in a caring Hindi-medium environment.
                </p>
                <p>
                  Today, we are proud to guide 327 students from Classes 1 to 8, including 176
                  girls—a reflection of our community’s deep commitment to girls’ education and
                  equal opportunity. Alongside our academic curriculum under JAC, we continue to
                  strengthen campus safety, hygiene, library reading habits, and digital exposure
                  through our ICT computer lab.
                </p>
                <p>
                  True progress grows through partnership between dedicated teachers, engaged
                  families, and the village community. We warmly invite you to explore our school’s
                  journey, review our transparent UDISE+ record, and walk with us as we prepare our
                  students for a bright and responsible future.
                </p>
              </div>

              <div className="mt-8 border-t border-[#E3DBCD] pt-6">
                <p className="font-serif text-xl font-semibold text-[#0F2744]">
                  {SCHOOL_INFO.principalName}
                </p>
                <p className="mt-0.5 text-sm text-[#647082]">
                  {SCHOOL_INFO.principalRole} · {SCHOOL_INFO.name}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Explore the School Directory */}
      <section className="border-t border-[#E3DBCD] bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#9C6611]">
                Explore the Institution
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#0F2744] sm:text-4xl">
                Transparent Records &amp; Campus Life
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('academics')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F2744] hover:text-[#9C6611] transition-colors whitespace-nowrap self-start sm:self-auto cursor-pointer"
            >
              <span>View 2025–26 Data</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-2 md:grid-cols-2 lg:grid-cols-3">
            {EXPLORE_LINKS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className="group flex flex-col items-start border-t border-[#E3DBCD] py-7 text-left transition-colors duration-150 hover:border-[#C88A1E] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                <span className="font-mono text-xs font-medium text-[#9C6611] tabular-nums">
                  {item.num}
                </span>
                <h3 className="mt-2.5 font-serif text-xl font-semibold text-[#0F2744] group-hover:text-[#17365D]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#485466]">
                  {item.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2744] group-hover:text-[#9C6611] transition-colors">
                  <span>Open page</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Subtle Campus Atmosphere Strip */}
      <section className="bg-[#0F2744] py-16 text-[#FAF8F4]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="flex items-start gap-4 max-w-2xl">
              <Award className="mt-1 h-7 w-7 shrink-0 text-[#C88A1E]" aria-hidden="true" />
              <div>
                <h2 className="font-serif text-2xl font-semibold text-[#FAF8F4] sm:text-3xl">
                  Committed to Girls’ Education &amp; Inclusive Rural Growth
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                  With 117 girls per 100 boys enrolled and strong representation from ST (65%), OBC,
                  and SC communities, Government Middle School Chirki remains a welcoming space for
                  every child in Pirtand Block.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('facilities')}
              className="inline-flex items-center gap-2 rounded-sm bg-[#FAF8F4] px-5 py-3 text-sm font-semibold text-[#0F2744] transition-colors duration-150 hover:bg-[#F8ECD1] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Inspect Campus Amenities</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
