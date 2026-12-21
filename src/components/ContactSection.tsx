import { useEffect, useState, type FormEvent } from 'react';
import {
  BookmarkCheck,
  CheckCircle2,
  LogIn,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquare,
  Phone,
  Send,
} from 'lucide-react';
import {
  CIVIL_MANPOWER_PHONE,
  CONTACT_INFO,
  MACHINES_CATALOG,
  MAINTENANCE_PHONE,
  PRIMARY_PHONE,
  SUPPORT_PHONE,
  buildMailtoUrl,
  buildSmsUrl,
  buildWhatsAppUrl,
  type ContactLine,
} from '../data/companyData';
import { useFirebaseAuth } from '../contexts/AuthContext';
import { saveInquiry, type DepartmentKey } from '../lib/inquiries';
import { InquiriesPanel } from './InquiriesPanel';

interface ContactSectionProps {
  preselectedService: string;
}

const MACHINE_NAMES = new Set([
  ...MACHINES_CATALOG.map((m) => m.name),
  'Heavy Cranes & Lifting Machinery',
  'Concreting & Heavy Haulage Fleet',
  'Aerial Lifts & Material Handling',
]);

const CIVIL_MANPOWER_NAMES = new Set([
  'Civil & Construction Work',
  'Project Manpower & Tools',
]);

const SERVICE_OPTIONS = [
  ...MACHINES_CATALOG.map((m) => m.name),
  'Heavy Cranes & Lifting Machinery',
  'Concreting & Heavy Haulage Fleet',
  'Aerial Lifts & Material Handling',
  'Sand & Aggregate Supply',
  'Civil & Construction Work',
  'Project Manpower & Tools',
  'Core Fabrication Services',
  'General Inquiry',
];

function getTargetLineForService(service: string): ContactLine {
  if (CIVIL_MANPOWER_NAMES.has(service)) return CIVIL_MANPOWER_PHONE;
  if (MACHINE_NAMES.has(service)) return MAINTENANCE_PHONE;
  if (service === 'General Inquiry') return SUPPORT_PHONE;
  return PRIMARY_PHONE;
}

function getDepartmentKeyForService(service: string): DepartmentKey {
  if (CIVIL_MANPOWER_NAMES.has(service)) return 'civil_manpower';
  if (MACHINE_NAMES.has(service)) return 'maintenance';
  if (service === 'General Inquiry') return 'admin_support';
  return 'primary';
}

interface FormValues {
  fullName: string;
  company: string;
  phone: string;
  email: string;
  service: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  message?: string;
}

