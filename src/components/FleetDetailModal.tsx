import { useEffect } from 'react';
import { ArrowRight, MessageCircle, Phone, X } from 'lucide-react';
import {
  MAINTENANCE_PHONE,
  buildWhatsAppUrl,
  type FleetHighlight,
} from '../data/companyData';
import { SafeImage } from './SafeImage';

interface FleetDetailModalProps {
  fleet: FleetHighlight | null;
  onClose: () => void;
  onInquire: (serviceLabel: string) => void;
}

export function FleetDetailModal({ fleet, onClose, onInquire }: FleetDetailModalProps) {
  useEffect(() => {
    if (!fleet) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [fleet, onClose]);

  if (!fleet) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#07111E]/75 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="fleet-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-lg bg-white border border-slate-200 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[16/9] bg-slate-100 overflow-hidden">
          <SafeImage
            src={fleet.imagePath}
            alt={fleet.imageAlt}
            fallbackTitle={fleet.title}
            className="w-full h-full object-cover object-center"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close fleet details"
            className="absolute top-4 right-4 w-10 h-10 rounded-md bg-[#0B192C]/85 text-white hover:bg-[#0B192C] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <p className="text-xs font-semibold tracking-[0.1em] uppercase text-[#9A6612]">
            {fleet.categoryLabel}
          </p>
          <h3
            id="fleet-modal-title"
            className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#0B192C]"
          >
            {fleet.title}
          </h3>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
            {fleet.summary}
          </p>

          <div className="mt-6 pt-6 border-t border-slate-200">
            <h4 className="text-xs font-semibold tracking-[0.08em] uppercase text-slate-500 mb-4">
              Available Units
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {fleet.equipmentList.map((item) => (
                <div key={item.name} className="rounded-md bg-[#F8FAFC] border border-slate-200 p-4">
                  <p className="text-sm font-semibold text-[#0B192C]">{item.name}</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <h4 className="text-xs font-semibold tracking-[0.08em] uppercase text-slate-500 mb-2">
                Key OEM Brands
              </h4>
              <p className="text-sm font-medium text-[#0B192C]">
                {fleet.oemBrands.join(' · ')}
              </p>
            </div>
            <div>
              <h4 className="text-xs font-semibold tracking-[0.08em] uppercase text-slate-500 mb-2">
                Typical Site Applications
              </h4>
              <ul className="space-y-1 text-sm text-slate-600">
                {fleet.applications.map((app) => (
                  <li key={app}>{app}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="text-xs text-slate-600">
              <p className="font-semibold text-[#0B192C]">Machine &amp; Fleet Maintenance</p>
              <div className="mt-1 flex items-center gap-4">
                <a
                  href={MAINTENANCE_PHONE.telHref}
                  className="inline-flex items-center gap-1 font-mono font-medium text-[#9A6612] hover:text-[#0B192C] tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                  {MAINTENANCE_PHONE.display}
                </a>
                <a
                  href={buildWhatsAppUrl(
                    MAINTENANCE_PHONE.waDigits,
                    `Hello, I have a fleet / maintenance inquiry regarding ${fleet.categoryLabel}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#0B192C] hover:text-[#9A6612]"
                >
                  <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  WhatsApp
                </a>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 text-sm font-medium text-slate-700 border border-slate-300 rounded-md hover:bg-slate-50 transition-colors cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  onInquire(fleet.categoryLabel);
                  onClose();
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0B192C] rounded-md hover:bg-[#132844] transition-colors cursor-pointer"
              >
                Inquire for This Fleet
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
