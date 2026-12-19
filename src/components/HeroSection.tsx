import { useEffect, useState } from 'react';
import { ArrowDownRight, Mail, MessageCircle, MessageSquare, Phone } from 'lucide-react';
import {
  CONTACT_INFO,
  HERO_METRICS,
  IMAGES,
  PRIMARY_PHONE,
  buildWhatsAppUrl,
} from '../data/companyData';
import { CompanyLogo } from './CompanyLogo';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onRequestQuote: () => void;
}

const SLIDING_TITLES = [
  {
    id: 'company-and-core',
    kicker: 'Prabhu Krupa Enterprise',
    headline: 'Infrastructure Equipment Hiring & Core Engineering',
  },
  {
    id: 'heavy-lifting',
    kicker: 'Heavy Cranes & Lifting',
    headline: 'Franna, Telescopic, Crawler & Tower Crane Fleets',
  },
  {
    id: 'civil-fabrication',
    kicker: 'Civil, Manpower & Fabrication',
    headline: 'Turnkey Site Execution & Structural Steel Works',
  },
] as const;

export function HeroSection({ onRequestQuote }: HeroSectionProps) {
  const [titleIndex, setTitleIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const timer = window.setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % SLIDING_TITLES.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const activeTitle = SLIDING_TITLES[titleIndex];

  const waHref = buildWhatsAppUrl(
    PRIMARY_PHONE.waDigits,
    'Hello Prabhu Krupa Enterprise, I would like to inquire about equipment rental / project services.'
  );

  return (
    <section id="top" className="bg-[#0B192C] text-white">
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Left editorial proposition panel with logo & 3D sliding company name/title */}
        <div className="lg:col-span-6 flex flex-col justify-center px-6 sm:px-10 lg:pl-16 xl:pl-24 lg:pr-12 py-14 sm:py-18 lg:py-20">
          <div className="max-w-xl">
            {/* Company Logo + 3D Slide Company Name Lockup */}
            <div className="flex items-center gap-4 mb-7 animate-slide-3d-sweep">
              <div className="relative rounded-xl shadow-[0_10px_28px_rgba(0,0,0,0.45)] transition-transform duration-300 hover:[transform:perspective(600px)_rotateY(10deg)_rotateX(4deg)]">
                <CompanyLogo size={58} variant="dark" />
              </div>
              <div className="min-w-0">
                <p className="font-display text-xl sm:text-2xl font-bold tracking-wide text-[#E2A740] text-3d-brand leading-tight">
                  Prabhu Krupa Enterprise
                </p>
                <p className="mt-1 text-xs font-medium tracking-[0.12em] uppercase text-slate-300">
                  Mundra – Kachchh · Gujarat
                </p>
              </div>
            </div>

            {/* 3D Sliding Headline Stage */}
            <div
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              className="min-h-[150px] sm:min-h-[168px] flex flex-col justify-center"
            >
              <div key={activeTitle.id} className="animate-slide-3d-in">
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#EDC06A] mb-2.5">
                  {activeTitle.kicker}
                </p>
                <h1 className="font-display text-[clamp(2.15rem,4vw,3.45rem)] font-bold leading-[1.08] tracking-tight text-white text-3d-heading">
                  {activeTitle.headline}
                </h1>
              </div>

              {/* Subtle slide selectors */}
              <div
                className="mt-5 flex items-center gap-2"
                role="tablist"
                aria-label="Select headline slide"
              >
                {SLIDING_TITLES.map((item, idx) => {
                  const active = idx === titleIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-label={`Show slide: ${item.kicker}`}
                      onClick={() => setTitleIndex(idx)}
                      className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2A740] ${
                        active ? 'w-10 bg-[#E2A740]' : 'w-4 bg-white/25 hover:bg-white/45'
                      }`}
                    />
                  );
                })}
              </div>
            </div>

            <div className="w-16 h-0.5 bg-[#E2A740] my-6" aria-hidden="true" />

            <p className="text-base sm:text-lg leading-relaxed text-slate-200 max-w-lg">
              Heavy lifting cranes, concreting fleets, bulk construction material supply, civil
              execution, and structural fabrication built on 6 years of industrial field
              experience.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onRequestQuote}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#0B192C] bg-[#E2A740] rounded-md hover:bg-[#EDC06A] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Request Equipment Quote
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Direct priority contact strip */}
            <div className="mt-8 pt-6 border-t border-white/15">
              <p className="text-xs font-medium text-slate-400">
                Priority Desk ·{' '}
                <span className="font-mono text-white tabular-nums">{PRIMARY_PHONE.display}</span>
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#E2A740] hover:text-[#EDC06A] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  WhatsApp
                </a>
                <a
                  href={PRIMARY_PHONE.smsHref}
                  className="inline-flex items-center gap-1.5 text-slate-200 hover:text-white transition-colors whitespace-nowrap"
                >
                  <MessageSquare className="w-4 h-4" aria-hidden="true" />
                  SMS
                </a>
                <a
                  href={PRIMARY_PHONE.telHref}
                  className="inline-flex items-center gap-1.5 text-slate-200 hover:text-white transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  Call
                </a>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="inline-flex items-center gap-1.5 text-slate-200 hover:text-white transition-colors whitespace-nowrap"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  Email
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right full-bleed HD industrial plant photography (restored clean as before) */}
        <div className="lg:col-span-6 relative min-h-[320px] sm:min-h-[420px] lg:min-h-[580px] overflow-hidden bg-[#07111E]">
          <SafeImage
            src={IMAGES.heroPlant}
            alt="Illuminated modern industrial refinery and power plant facility at twilight against a deep navy sky."
            fallbackTitle="Industrial Power & Petrochemical Infrastructure"
            priority
            className="w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#0B192C]/65 via-transparent to-[#0B192C]/15 pointer-events-none"
            aria-hidden="true"
          />
        </div>
      </div>

      {/* Full-width 4-column proof strip directly below the hero split */}
      <div className="border-t border-white/10 bg-[#07111E]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
          {HERO_METRICS.map((metric) => (
            <div key={metric.label} className="py-7 sm:py-8 px-2 sm:px-6 first:pl-0 last:pr-0">
              <p className="font-display text-2xl sm:text-3xl font-bold text-[#E2A740] tabular-nums tracking-tight">
                {metric.value}
              </p>
              <p className="mt-1 text-sm text-slate-300 leading-snug">{metric.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
