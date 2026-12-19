import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  MessageCircle,
  MessageSquare,
  Phone,
  Search,
  X,
} from 'lucide-react';
import {
  FLEET_HIGHLIGHTS,
  MACHINES_CATALOG,
  MAINTENANCE_PHONE,
  buildSmsUrl,
  buildWhatsAppUrl,
  type FleetHighlight,
  type MachineCategoryKey,
} from '../data/companyData';
import { SafeImage } from './SafeImage';
import { FleetDetailModal } from './FleetDetailModal';

interface FleetSectionProps {
  onSelectServiceForQuote: (serviceLabel: string) => void;
}

type MachineFilter = 'all' | MachineCategoryKey;

const MACHINE_TABS: { key: MachineFilter; label: string }[] = [
  { key: 'all', label: `All (${MACHINES_CATALOG.length})` },
  { key: 'cranes', label: 'Cranes & Lifting' },
  { key: 'aerial', label: 'Aerial & Yard' },
  { key: 'concrete', label: 'Concrete & Earth' },
  { key: 'haulage', label: 'Heavy Haulage' },
  { key: 'transport', label: 'Staff & Labour' },
];

export function FleetSection({ onSelectServiceForQuote }: FleetSectionProps) {
  const [activeFilter, setActiveFilter] = useState<MachineFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFleet, setSelectedFleet] = useState<FleetHighlight | null>(null);

  const filteredMachines = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MACHINES_CATALOG.filter((machine) => {
      const matchesCategory = activeFilter === 'all' || machine.filterKey === activeFilter;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        machine.name.toLowerCase().includes(q) ||
        machine.category.toLowerCase().includes(q) ||
        machine.oemBrands.toLowerCase().includes(q) ||
        machine.description.toLowerCase().includes(q) ||
        machine.idealFor.toLowerCase().includes(q)
      );
    });
  }, [activeFilter, searchQuery]);

  return (
    <section id="fleet" className="bg-white py-20 sm:py-28 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Visual Division Gallery */}
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#9A6612] mb-2">
            Equipment &amp; Machinery Fleet
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B192C]">
            Heavy Machinery &amp; Transport Fleet
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Explore our core fleet divisions below, followed by every individual machine and
            vehicle available for hire and maintenance.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {FLEET_HIGHLIGHTS.map((fleet) => (
            <article
              key={fleet.id}
              className="group flex flex-col rounded-lg border border-slate-200 bg-white overflow-hidden transition-shadow duration-200 hover:shadow-md"
            >
              <button
                type="button"
                onClick={() => setSelectedFleet(fleet)}
                className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#9A6612]"
              >
                <SafeImage
                  src={fleet.imagePath}
                  alt={fleet.imageAlt}
                  fallbackTitle={fleet.title}
                  className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </button>

              <div className="p-6 flex flex-col flex-1">
                <p className="text-xs font-medium text-[#9A6612]">
                  {fleet.oemBrands.join(' · ')}
                </p>
                <h3 className="mt-2 font-display text-xl font-bold text-[#0B192C] leading-snug">
                  {fleet.categoryLabel}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 flex-1">
                  {fleet.summary}
                </p>

                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => setSelectedFleet(fleet)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B192C] hover:text-[#9A6612] transition-colors cursor-pointer"
                  >
                    Division details
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectServiceForQuote(fleet.categoryLabel)}
                    className="text-sm font-medium text-slate-600 hover:text-[#0B192C] underline-offset-4 hover:underline transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Get quote
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Complete One-by-One Machine Listing */}
        <div id="all-machines" className="mt-20 sm:mt-24 pt-16 border-t border-slate-200">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#9A6612] mb-2">
                Complete Equipment Catalog
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B192C]">
                All 20 Machines &amp; Vehicles — One by One
              </h3>
              <p className="mt-2 text-sm sm:text-base text-slate-600">
                Dedicated Machine &amp; Fleet Maintenance desk:{' '}
                <a
                  href={MAINTENANCE_PHONE.telHref}
                  className="font-mono font-semibold text-[#0B192C] hover:text-[#9A6612] tabular-nums transition-colors"
                >
                  {MAINTENANCE_PHONE.display}
                </a>
                . Reach us directly on WhatsApp, SMS, or call for any machine below.
              </p>
            </div>

            <div className="relative w-full lg:w-80 shrink-0">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search machine or brand..."
                aria-label="Search all machines"
                className="w-full h-11 pl-10 pr-9 text-sm text-[#0B192C] bg-[#F8FAFC] border border-slate-300 rounded-md placeholder:text-slate-400 focus:outline-none focus:border-[#0B192C] focus:bg-white transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Interactive category filter bar */}
          <div
            role="tablist"
            aria-label="Filter machines by category"
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-100 rounded-lg mb-8 w-fit max-w-full"
          >
            {MACHINE_TABS.map((tab) => {
              const active = activeFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(tab.key)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#9A6612] ${
                    active
                      ? 'bg-[#0B192C] text-white shadow-xs'
                      : 'text-slate-600 hover:text-[#0B192C]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Uniform 20-Card Studio Grid */}
          {filteredMachines.length === 0 ? (
            <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] py-12 px-6 text-center text-sm text-slate-600">
              No machine matched &ldquo;{searchQuery}&rdquo;. Try clearing your search or choosing
              another category.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredMachines.map((machine) => {
                const inquiryText = `Hello Prabhu Krupa Enterprise (Machine & Fleet Maintenance), I would like to inquire about: ${machine.name} (${machine.oemBrands}).`;
                return (
                  <article
                    key={machine.id}
                    className="flex flex-col rounded-lg border border-slate-200 bg-[#F8FAFC] overflow-hidden transition-colors hover:bg-white hover:border-slate-300"
                  >
                    <div className="aspect-[4/3] w-full bg-white border-b border-slate-200 flex items-center justify-center p-4">
                      <SafeImage
                        src={machine.imagePath!}
                        alt={`${machine.name} — ${machine.oemBrands}`}
                        fallbackTitle={machine.name}
                        className="w-full h-full object-contain object-center"
                      />
                    </div>

                    <div className="p-6 flex flex-col flex-1">
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="font-mono text-xs font-semibold text-[#9A6612] tabular-nums">
                          {machine.number}
                        </span>
                        <span className="text-xs font-medium text-slate-500 truncate">
                          {machine.category}
                        </span>
                      </div>

                      <h4 className="mt-2.5 font-display text-lg font-bold text-[#0B192C] leading-snug">
                        {machine.name}
                      </h4>

                      <p className="mt-1 text-xs font-medium text-[#9A6612]">
                        {machine.oemBrands}
                      </p>

                      <p className="mt-3 text-sm leading-relaxed text-slate-600 flex-1">
                        {machine.description}
                      </p>

                      <p className="mt-3 text-xs leading-relaxed text-slate-500">
                        <span className="font-semibold text-slate-700">Best for:</span>{' '}
                        {machine.idealFor}
                      </p>

                      {/* Direct Machine & Fleet Maintenance contact actions */}
                      <div className="mt-5 pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-3">
                          <a
                            href={buildWhatsAppUrl(MAINTENANCE_PHONE.waDigits, inquiryText)}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`WhatsApp Fleet Maintenance about ${machine.name}`}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B192C] hover:text-[#9A6612] transition-colors whitespace-nowrap"
                          >
                            <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                            WhatsApp
                          </a>
                          <a
                            href={buildSmsUrl(MAINTENANCE_PHONE.raw, inquiryText)}
                            aria-label={`Text message Fleet Maintenance about ${machine.name}`}
                            className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-[#0B192C] transition-colors whitespace-nowrap"
                          >
                            <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
                            SMS
                          </a>
                          <a
                            href={MAINTENANCE_PHONE.telHref}
                            aria-label={`Call Fleet Maintenance about ${machine.name}`}
                            className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-[#0B192C] transition-colors whitespace-nowrap"
                          >
                            <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                            Call
                          </a>
                        </div>

                        <button
                          type="button"
                          onClick={() => onSelectServiceForQuote(machine.name)}
                          className="text-xs font-semibold text-[#9A6612] hover:text-[#0B192C] underline-offset-4 hover:underline transition-colors whitespace-nowrap cursor-pointer"
                        >
                          Quote
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <FleetDetailModal
        fleet={selectedFleet}
        onClose={() => setSelectedFleet(null)}
        onInquire={onSelectServiceForQuote}
      />
    </section>
  );
}
