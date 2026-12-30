import {useState} from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {AlertCircle, CheckCircle2, GraduationCap, Users} from 'lucide-react';
import {
  CLASS_ENROLLMENT,
  ENROLLMENT_TOTALS,
  FACULTY_STATS,
  SCHOOL_INFO,
  SOCIAL_CATEGORIES,
} from '../data/schoolData';

const CATEGORY_COLORS = ['#0F2744', '#C88A1E', '#3B6699', '#8A9BB0'];

type EnrollmentChartMode = 'gender' | 'total';

export function AcademicsPage() {
  const [chartMode, setChartMode] = useState<EnrollmentChartMode>('gender');

  return (
    <div className="animate-page-enter">
      {/* Page Header */}
      <section className="bg-[#0F2744] text-[#FAF8F4]">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <p className="text-xs font-medium tracking-wide text-[#EED49B]">
            Academics &amp; School Data · Session {SCHOOL_INFO.session}
          </p>
          <h1 className="mt-3 font-serif text-4xl font-semibold text-[#FAF8F4] sm:text-5xl">
            Enrollment, Demographics &amp; Faculty Record
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#CBD5E1]">
            Structured institutional figures sourced from UDISE+ for Session {SCHOOL_INFO.session},
            presented transparently for school governance, parents, and educational review.
          </p>
        </div>
      </section>

      {/* Key Metrics Strip */}
      <section className="border-b border-[#E3DBCD] bg-white">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-2 divide-y divide-[#E3DBCD] sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            <div className="py-7 pr-4 sm:px-6 lg:pl-0">
              <p className="font-serif text-3xl font-semibold text-[#0F2744] tabular-nums">
                {ENROLLMENT_TOTALS.total}
              </p>
              <p className="mt-1 text-xs font-semibold text-[#9C6611]">Total Students</p>
              <p className="mt-0.5 text-xs text-[#647082]">
                Primary: {ENROLLMENT_TOTALS.primaryTotal} · Upper Primary:{' '}
                {ENROLLMENT_TOTALS.upperPrimaryTotal}
              </p>
            </div>
            <div className="py-7 pl-4 sm:px-6">
              <p className="font-serif text-3xl font-semibold text-[#0F2744] tabular-nums">
                {ENROLLMENT_TOTALS.boys}
                <span className="mx-2 text-lg font-normal text-[#94A3B8]">/</span>
                {ENROLLMENT_TOTALS.girls}
              </p>
              <p className="mt-1 text-xs font-semibold text-[#9C6611]">Boys / Girls</p>
              <p className="mt-0.5 text-xs text-[#647082]">
                Girls make up 53.8% of enrollment
              </p>
            </div>
            <div className="py-7 pr-4 sm:px-6">
              <p className="font-serif text-3xl font-semibold text-[#0F2744] tabular-nums">
                {ENROLLMENT_TOTALS.girlsPerHundredBoys}
              </p>
              <p className="mt-1 text-xs font-semibold text-[#9C6611]">Gender Ratio</p>
              <p className="mt-0.5 text-xs text-[#647082]">Girls per 100 boys enrolled</p>
            </div>
            <div className="py-7 pl-4 sm:px-6 lg:pr-0">
              <p className="font-serif text-3xl font-semibold text-[#0F2744] tabular-nums">
                {FACULTY_STATS.totalTeachers}
              </p>
              <p className="mt-1 text-xs font-semibold text-[#9C6611]">Active Teachers</p>
              <p className="mt-0.5 text-xs text-[#647082]">
                {FACULTY_STATS.regular} Regular · {FACULTY_STATS.contractPara} Contract/Para
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Class-wise Enrollment Chart & Table */}
      <section className="py-16 sm:py-20 bg-[#FAF8F4]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#9C6611]">
                01. Class-wise Distribution
              </p>
              <h2 className="mt-1.5 font-serif text-3xl font-semibold text-[#0F2744]">
                Enrollment Across Classes 1 to 8
              </h2>
            </div>

            <div className="inline-flex items-center gap-1 self-start rounded-sm bg-[#EBE5DA] p-1 sm:self-auto">
              <button
                type="button"
                onClick={() => setChartMode('gender')}
                className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap cursor-pointer ${
                  chartMode === 'gender'
                    ? 'bg-white text-[#0F2744] shadow-xs'
                    : 'text-[#485466] hover:text-[#0F2744]'
                }`}
              >
                Boys vs Girls
              </button>
              <button
                type="button"
                onClick={() => setChartMode('total')}
                className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap cursor-pointer ${
                  chartMode === 'total'
                    ? 'bg-white text-[#0F2744] shadow-xs'
                    : 'text-[#485466] hover:text-[#0F2744]'
                }`}
              >
                Total per Class
              </button>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Bar Chart */}
            <div className="rounded-sm border border-[#E3DBCD] bg-white p-5 sm:p-6 lg:col-span-7">
              <div className="h-[340px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={CLASS_ENROLLMENT}
                    margin={{top: 10, right: 16, left: -12, bottom: 0}}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#E8E1D5" vertical={false} />
                    <XAxis
                      dataKey="shortLabel"
                      tick={{fill: '#485466', fontSize: 12}}
                      axisLine={{stroke: '#E3DBCD'}}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{fill: '#485466', fontSize: 12}}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#FFFFFF',
                        borderColor: '#E3DBCD',
                        borderRadius: '2px',
                        fontSize: '12px',
                        color: '#0F2744',
                      }}
                      labelFormatter={(label) => {
                        const match = CLASS_ENROLLMENT.find((c) => c.shortLabel === label);
                        return match ? `${match.grade} (${match.stage})` : String(label);
                      }}
                    />
                    <Legend wrapperStyle={{fontSize: '12px', paddingTop: '12px'}} />
                    {chartMode === 'gender' ? (
                      <>
                        <Bar dataKey="boys" name="Boys" fill="#0F2744" radius={[2, 2, 0, 0]} />
                        <Bar dataKey="girls" name="Girls" fill="#C88A1E" radius={[2, 2, 0, 0]} />
                      </>
                    ) : (
                      <Bar
                        dataKey="total"
                        name="Total Students"
                        fill="#17365D"
                        radius={[2, 2, 0, 0]}
                      />
                    )}
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <p className="mt-4 text-xs text-[#647082]">
                Upper primary classes (Classes 6–8) represent 84.1% of total enrollment (275 of
                327 students), with Class 8 being the largest cohort (126 students).
              </p>
            </div>

            {/* Data Table */}
            <div className="overflow-x-auto rounded-sm border border-[#E3DBCD] bg-white lg:col-span-5">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-[#E3DBCD] bg-[#FAF8F4] text-xs font-semibold text-[#0F2744]">
                  <tr>
                    <th className="px-5 py-3.5">Class</th>
                    <th className="px-4 py-3.5 text-right">Boys</th>
                    <th className="px-4 py-3.5 text-right">Girls</th>
                    <th className="px-5 py-3.5 text-right">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EAE3D7]">
                  {CLASS_ENROLLMENT.map((row) => (
                    <tr key={row.grade} className="hover:bg-[#FCFBF8] transition-colors">
                      <td className="px-5 py-3 font-medium text-[#0F2744]">{row.grade}</td>
                      <td className="px-4 py-3 text-right font-mono text-xs text-[#485466] tabular-nums">
                        {row.boys}
                      </td>
                      <td className="px-4 py-3 text-right font-mono text-xs text-[#485466] tabular-nums">
                        {row.girls}
                      </td>
                      <td className="px-5 py-3 text-right font-mono text-xs font-medium text-[#0F2744] tabular-nums">
                        {row.total}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="border-t-2 border-[#0F2744]/20 bg-[#F5F1EA] font-semibold text-[#0F2744]">
                  <tr>
                    <td className="px-5 py-3.5">Total</td>
                    <td className="px-4 py-3.5 text-right font-mono text-xs tabular-nums">
                      {ENROLLMENT_TOTALS.boys}
                    </td>
                    <td className="px-4 py-3.5 text-right font-mono text-xs tabular-nums">
                      {ENROLLMENT_TOTALS.girls}
                    </td>
                    <td className="px-5 py-3.5 text-right font-mono text-xs tabular-nums">
                      {ENROLLMENT_TOTALS.total}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Social Category Breakdown */}
      <section className="border-y border-[#E3DBCD] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#9C6611]">
              02. Social Composition
            </p>
            <h2 className="mt-1.5 font-serif text-3xl font-semibold text-[#0F2744]">
              Category-wise Student Breakdown
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-5">
              <div className="h-[290px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={SOCIAL_CATEGORIES}
                      dataKey="total"
                      nameKey="category"
                      cx="50%"
                      cy="50%"
                      innerRadius={68}
                      outerRadius={105}
                      paddingAngle={2}
                    >
                      {SOCIAL_CATEGORIES.map((entry, idx) => (
                        <Cell
                          key={entry.category}
                          fill={CATEGORY_COLORS[idx % CATEGORY_COLORS.length]}
                        />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(value, _name, item) => {
                        const row = item?.payload as {fullName?: string; displayPercent?: string};
                        return [`${value} students (${row?.displayPercent ?? ''})`, row?.fullName ?? ''];
                      }}
                      contentStyle={{
                        backgroundColor: '#FFFFFF',
                        borderColor: '#E3DBCD',
                        borderRadius: '2px',
                        fontSize: '12px',
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-2 flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs text-[#485466]">
                {SOCIAL_CATEGORIES.map((item, idx) => (
                  <span key={item.category} className="inline-flex items-center gap-1.5">
                    <span
                      className="inline-block h-2.5 w-2.5 rounded-[1px]"
                      style={{backgroundColor: CATEGORY_COLORS[idx % CATEGORY_COLORS.length]}}
                      aria-hidden="true"
                    />
                    <span>
                      {item.category} ({item.displayPercent})
                    </span>
                  </span>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto rounded-sm border border-[#E3DBCD] bg-[#FAF8F4] lg:col-span-7">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-[#E3DBCD] bg-[#F2EDE4] text-xs font-semibold text-[#0F2744]">
                  <tr>
                    <th className="px-5 py-3.5">Social Category</th>
                    <th className="px-4 py-3.5 text-right">Boys</th>
                    <th className="px-4 py-3.5 text-right">Girls</th>
                    <th className="px-4 py-3.5 text-right">Total</th>
                    <th className="px-5 py-3.5 text-right">Share</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E3DBCD] bg-white">
                  {SOCIAL_CATEGORIES.map((row) => (
                    <tr key={row.category}>
                      <td className="px-5 py-3.5">
                        <span className="font-semibold text-[#0F2744]">{row.category}</span>
                        <span className="ml-2 text-xs text-[#647082] hidden sm:inline">
                          {row.fullName}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-right font-mono text-xs text-[#485466] tabular-nums">
                        {row.boys}
                      </td>
                      <td className="px-4 py-3.5 text-right font-mono text-xs text-[#485466] tabular-nums">
                        {row.girls}
                      </td>
                      <td className="px-4 py-3.5 text-right font-mono text-xs font-medium text-[#0F2744] tabular-nums">
                        {row.total}
                      </td>
                      <td className="px-5 py-3.5 text-right font-mono text-xs text-[#9C6611] tabular-nums">
                        {row.displayPercent}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="border-t-2 border-[#0F2744]/20 bg-[#F5F1EA] font-semibold text-[#0F2744]">
                  <tr>
                    <td className="px-5 py-3.5">All Categories</td>
                    <td className="px-4 py-3.5 text-right font-mono text-xs tabular-nums">
                      {ENROLLMENT_TOTALS.boys}
                    </td>
                    <td className="px-4 py-3.5 text-right font-mono text-xs tabular-nums">
                      {ENROLLMENT_TOTALS.girls}
                    </td>
                    <td className="px-4 py-3.5 text-right font-mono text-xs tabular-nums">
                      {ENROLLMENT_TOTALS.total}
                    </td>
                    <td className="px-5 py-3.5 text-right font-mono text-xs tabular-nums">100%</td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Faculty Details & RTE Benchmarks */}
      <section className="py-16 sm:py-20 bg-[#FAF8F4]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#9C6611]">
              03. Faculty &amp; Benchmark Notes
            </p>
            <h2 className="mt-1.5 font-serif text-3xl font-semibold text-[#0F2744]">
              Teaching Staff &amp; Transparent RTE Assessment
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* Faculty Summary */}
            <div className="rounded-sm border border-[#E3DBCD] bg-white p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <Users className="h-5 w-5 text-[#0F2744]" aria-hidden="true" />
                <h3 className="font-serif text-2xl font-semibold text-[#0F2744]">
                  Faculty Profile ({FACULTY_STATS.totalTeachers} Teachers)
                </h3>
              </div>

              <dl className="mt-6 divide-y divide-[#EAE3D7] border-t border-b border-[#EAE3D7] text-sm">
                <div className="flex items-center justify-between py-3.5">
                  <dt className="text-[#485466]">Total Active Teachers</dt>
                  <dd className="font-mono font-semibold text-[#0F2744] tabular-nums">
                    {FACULTY_STATS.totalTeachers}
                  </dd>
                </div>
                <div className="flex items-center justify-between py-3.5">
                  <dt className="text-[#485466]">Gender Breakdown</dt>
                  <dd className="font-medium text-[#0F2744] tabular-nums">
                    {FACULTY_STATS.male} Male · {FACULTY_STATS.female} Female
                  </dd>
                </div>
                <div className="flex items-center justify-between py-3.5">
                  <dt className="text-[#485466]">Appointment Type</dt>
                  <dd className="font-medium text-[#0F2744] tabular-nums">
                    {FACULTY_STATS.regular} Regular · {FACULTY_STATS.contractPara} Contract / Para
                  </dd>
                </div>
                <div className="flex items-center justify-between py-3.5">
                  <dt className="text-[#485466]">Computer-Trained Teachers</dt>
                  <dd className="font-mono font-semibold text-[#9C6611] tabular-nums">
                    {FACULTY_STATS.computerTrained}
                  </dd>
                </div>
              </dl>

              <p className="mt-5 text-xs leading-relaxed text-[#647082]">
                Data note: With an active ICT computer lab on campus, expanding computer-literacy
                training for faculty represents a meaningful opportunity alongside new regular
                teacher postings.
              </p>
            </div>

            {/* RTE Benchmarks */}
            <div className="rounded-sm border border-[#E3DBCD] bg-white p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <GraduationCap className="h-5 w-5 text-[#0F2744]" aria-hidden="true" />
                <h3 className="font-serif text-2xl font-semibold text-[#0F2744]">
                  RTE Benchmark Comparison
                </h3>
              </div>

              <div className="mt-6 space-y-6">
                {/* PTR Metric */}
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-sm font-semibold text-[#0F2744]">
                      Pupil-Teacher Ratio (PTR)
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#9C6611]">
                      <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Priority Gap · 82:1 vs 30:1 Target</span>
                    </span>
                  </div>
                  <div className="mt-2.5 space-y-2">
                    <div className="flex items-center gap-3 text-xs">
                      <span className="w-24 text-[#647082] shrink-0">Current PTR</span>
                      <div className="h-2.5 flex-1 rounded-xs bg-[#F2EDE4]">
                        <div
                          className="h-full rounded-xs bg-[#C88A1E]"
                          style={{width: '100%'}}
                        />
                      </div>
                      <span className="w-10 text-right font-mono font-medium text-[#0F2744] tabular-nums">
                        82:1
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-xs">
                      <span className="w-24 text-[#647082] shrink-0">RTE Target</span>
                      <div className="h-2.5 flex-1 rounded-xs bg-[#F2EDE4]">
                        <div
                          className="h-full rounded-xs bg-[#0F2744]"
                          style={{width: '36.6%'}}
                        />
                      </div>
                      <span className="w-10 text-right font-mono font-medium text-[#0F2744] tabular-nums">
                        30:1
                      </span>
                    </div>
                  </div>
                </div>

                {/* Classroom Spacing */}
                <div className="border-t border-[#EAE3D7] pt-5">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-sm font-semibold text-[#0F2744]">
                      Students per Classroom (SCR)
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#166534]">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Spacious · ~33 per room</span>
                    </span>
                  </div>
                  <div className="mt-2.5 space-y-2">
                    <div className="flex items-center gap-3 text-xs">
                      <span className="w-24 text-[#647082] shrink-0">Actual Ratio</span>
                      <div className="h-2.5 flex-1 rounded-xs bg-[#F2EDE4]">
                        <div
                          className="h-full rounded-xs bg-[#0F2744]"
                          style={{width: '66%'}}
                        />
                      </div>
                      <span className="w-14 text-right font-mono font-medium text-[#0F2744] tabular-nums">
                        ~33:1
                      </span>
                    </div>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-[#647082]">
                    With {FACULTY_STATS.classroomsTotal} classrooms accommodating{' '}
                    {ENROLLMENT_TOTALS.total} students (~32.7 students per room), physical
                    classroom capacity remains comfortable even while additional faculty support is
                    sought to meet the RTE 30:1 pupil-teacher norm.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