export function ContactSection({ preselectedService }: ContactSectionProps) {
  const { user, isVerified, signingIn, signInWithGoogle } = useFirebaseAuth();

  const [values, setValues] = useState<FormValues>({
    fullName: '',
    company: '',
    phone: '',
    email: '',
    service: preselectedService || MACHINES_CATALOG[0].name,
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [savingRecord, setSavingRecord] = useState(false);
  const [savedInquiryId, setSavedInquiryId] = useState<string | null>(null);
  const [asyncError, setAsyncError] = useState<Error | null>(null);

  if (asyncError) {
    throw asyncError;
  }

  useEffect(() => {
    if (preselectedService) {
      setValues((prev) => ({ ...prev, service: preselectedService }));
      setSubmitted(false);
      setSavedInquiryId(null);
    }
  }, [preselectedService]);

  useEffect(() => {
    if (user && isVerified) {
      setValues((prev) => ({
        ...prev,
        fullName: prev.fullName || user.displayName || '',
        email: prev.email || user.email || '',
      }));
    }
  }, [user, isVerified]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    const trimmedName = values.fullName.trim();
    if (!trimmedName || trimmedName.length > 120) {
      next.fullName = 'Please enter your name (up to 120 characters).';
    }
    const trimmedPhone = values.phone.trim();
    const cleanPhone = trimmedPhone.replace(/[\s\-+()]/g, '');
    if (!cleanPhone || cleanPhone.length < 8 || trimmedPhone.length > 32) {
      next.phone = 'Please enter a valid contact number (8–32 characters).';
    }
    const trimmedEmail = values.email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail) || trimmedEmail.length > 160) {
      next.email = 'Please enter a valid email address.';
    }
    const trimmedMsg = values.message.trim();
    if (trimmedMsg.length < 10 || trimmedMsg.length > 2000) {
      next.message = 'Please share brief project details (10–2000 characters).';
    }
    return next;
  };

  const persistCurrentInquiry = async (ownerUid: string) => {
    setSavingRecord(true);
    try {
      const id = await saveInquiry({
        ownerUid,
        fullName: values.fullName,
        company: values.company,
        phone: values.phone,
        email: values.email,
        serviceName: values.service,
        department: getDepartmentKeyForService(values.service),
        message: values.message,
      });
      setSavedInquiryId(id);
    } catch (err) {
      setAsyncError(err instanceof Error ? err : new Error(String(err)));
    } finally {
      setSavingRecord(false);
    }
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
      setSavedInquiryId(null);
      if (user && isVerified) {
        await persistCurrentInquiry(user.uid);
      }
    }
  };

  const handleSignInAndSave = async () => {
    const signedInUser = await signInWithGoogle();
    if (signedInUser && signedInUser.emailVerified && !savedInquiryId) {
      await persistCurrentInquiry(signedInUser.uid);
    }
  };

  const targetLine = getTargetLineForService(values.service);
  const summaryBody = `Name: ${values.fullName}\nCompany: ${values.company || 'N/A'}\nPhone: ${values.phone}\nEmail: ${values.email}\nRequirement: ${values.service}\n\nProject Details:\n${values.message}`;

  const whatsappHref = buildWhatsAppUrl(
    targetLine.waDigits,
    `Inquiry for Prabhu Krupa Enterprise (${targetLine.label})\n\n${summaryBody}`
  );
  const smsHref = buildSmsUrl(
    targetLine.raw,
    `Inquiry (${values.service}) - ${values.fullName}, ${values.phone}. ${values.message}`
  );
  const mailtoHref = buildMailtoUrl(
    `Inquiry: ${values.service} — ${values.company || values.fullName}`,
    summaryBody
  );

  const generalWhatsApp = buildWhatsAppUrl(
    PRIMARY_PHONE.waDigits,
    'Hello Prabhu Krupa Enterprise, I would like to inquire about machinery hire or project services.'
  );

  const departmentLines: { line: ContactLine; message: string }[] = [
    {
      line: MAINTENANCE_PHONE,
      message: 'Hello Prabhu Krupa Enterprise, I need assistance with Machine & Fleet Maintenance.',
    },
    {
      line: CIVIL_MANPOWER_PHONE,
      message:
        'Hello Prabhu Krupa Enterprise, I would like to inquire about Manpower Supply & Civil Work.',
    },
    {
      line: SUPPORT_PHONE,
      message:
        'Hello Prabhu Krupa Enterprise, I would like to connect with Admin, Office & General Support.',
    },
  ];

  return (
    <section id="contact" className="bg-[#0B192C] text-white py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Contact Details & Department Numbers */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#E2A740] mb-3">
              Ready For Your Next Project
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Priority Contact Desk
            </h2>
            <div className="w-14 h-0.5 bg-[#E2A740] my-6" aria-hidden="true" />
            <p className="text-base leading-relaxed text-slate-300">
              Reach the right department directly on WhatsApp, text message, call, or email for
              prompt dispatch and quotations.
            </p>

            {/* #1 Priority Contact Block */}
            <div className="mt-8 rounded-lg border border-[#E2A740]/45 bg-[#132844] p-6">
              <p className="text-xs font-semibold tracking-[0.08em] uppercase text-[#E2A740]">
                {PRIMARY_PHONE.priority} · {PRIMARY_PHONE.label}
              </p>
              <a
                href={PRIMARY_PHONE.telHref}
                className="mt-2 block font-mono text-2xl sm:text-[1.7rem] font-semibold text-white hover:text-[#EDC06A] tabular-nums transition-colors"
              >
                {PRIMARY_PHONE.display}
              </a>

              <div className="mt-5 grid grid-cols-2 gap-2.5">
                <a
                  href={generalWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 h-11 px-4 text-sm font-semibold text-[#0B192C] bg-[#E2A740] rounded-md hover:bg-[#EDC06A] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  WhatsApp
                </a>
                <a
                  href={PRIMARY_PHONE.telHref}
                  className="inline-flex items-center justify-center gap-2 h-11 px-4 text-sm font-semibold text-white bg-white/10 border border-white/20 rounded-md hover:bg-white/20 transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  Call Now
                </a>
                <a
                  href={PRIMARY_PHONE.smsHref}
                  className="inline-flex items-center justify-center gap-2 h-11 px-4 text-sm font-medium text-white border border-white/20 rounded-md hover:bg-white/10 transition-colors whitespace-nowrap"
                >
                  <MessageSquare className="w-4 h-4" aria-hidden="true" />
                  Text / SMS
                </a>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="inline-flex items-center justify-center gap-2 h-11 px-4 text-sm font-medium text-white border border-white/20 rounded-md hover:bg-white/10 transition-colors whitespace-nowrap"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  Email
                </a>
              </div>

              <p className="mt-4 text-xs text-slate-300 break-all">
                Email:{' '}
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="text-white underline underline-offset-4 hover:text-[#E2A740]"
                >
                  {CONTACT_INFO.email}
                </a>
              </p>
            </div>

            {/* Dedicated Department Contact Lines */}
            <div className="mt-6 space-y-4">
              {departmentLines.map(({ line, message }) => (
                <div
                  key={line.raw}
                  className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-4 border-b border-white/12"
                >
                  <div>
                    <p className="text-xs font-medium text-[#E2A740]">{line.label}</p>
                    <a
                      href={line.telHref}
                      className="font-mono text-base font-medium text-white hover:text-[#E2A740] tabular-nums transition-colors"
                    >
                      {line.display}
                    </a>
                  </div>
                  <div className="flex items-center gap-4 text-xs font-medium text-slate-300">
                    <a
                      href={buildWhatsAppUrl(line.waDigits, message)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#E2A740] transition-colors whitespace-nowrap"
                    >
                      WhatsApp
                    </a>
                    <a
                      href={buildSmsUrl(line.raw, message)}
                      className="hover:text-white transition-colors whitespace-nowrap"
                    >
                      SMS
                    </a>
                    <a
                      href={line.telHref}
                      className="hover:text-white transition-colors whitespace-nowrap"
                    >
                      Call
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Address */}
            <div className="mt-7 flex items-start gap-3.5">
              <MapPin className="w-5 h-5 text-[#E2A740] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold tracking-[0.08em] uppercase text-slate-400">
                  Head Office
                </p>
                <address className="mt-1 not-italic text-sm leading-relaxed text-slate-200">
                  {CONTACT_INFO.addressLine1}
                  <br />
                  {CONTACT_INFO.addressLine2}
                  <br />
                  {CONTACT_INFO.addressLine3}
                </address>
              </div>
            </div>

            <p className="mt-7 pt-5 border-t border-white/12 text-xs text-slate-400">
              Associate Firms:{' '}
              <span className="text-slate-200 font-medium">
                {CONTACT_INFO.associateFirms.join(' · ')}
              </span>
            </p>
          </div>

          {/* Interactive Quote Form */}
          <div className="lg:col-span-7">
            <div className="rounded-lg bg-white text-[#0F172A] p-7 sm:p-10 shadow-xl">
              {submitted ? (
                <div className="py-6 text-center">
                  <CheckCircle2
                    className="w-12 h-12 text-[#166534] mx-auto"
                    aria-hidden="true"
                  />
                  <h3 className="mt-4 font-display text-2xl font-bold text-[#0B192C]">
                    Send Your Inquiry Directly
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-slate-600 max-w-md mx-auto leading-relaxed">
                    Thank you,{' '}
                    <span className="font-semibold text-[#0B192C]">{values.fullName}</span>. Your
                    inquiry for{' '}
                    <span className="font-semibold text-[#0B192C]">{values.service}</span> is
                    routed to <span className="font-semibold text-[#0B192C]">{targetLine.label}</span>{' '}
                    (<span className="font-mono font-medium text-[#0B192C] tabular-nums">{targetLine.display}</span>).
                  </p>

                  {/* Inquiry Database Save Status */}
                  <div className="mt-5 max-w-md mx-auto">
                    {savingRecord ? (
                      <p className="text-xs font-medium text-slate-600 bg-slate-100 border border-slate-200 rounded-md px-4 py-2.5">
                        Saving inquiry record to your account...
                      </p>
                    ) : savedInquiryId ? (
                      <div className="inline-flex items-center justify-center gap-2 text-xs font-semibold text-[#166534] bg-emerald-50 border border-emerald-200 rounded-md px-4 py-2.5">
                        <BookmarkCheck className="w-4 h-4" aria-hidden="true" />
                        Saved to your account · Ref{' '}
                        <span className="font-mono tabular-nums">{savedInquiryId}</span>
                      </div>
                    ) : !user ? (
                      <button
                        type="button"
                        disabled={signingIn}
                        onClick={() => void handleSignInAndSave()}
                        className="inline-flex items-center justify-center gap-2 h-10 px-4 text-xs font-semibold text-[#0B192C] bg-slate-100 border border-slate-300 rounded-md hover:bg-slate-200 transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <LogIn className="w-3.5 h-3.5" aria-hidden="true" />
                        {signingIn
                          ? 'Signing in...'
                          : 'Sign in with Google to Save & Track Inquiry'}
                      </button>
                    ) : null}
                  </div>

                  <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-md mx-auto">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 h-12 px-5 text-sm font-semibold text-[#0B192C] bg-[#E2A740] rounded-md hover:bg-[#EDC06A] transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      Send on WhatsApp
                    </a>
                    <a
                      href={smsHref}
                      className="inline-flex items-center justify-center gap-2 h-12 px-5 text-sm font-semibold text-white bg-[#0B192C] rounded-md hover:bg-[#132844] transition-colors"
                    >
                      <MessageSquare className="w-4 h-4" aria-hidden="true" />
                      Send Text / SMS
                    </a>
                    <a
                      href={targetLine.telHref}
                      className="inline-flex items-center justify-center gap-2 h-12 px-5 text-sm font-semibold text-[#0B192C] border border-slate-300 rounded-md hover:bg-slate-50 transition-colors"
                    >
                      <Phone className="w-4 h-4" aria-hidden="true" />
                      Call {targetLine.display}
                    </a>
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center justify-center gap-2 h-12 px-5 text-sm font-semibold text-[#0B192C] border border-slate-300 rounded-md hover:bg-slate-50 transition-colors"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      Send via Email
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setSavedInquiryId(null);
                      setValues({
                        fullName: user?.displayName || '',
                        company: '',
                        phone: '',
                        email: user?.email || '',
                        service: MACHINES_CATALOG[0].name,
                        message: '',
                      });
                    }}
                    className="mt-7 text-sm font-medium text-slate-500 hover:text-[#0B192C] underline underline-offset-4 cursor-pointer"
                  >
                    Submit another inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={(e) => void handleSubmit(e)} noValidate className="space-y-5">
                  <div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0B192C]">
                      Project &amp; Equipment Inquiry Form
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">
                      Automatically routed to{' '}
                      <span className="font-semibold text-[#0B192C]">{targetLine.label}</span> (
                      <span className="font-mono tabular-nums">{targetLine.display}</span>) based
                      on your selection.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="rfq-name"
                        className="block text-sm font-medium text-[#0B192C] mb-1.5"
                      >
                        Full Name <span className="text-red-700">*</span>
                      </label>
                      <input
                        id="rfq-name"
                        type="text"
                        required
                        maxLength={120}
                        value={values.fullName}
                        onChange={(e) => {
                          setValues((prev) => ({ ...prev, fullName: e.target.value }));
                          setErrors((prev) => ({ ...prev, fullName: undefined }));
                        }}
                        placeholder="Your name"
                        className="w-full h-11 px-3.5 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#0B192C]"
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-xs font-medium text-red-700">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="rfq-company"
                        className="block text-sm font-medium text-[#0B192C] mb-1.5"
                      >
                        Company / Organization
                      </label>
                      <input
                        id="rfq-company"
                        type="text"
                        maxLength={160}
                        value={values.company}
                        onChange={(e) =>
                          setValues((prev) => ({ ...prev, company: e.target.value }))
                        }
                        placeholder="Optional"
                        className="w-full h-11 px-3.5 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#0B192C]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="rfq-phone"
                        className="block text-sm font-medium text-[#0B192C] mb-1.5"
                      >
                        Phone Number <span className="text-red-700">*</span>
                      </label>
                      <input
                        id="rfq-phone"
                        type="tel"
                        required
                        maxLength={32}
                        value={values.phone}
                        onChange={(e) => {
                          setValues((prev) => ({ ...prev, phone: e.target.value }));
                          setErrors((prev) => ({ ...prev, phone: undefined }));
                        }}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full h-11 px-3.5 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#0B192C]"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs font-medium text-red-700">{errors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="rfq-email"
                        className="block text-sm font-medium text-[#0B192C] mb-1.5"
                      >
                        Email Address <span className="text-red-700">*</span>
                      </label>
                      <input
                        id="rfq-email"
                        type="email"
                        required
                        maxLength={160}
                        value={values.email}
                        onChange={(e) => {
                          setValues((prev) => ({ ...prev, email: e.target.value }));
                          setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        placeholder="name@company.com"
                        className="w-full h-11 px-3.5 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#0B192C]"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs font-medium text-red-700">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="rfq-service"
                      className="block text-sm font-medium text-[#0B192C] mb-1.5"
                    >
                      Machine or Service Required
                    </label>
                    <select
                      id="rfq-service"
                      value={values.service}
                      onChange={(e) =>
                        setValues((prev) => ({ ...prev, service: e.target.value }))
                      }
                      className="w-full h-11 px-3.5 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#0B192C]"
                    >
                      {SERVICE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="rfq-message"
                      className="block text-sm font-medium text-[#0B192C] mb-1.5"
                    >
                      Project Location &amp; Requirement Details{' '}
                      <span className="text-red-700">*</span>
                    </label>
                    <textarea
                      id="rfq-message"
                      rows={4}
                      required
                      maxLength={2000}
                      value={values.message}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, message: e.target.value }));
                        setErrors((prev) => ({ ...prev, message: undefined }));
                      }}
                      placeholder="Specify site location, equipment capacity or quantity, expected mobilization date, and duration."
                      className="w-full px-3.5 py-3 text-sm border border-slate-300 rounded-md resize-y focus:outline-none focus:border-[#0B192C]"
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs font-medium text-red-700">{errors.message}</p>
                    )}
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-1">
                    <button
                      type="submit"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-[#0B192C] rounded-md hover:bg-[#132844] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A6612] whitespace-nowrap"
                    >
                      <Send className="w-4 h-4" aria-hidden="true" />
                      {user && isVerified ? 'Save & Send Inquiry' : 'Continue to Send Inquiry'}
                    </button>
                    {user && isVerified && (
                      <span className="text-xs text-slate-500">
                        Signed in as {user.email} — inquiry will be saved to your account.
                      </span>
                    )}
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Client & Admin Inquiry Tracker */}
        <InquiriesPanel />
      </div>
    </section>
  );
}
