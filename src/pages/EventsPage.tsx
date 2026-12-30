import {useState} from 'react';
import {Calendar} from 'lucide-react';
import {ImageWithFallback} from '../components/ImageWithFallback';
import {type EventCategory, SCHOOL_EVENTS} from '../data/schoolData';

const EVENT_CATEGORIES: EventCategory[] = [
  'All',
  'Annual & Cultural',
  'Sports & Wellness',
  'Awareness Drives',
  'Community & PTM',
];

export function EventsPage() {
  const [selectedCategory, setSelectedCategory] = useState<EventCategory>('All');

  const visibleEvents =
    selectedCategory === 'All'
      ? SCHOOL_EVENTS
      : SCHOOL_EVENTS.filter((event) => event.category === selectedCategory);

  return (
    <div className="animate-page-enter">
      {/* Header */}
      <section className="bg-[#0F2744] text-[#FAF8F4]">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <p className="text-xs font-medium tracking-wide text-[#EED49B]">
            Events &amp; Awareness · Co-Curricular Life
          </p>
          <h1 className="mt-3 font-serif text-4xl font-semibold text-[#FAF8F4] sm:text-5xl">
            Annual Functions, Drives &amp; Community Initiatives
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#CBD5E1]">
            Learning at Government Middle School Chirki extends beyond textbooks through cultural
            celebrations, sports, hygiene drives, girl-child education outreach, and active parent
            partnerships.
          </p>
        </div>
      </section>

      {/* Filter Bar + Events List */}
      <section className="py-16 sm:py-20 bg-[#FAF8F4]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E3DBCD] pb-6">
            <div className="flex flex-wrap items-center gap-1.5 rounded-sm bg-[#EBE5DA] p-1">
              {EVENT_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedCategory === category
                      ? 'bg-[#0F2744] text-[#FAF8F4]'
                      : 'text-[#485466] hover:text-[#0F2744]'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <p className="text-xs text-[#647082] tabular-nums">
              Showing {visibleEvents.length} {visibleEvents.length === 1 ? 'program' : 'programs'}
            </p>
          </div>

          <div className="mt-10 space-y-10">
            {visibleEvents.map((event) => {
              const hasImage = Boolean(event.image);
              return (
                <article
                  key={event.id}
                  className={`overflow-hidden rounded-sm border border-[#E3DBCD] bg-white ${
                    hasImage ? 'grid grid-cols-1 lg:grid-cols-12 items-stretch' : 'p-7 sm:p-9'
                  }`}
                >
                  {hasImage && event.image && (
                    <div className="aspect-[4/3] lg:aspect-auto lg:col-span-5 overflow-hidden bg-[#F2EDE4]">
                      <ImageWithFallback
                        src={event.image}
                        alt={event.title}
                        objectPosition={event.id === 'girl-child-awareness' ? 'left center' : 'center'}
                        className="h-full w-full object-cover"
                        fallbackTitle={event.title}
                      />
                    </div>
                  )}

                  <div className={hasImage ? 'p-7 sm:p-9 lg:col-span-7 flex flex-col justify-center' : ''}>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#9C6611] font-medium">
                      <span>{event.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1 text-[#647082]">
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{event.season}</span>
                      </span>
                    </div>

                    <h2 className="mt-3 font-serif text-2xl font-semibold text-[#0F2744] sm:text-3xl">
                      {event.title}
                    </h2>

                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#485466] sm:text-[15px]">
                      {event.description}
                    </p>

                    <ul className="mt-5 grid grid-cols-1 gap-2 border-t border-[#EAE3D7] pt-5 sm:grid-cols-2 md:grid-cols-3">
                      {event.highlights.map((point) => (
                        <li
                          key={point}
                          className="text-xs leading-relaxed text-[#485466]"
                        >
                          <span className="font-semibold text-[#C88A1E] mr-1.5" aria-hidden="true">
                            —
                          </span>
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
