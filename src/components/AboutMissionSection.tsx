import {
  IMAGES,
  MISSION_POINTS,
  USP_PILLARS,
  VISION_POINTS,
} from '../data/companyData';
import { SafeImage } from './SafeImage';

export function AboutMissionSection() {
  return (
    <section id="about" className="bg-white py-20 sm:py-28 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* About split with watermark-free HD port engineer photography */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-6 relative min-h-[300px] sm:min-h-[380px] rounded-lg overflow-hidden bg-slate-100">
            <SafeImage
              src={IMAGES.aboutEngineer}
              alt="Industrial project engineer in a white safety helmet overlooking a coastal port and construction site with cranes at golden hour."
              fallbackTitle="Mundra Port & Infrastructure Project Execution"
              className="w-full h-full object-cover object-center lg:h-full"
            />
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#9A6612] mb-3">
              Who We Are
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B192C] leading-[1.14]">
              Trusted infrastructure equipment partner for medium, large, and international
              projects.
            </h2>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-600 max-w-2xl">
              Backed by 6 years of industrial experience in Mundra and across Kachchh, Prabhu Krupa
              Enterprise delivers reliable heavy machinery, certified operators, bulk construction
              materials, and disciplined on-site execution.
            </p>

            <div className="mt-10 pt-8 border-t border-slate-200 grid grid-cols-3 gap-6">
              <div>
                <p className="font-display text-2xl sm:text-3xl font-bold text-[#9A6612] tabular-nums">
                  6+
                </p>
                <p className="mt-1 text-xs sm:text-sm font-medium text-slate-600">
                  Years Experience
                </p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl font-bold text-[#0B192C] tabular-nums">
                  100%
                </p>
                <p className="mt-1 text-xs sm:text-sm font-medium text-slate-600">
                  Safety Compliance
                </p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl font-bold text-[#0B192C] tabular-nums">
                  24/7
                </p>
                <p className="mt-1 text-xs sm:text-sm font-medium text-slate-600">
                  Site Support
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="mt-20 sm:mt-24 pt-16 border-t border-slate-200">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#9A6612] mb-2">
              Making Your Vision The Mission
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B192C]">
              Mission &amp; Vision
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            <article className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-7 sm:p-9">
              <div className="w-10 h-0.5 bg-[#C08422] mb-5" aria-hidden="true" />
              <h4 className="font-display text-xl font-bold text-[#0B192C]">Our Mission</h4>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Solve infrastructure challenges with dependable, high-performance machinery and
                responsive site service.
              </p>
              <dl className="mt-6 space-y-3 border-t border-slate-200 pt-5">
                {MISSION_POINTS.map((point) => (
                  <div key={point.label} className="flex flex-col sm:flex-row sm:gap-2 text-sm">
                    <dt className="font-semibold text-[#0B192C] shrink-0">{point.label}:</dt>
                    <dd className="text-slate-600">{point.detail}</dd>
                  </div>
                ))}
              </dl>
            </article>

            <article className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-7 sm:p-9">
              <div className="w-10 h-0.5 bg-[#0B192C] mb-5" aria-hidden="true" />
              <h4 className="font-display text-xl font-bold text-[#0B192C]">Our Vision</h4>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Grow as a premier equipment rental leader recognized for professionalism and
                skilled manpower.
              </p>
              <dl className="mt-6 space-y-3 border-t border-slate-200 pt-5">
                {VISION_POINTS.map((point) => (
                  <div key={point.label} className="flex flex-col sm:flex-row sm:gap-2 text-sm">
                    <dt className="font-semibold text-[#0B192C] shrink-0">{point.label}:</dt>
                    <dd className="text-slate-600">{point.detail}</dd>
                  </div>
                ))}
              </dl>
            </article>
          </div>
        </div>

        {/* Why Choose Us / Unique Selling Proposition */}
        <div className="mt-20 sm:mt-24 pt-16 border-t border-slate-200">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#9A6612] mb-2">
                Why Choose Us
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B192C]">
                Built for dependable project execution
              </h3>
            </div>
            <p className="text-sm text-slate-500 max-w-sm">
              Every machine and crew member is mobilized with strict maintenance and compliance
              checks.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {USP_PILLARS.map((pillar, index) => (
              <div key={pillar.id} className="pt-5 border-t border-slate-200">
                <p className="font-mono text-xs font-medium text-[#9A6612] tabular-nums mb-3">
                  0{index + 1}
                </p>
                <h4 className="font-display text-lg font-semibold text-[#0B192C]">
                  {pillar.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
