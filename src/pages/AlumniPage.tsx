import {useState} from 'react';
import {ArrowRight, Mail, MapPin, X} from 'lucide-react';
import {
  ALUMNI_PROFILES,
  type AlumniField,
  type AlumniProfile,
  SCHOOL_INFO,
} from '../data/schoolData';

const ALUMNI_FIELDS: AlumniField[] = [
  'All',
  'Education',
  'Civil & Public Service',
  'Healthcare',
  'Engineering & Tech',
  'Agriculture & Enterprise',
];

export function AlumniPage() {
  const [activeField, setActiveField] = useState<AlumniField>('All');
  const [selectedProfile, setSelectedProfile] = useState<AlumniProfile | null>(null);

  const visibleProfiles =
    activeField === 'All'
      ? ALUMNI_PROFILES
      : ALUMNI_PROFILES.filter((profile) => profile.field === activeField);

  return (
    <div className="animate-page-enter">
      {/* Header */}
      <section className="bg-[#0F2744] text-[#FAF8F4]">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <p className="text-xs font-medium tracking-wide text-[#EED49B]">
            Alumni Showcase · Legacy Since 1935
          </p>
          <h1 className="mt-3 font-serif text-4xl font-semibold text-[#FAF8F4] sm:text-5xl">
            Celebrating Former Students &amp; Their Journeys
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#CBD5E1]">
            Over ninety years, Government Middle School Chirki has prepared students who went on to
            serve across education, public administration, healthcare, engineering, and local
            enterprise.
          </p>
        </div>
      </section>

      {/* Editorial Notice on Updatable Cards */}
      <section className="border-b border-[#E3DBCD] bg-[#FCF7EC]">
        <div className="mx-auto max-w-6xl px-5 py-5 sm:px-8">
          <p className="text-xs leading-relaxed text-[#485466] sm:text-sm">
            <strong className="font-semibold text-[#0F2744]">Showcase Directory Notice:</strong>{' '}
            The profile cards below are prepared as dignified templates ready to be updated with
            verified alumni names, graduation batches, photographs, and personal stories approved
            by the school administration.
          </p>
        </div>
      </section>

      {/* Alumni Grid */}
      <section className="py-16 sm:py-20 bg-[#FAF8F4]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-wrap items-center gap-1.5 rounded-sm bg-[#EBE5DA] p-1 w-fit">
            {ALUMNI_FIELDS.map((field) => (
              <button
                key={field}
                type="button"
                onClick={() => setActiveField(field)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeField === field
                    ? 'bg-[#0F2744] text-[#FAF8F4]'
                    : 'text-[#485466] hover:text-[#0F2744]'
                }`}
              >
                {field}
              </button>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {visibleProfiles.map((profile) => (
              <article
                key={profile.id}
                className="flex flex-col rounded-sm border border-[#E3DBCD] bg-white overflow-hidden transition-shadow duration-200 hover:shadow-sm"
              >
                {/* Clean Archival Monogram Frame ready for real photo */}
                <div className="relative flex aspect-[4/3] items-center justify-center bg-gradient-to-b from-[#FAF8F4] to-[#EDE5D7] border-b border-[#E3DBCD]">
                  <div
                    aria-hidden="true"
                    className="absolute inset-4 border border-[#C88A1E]/30 pointer-events-none"
                  />
                  <div className="flex flex-col items-center text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#C88A1E]/55 bg-[#0F2744] text-[#F8ECD1]">
                      <span className="font-serif text-xl font-semibold tracking-wide">
                        {profile.initials}
                      </span>
                    </div>
                    <span className="mt-3 text-[11px] font-medium text-[#647082]">
                      Portrait Space · Ready for Photo
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#9C6611] font-medium">
                    <span>{profile.field}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#647082]">{profile.batch}</span>
                  </div>

                  <h2 className="mt-2 font-serif text-xl font-semibold text-[#0F2744]">
                    {profile.name}
                  </h2>
                  <p className="mt-0.5 text-sm font-medium text-[#485466]">{profile.role}</p>

                  <p className="mt-3 flex items-center gap-1.5 text-xs text-[#647082]">
                    <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{profile.location}</span>
                  </p>

                  <p className="mt-4 flex-1 text-xs leading-relaxed text-[#485466] line-clamp-3">
                    {profile.story}
                  </p>

                  <button
                    type="button"
                    onClick={() => setSelectedProfile(profile)}
                    className="mt-5 inline-flex items-center gap-1.5 self-start text-xs font-semibold text-[#0F2744] hover:text-[#9C6611] transition-colors cursor-pointer"
                  >
                    <span>Read full profile</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Share Your Story CTA */}
          <div className="mt-16 rounded-sm border border-[#E3DBCD] bg-white p-8 sm:p-10">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="max-w-xl">
                <h2 className="font-serif text-2xl font-semibold text-[#0F2744] sm:text-3xl">
                  Are You a Former Student of GMS Chirki?
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#485466]">
                  We warmly invite alumni to share their graduation batch, current work, photograph,
                  and a short note of encouragement for our current Classes 1–8 students.
                </p>
              </div>
              <a
                href={`mailto:${SCHOOL_INFO.email}?subject=Alumni%20Profile%20Submission%20-%20GMS%20Chirki`}
                className="inline-flex items-center gap-2 rounded-sm bg-[#0F2744] px-5 py-3 text-sm font-semibold text-[#FAF8F4] transition-colors hover:bg-[#17365D] whitespace-nowrap shrink-0"
              >
                <Mail className="h-4 w-4 text-[#C88A1E]" aria-hidden="true" />
                <span>Submit Alumni Story</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Profile Detail Modal */}
      {selectedProfile && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="alumni-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#09192D]/70 p-4 backdrop-blur-xs"
          onClick={() => setSelectedProfile(null)}
        >
          <div
            className="w-full max-w-lg rounded-sm border border-[#E3DBCD] bg-white p-7 sm:p-8 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#9C6611]">
                  {selectedProfile.field} · {selectedProfile.batch}
                </p>
                <h2
                  id="alumni-modal-title"
                  className="mt-1 font-serif text-2xl font-semibold text-[#0F2744]"
                >
                  {selectedProfile.name}
                </h2>
                <p className="mt-0.5 text-sm font-medium text-[#485466]">{selectedProfile.role}</p>
              </div>
              <button
                type="button"
                aria-label="Close profile details"
                onClick={() => setSelectedProfile(null)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-sm text-[#485466] hover:bg-[#F2EDE4] hover:text-[#0F2744] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 flex items-center gap-1.5 text-xs text-[#647082]">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{selectedProfile.location}</span>
            </div>

            <p className="mt-5 border-t border-[#EAE3D7] pt-5 text-sm leading-relaxed text-[#485466]">
              {selectedProfile.story}
            </p>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedProfile(null)}
                className="rounded-sm bg-[#0F2744] px-4 py-2 text-xs font-semibold text-[#FAF8F4] hover:bg-[#17365D] transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
