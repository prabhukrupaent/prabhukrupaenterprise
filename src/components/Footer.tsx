import { FileDown } from 'lucide-react';
import {
  COMPANY_PROFILE_PDF_URL,
  CONTACT_INFO,
  buildWhatsAppUrl,
} from '../data/companyData';
import { CompanyLogo } from './CompanyLogo';

export function Footer() {
  const year = new Date().getFullYear();
  const primary = CONTACT_INFO.phones[0];

  return (
    <footer className="bg-[#07111E] text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-12 flex flex-col gap-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="flex items-center gap-3.5">
            <CompanyLogo size={40} variant="dark" />
            <div>
              <p className="font-display text-lg font-bold text-white tracking-tight">
                {CONTACT_INFO.companyName}
              </p>
              <p className="mt-0.5 text-xs text-slate-400">
                Mundra – 370435, Kachchh · Associate Firms:{' '}
                {CONTACT_INFO.associateFirms.join(' · ')}
              </p>
            </div>
          </div>

          <nav
            aria-label="Footer"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-300"
          >
            <a href="#about" className="hover:text-white transition-colors whitespace-nowrap">
              About
            </a>
            <a href="#fleet" className="hover:text-white transition-colors whitespace-nowrap">
              Fleet
            </a>
            <a href="#services" className="hover:text-white transition-colors whitespace-nowrap">
              Services
            </a>
            <a href="#contact" className="hover:text-white transition-colors whitespace-nowrap">
              Contact
            </a>
            <a
              href={COMPANY_PROFILE_PDF_URL}
              download="Prabhu_Krupa_Enterprise_Company_Profile.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#E2A740] hover:text-[#EDC06A] transition-colors whitespace-nowrap"
            >
              <FileDown className="w-3.5 h-3.5" aria-hidden="true" />
              Company Profile PDF
            </a>
          </nav>
        </div>

        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-slate-400">
          <p>
            &copy; {year} {CONTACT_INFO.companyName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <a
              href={primary.telHref}
              className="font-mono text-white hover:text-[#E2A740] tabular-nums transition-colors"
            >
              {primary.display}
            </a>
            <a
              href={buildWhatsAppUrl(
                primary.waDigits,
                'Hello Prabhu Krupa Enterprise, I would like to inquire.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#E2A740] transition-colors"
            >
              WhatsApp
            </a>
            <a href={primary.smsHref} className="hover:text-white transition-colors">
              SMS
            </a>
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="hover:text-white transition-colors"
            >
              {CONTACT_INFO.email}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
