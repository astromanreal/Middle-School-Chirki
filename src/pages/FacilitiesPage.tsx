import {useState} from 'react';
import {CheckCircle2, MinusCircle} from 'lucide-react';
import {ImageWithFallback} from '../components/ImageWithFallback';
import {AMENITIES_LIST, type AmenityItem, SCHOOL_IMAGES, SCHOOL_INFO} from '../data/schoolData';

type FacilityFilter = 'All' | AmenityItem['category'] | 'Not Available';

const FILTERS: FacilityFilter[] = [
  'All',
  'Core Campus',
  'Learning Tools',
  'Sanitation & Access',
  'Safety & Environment',
  'Not Available',
];

export function FacilitiesPage() {
  const [filter, setFilter] = useState<FacilityFilter>('All');

  const filteredItems = AMENITIES_LIST.filter((item) => {
    if (filter === 'All') return true;
    if (filter === 'Not Available') return item.status === 'Not Available';
    return item.category === filter;
  });

  const unavailableItems = AMENITIES_LIST.filter((item) => item.status === 'Not Available');

  return (
    <div className="animate-page-enter">
      {/* Header */}
      <section className="bg-[#0F2744] text-[#FAF8F4]">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <p className="text-xs font-medium tracking-wide text-[#EED49B]">
            Facilities &amp; Infrastructure · UDISE+ {SCHOOL_INFO.session}
          </p>
          <h1 className="mt-3 font-serif text-4xl font-semibold text-[#FAF8F4] sm:text-5xl">
            Grade A Campus Safety &amp; Core Amenities
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#CBD5E1]">
            An honest overview of our physical campus, sanitation, accessibility, and digital
            learning resources—including facilities currently awaiting development.
          </p>
        </div>
      </section>

      {/* Compliance Score Summary */}
      <section className="border-b border-[#E3DBCD] bg-white">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 divide-y divide-[#E3DBCD] md:grid-cols-3 md:divide-y-0 md:divide-x">
            <div className="py-8 md:pr-8">
              <div className="flex items-baseline justify-between gap-4">
                <p className="font-serif text-4xl font-semibold text-[#0F2744] tabular-nums">
                  Grade A
                </p>
                <span className="font-mono text-sm font-medium text-[#9C6611] tabular-nums">
                  7/8 · 88%
                </span>
              </div>
              <p className="mt-2 text-sm font-semibold text-[#0F2744]">Core Amenities Compliance</p>
              <div className="mt-3 h-2 w-full rounded-xs bg-[#F2EDE4]">
                <div className="h-full rounded-xs bg-[#0F2744]" style={{width: '88%'}} />
              </div>
              <p className="mt-2 text-xs text-[#647082]">
                Electricity, water, boundary wall, separate toilets, ramp &amp; classrooms active.
              </p>
            </div>

            <div className="py-8 md:px-8">
              <div className="flex items-baseline justify-between gap-4">
                <p className="font-serif text-4xl font-semibold text-[#0F2744] tabular-nums">
                  3/4
                </p>
                <span className="font-mono text-sm font-medium text-[#9C6611] tabular-nums">
                  75%
                </span>
              </div>
              <p className="mt-2 text-sm font-semibold text-[#0F2744]">Learning Tools Score</p>
              <div className="mt-3 h-2 w-full rounded-xs bg-[#F2EDE4]">
                <div className="h-full rounded-xs bg-[#C88A1E]" style={{width: '75%'}} />
              </div>
              <p className="mt-2 text-xs text-[#647082]">
                Library, ICT Computer Lab, and Internet active; Science Lab not yet available.
              </p>
            </div>

            <div className="py-8 md:pl-8">
              <div className="flex items-baseline justify-between gap-4">
                <p className="font-serif text-4xl font-semibold text-[#0F2744] tabular-nums">
                  10 Rooms
                </p>
                <span className="font-mono text-sm font-medium text-[#166534] tabular-nums">
                  80% Good
                </span>
              </div>
              <p className="mt-2 text-sm font-semibold text-[#0F2744]">Instructional Classrooms</p>
              <div className="mt-3 h-2 w-full rounded-xs bg-[#F2EDE4]">
                <div className="h-full rounded-xs bg-[#166534]" style={{width: '80%'}} />
              </div>
              <p className="mt-2 text-xs text-[#647082]">
                Comfortable spacing averaging ~33 students per classroom across Classes 1–8.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Visual Spaces */}
      <section className="py-16 bg-[#FAF8F4]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <figure>
              <div className="aspect-[4/3] overflow-hidden rounded-sm border border-[#E3DBCD] bg-white">
                <ImageWithFallback
                  src={SCHOOL_IMAGES.ictLab}
                  alt="Clean school ICT computer lab with desktop computers on wooden desks"
                  className="h-full w-full object-cover"
                  fallbackTitle="ICT Computer Lab"
                />
              </div>
              <figcaption className="mt-3">
                <p className="font-serif text-lg font-semibold text-[#0F2744]">
                  ICT Computer Lab &amp; Internet
                </p>
                <p className="mt-1 text-sm text-[#485466]">
                  Equipping rural middle-school students with foundational digital literacy and
                  guided computer-assisted learning.
                </p>
              </figcaption>
            </figure>

            <figure>
              <div className="aspect-[4/3] overflow-hidden rounded-sm border border-[#E3DBCD] bg-white">
                <ImageWithFallback
                  src={SCHOOL_IMAGES.library}
                  alt="Well-organized school library reading room with textbooks and globe"
                  className="h-full w-full object-cover"
                  fallbackTitle="School Library"
                />
              </div>
              <figcaption className="mt-3">
                <p className="font-serif text-lg font-semibold text-[#0F2744]">
                  School Library &amp; Reading Space
                </p>
                <p className="mt-1 text-sm text-[#485466]">
                  Supporting reading fluency, Hindi literature, reference learning, and independent
                  curiosity across every grade.
                </p>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Complete Amenities Audit */}
      <section className="border-t border-[#E3DBCD] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#9C6611]">
                Complete Campus Checklist
              </p>
              <h2 className="mt-1.5 font-serif text-3xl font-semibold text-[#0F2744]">
                Available Amenities &amp; Infrastructure Status
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 rounded-sm bg-[#F2EDE4] p-1">
              {FILTERS.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    filter === cat
                      ? 'bg-[#0F2744] text-[#FAF8F4]'
                      : 'text-[#485466] hover:text-[#0F2744]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 overflow-hidden rounded-sm border border-[#E3DBCD]">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#E3DBCD] bg-[#FAF8F4] text-xs font-semibold text-[#0F2744]">
                <tr>
                  <th className="px-5 py-3.5">Amenity / Facility</th>
                  <th className="hidden px-4 py-3.5 md:table-cell">Category</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="hidden px-5 py-3.5 sm:table-cell">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAE3D7] bg-white">
                {filteredItems.map((item) => {
                  const isAvailable = item.status === 'Available';
                  return (
                    <tr key={item.name} className="hover:bg-[#FCFBF8] transition-colors">
                      <td className="px-5 py-4 align-top">
                        <p className="font-semibold text-[#0F2744]">{item.name}</p>
                        <p className="mt-1 text-xs text-[#647082] sm:hidden">{item.detail}</p>
                      </td>
                      <td className="hidden px-4 py-4 align-top text-xs text-[#647082] md:table-cell whitespace-nowrap">
                        {item.category}
                      </td>
                      <td className="px-4 py-4 align-top whitespace-nowrap">
                        {isAvailable ? (
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#166534]">
                            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Available</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9A3412]">
                            <MinusCircle className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Not Available</span>
                          </span>
                        )}
                      </td>
                      <td className="hidden px-5 py-4 align-top text-xs leading-relaxed text-[#485466] sm:table-cell">
                        {item.detail}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Transparent Infrastructure Priorities Note */}
          <div className="mt-12 rounded-sm border border-[#E3DBCD] bg-[#FCF7EC] p-6 sm:p-8">
            <h3 className="font-serif text-2xl font-semibold text-[#0F2744]">
              Transparent Disclosure: Current Infrastructure Gaps
            </h3>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#485466]">
              In line with our commitment to honest public reporting under UDISE+ (
              {SCHOOL_INFO.session}), two facilities are currently marked as{' '}
              <strong className="text-[#0F2744]">Not Available</strong> on campus and represent
              future development priorities:
            </p>
            <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {unavailableItems.map((item) => (
                <div key={item.name} className="border-t border-[#EED49B] pt-4">
                  <p className="font-semibold text-[#0F2744]">{item.name}</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#485466]">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
