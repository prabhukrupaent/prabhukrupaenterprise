import { ArrowUpRight, MessageCircle, MessageSquare, Phone } from 'lucide-react';
import {
  CIVIL_MANPOWER_PHONE,
  CIVIL_WORK_POINTS,
  FABRICATION_SERVICES,
  IMAGES,
  MANPOWER_POINTS,
  SAND_AGGREGATE_POINTS,
  buildSmsUrl,
  buildWhatsAppUrl,
} from '../data/companyData';
import { SafeImage } from './SafeImage';

interface ServicesSectionProps {
  onSelectServiceForQuote: (serviceLabel: string) => void;
}

export function ServicesSection({ onSelectServiceForQuote }: ServicesSectionProps) {
  const civilMessage =
    'Hello Prabhu Krupa Enterprise, I would like to inquire about Civil & Construction Work.';
  const manpowerMessage =
    'Hello Prabhu Krupa Enterprise, I would like to inquire about Manpower Supply & Tools.';

  return (
    <section id="services" className="bg-[#F8FAFC] py-20 sm:py-28 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-24">
        {/* Sand & Aggregate Supply */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#9A6612] mb-2">
              Integrated Project Services
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B192C]">
              Sand &amp; Aggregate Supply
            </h2>
            <p className="mt-4 text-base sm:text-lg font-medium text-slate-800">
              Bulk Construction Material Supply Across All Over Kachchh
            </p>

            <dl className="mt-8 space-y-5 border-t border-slate-200 pt-7">
              {SAND_AGGREGATE_POINTS.map((item) => (
                <div key={item.title}>
                  <dt className="text-sm font-semibold text-[#0B192C]">{item.title}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-slate-600">{item.detail}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => onSelectServiceForQuote('Sand & Aggregate Supply')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B192C] hover:text-[#9A6612] underline underline-offset-4 decoration-[#C08422] transition-colors cursor-pointer"
              >
                Request bulk material supply quote
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 relative min-h-[300px] sm:min-h-[380px] rounded-lg overflow-hidden bg-slate-200">
            <SafeImage
              src={IMAGES.sandAggregate}
              alt="Neatly stockpiled golden river sand, washed crushed stone aggregate, and palletized cement sacks at an industrial construction site with a transit mixer in the background."
              fallbackTitle="Bulk River Sand & Crushed Aggregate Supply"
              className="w-full h-full object-cover object-center lg:h-full"
            />
          </div>
        </div>

        {/* Civil Construction & Manpower Supply */}
        <div className="pt-16 border-t border-slate-200">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#9A6612] mb-2">
                Turnkey Execution Capabilities
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B192C]">
                Civil Construction &amp; Manpower Supply
              </h2>
            </div>
            <p className="text-sm text-slate-600">
              Dedicated Civil &amp; Manpower Line:{' '}
              <a
                href={CIVIL_MANPOWER_PHONE.telHref}
                className="font-mono font-semibold text-[#0B192C] hover:text-[#9A6612] tabular-nums transition-colors"
              >
                {CIVIL_MANPOWER_PHONE.display}
              </a>
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            <article className="rounded-lg border border-slate-200 bg-white p-7 sm:p-9 flex flex-col">
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0B192C]">
                Civil &amp; Construction Work
              </h3>
              <dl className="mt-6 space-y-4 border-t border-slate-100 pt-6 flex-1">
                {CIVIL_WORK_POINTS.map((item) => (
                  <div key={item.label} className="text-sm leading-relaxed">
                    <dt className="font-semibold text-[#0B192C]">{item.label}</dt>
                    <dd className="mt-0.5 text-slate-600">{item.detail}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-7 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-4 text-xs font-medium">
                  <a
                    href={buildWhatsAppUrl(CIVIL_MANPOWER_PHONE.waDigits, civilMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#0B192C] hover:text-[#9A6612] transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    WhatsApp
                  </a>
                  <a
                    href={buildSmsUrl(CIVIL_MANPOWER_PHONE.raw, civilMessage)}
                    className="inline-flex items-center gap-1 text-slate-600 hover:text-[#0B192C] transition-colors whitespace-nowrap"
                  >
                    <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
                    SMS
                  </a>
                  <a
                    href={CIVIL_MANPOWER_PHONE.telHref}
                    className="inline-flex items-center gap-1 font-mono text-slate-700 hover:text-[#0B192C] tabular-nums transition-colors whitespace-nowrap"
                  >
                    <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                    {CIVIL_MANPOWER_PHONE.display}
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectServiceForQuote('Civil & Construction Work')}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#9A6612] hover:text-[#0B192C] underline-offset-4 hover:underline transition-colors cursor-pointer whitespace-nowrap"
                >
                  Quote
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>

            <article className="rounded-lg border border-slate-200 bg-white p-7 sm:p-9 flex flex-col">
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0B192C]">
                Project Manpower &amp; Tools
              </h3>
              <dl className="mt-6 space-y-4 border-t border-slate-100 pt-6 flex-1">
                {MANPOWER_POINTS.map((item) => (
                  <div key={item.label} className="text-sm leading-relaxed">
                    <dt className="font-semibold text-[#0B192C]">{item.label}</dt>
                    <dd className="mt-0.5 text-slate-600">{item.detail}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-7 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-4 text-xs font-medium">
                  <a
                    href={buildWhatsAppUrl(CIVIL_MANPOWER_PHONE.waDigits, manpowerMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#0B192C] hover:text-[#9A6612] transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    WhatsApp
                  </a>
                  <a
                    href={buildSmsUrl(CIVIL_MANPOWER_PHONE.raw, manpowerMessage)}
                    className="inline-flex items-center gap-1 text-slate-600 hover:text-[#0B192C] transition-colors whitespace-nowrap"
                  >
                    <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
                    SMS
                  </a>
                  <a
                    href={CIVIL_MANPOWER_PHONE.telHref}
                    className="inline-flex items-center gap-1 font-mono text-slate-700 hover:text-[#0B192C] tabular-nums transition-colors whitespace-nowrap"
                  >
                    <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                    {CIVIL_MANPOWER_PHONE.display}
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectServiceForQuote('Project Manpower & Tools')}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#9A6612] hover:text-[#0B192C] underline-offset-4 hover:underline transition-colors cursor-pointer whitespace-nowrap"
                >
                  Quote
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          </div>
        </div>

        {/* Core Fabrication Services */}
        <div className="pt-16 border-t border-slate-200">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#9A6612] mb-2">
                Industrial Engineering Workshop
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B192C]">
                Core Fabrication Services
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onSelectServiceForQuote('Core Fabrication Services')}
              className="self-start md:self-auto inline-flex items-center gap-2 text-sm font-semibold text-[#0B192C] hover:text-[#9A6612] underline underline-offset-4 decoration-[#C08422] transition-colors cursor-pointer whitespace-nowrap"
            >
              Request fabrication quote
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {FABRICATION_SERVICES.map((item) => (
              <article
                key={item.number}
                className="rounded-lg border border-slate-200 bg-white p-7 sm:p-8 flex flex-col gap-3"
              >
                <p className="font-mono text-xs font-semibold text-[#9A6612] tabular-nums">
                  {item.number}
                </p>
                <h3 className="font-display text-xl font-bold text-[#0B192C]">{item.title}</h3>
                <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
