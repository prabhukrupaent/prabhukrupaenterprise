import { useEffect, useState } from 'react';
import {
  collection,
  limit,
  onSnapshot,
  query,
  where,
} from 'firebase/firestore';
import { LogIn, LogOut, Trash2, CheckCircle2, Clock } from 'lucide-react';
import { useFirebaseAuth } from '../contexts/AuthContext';
import { OperationType, db, handleFirestoreError } from '../lib/firebase';
import {
  deleteInquiryRecord,
  updateInquiryStatus,
  type DepartmentKey,
  type InquiryRecord,
  type InquiryStatus,
} from '../lib/inquiries';

const DEPARTMENT_LABELS: Record<DepartmentKey, string> = {
  primary: 'Primary Desk & Quotes (+91 99133 58173)',
  maintenance: 'Machine & Fleet Maintenance (+91 63558 10658)',
  civil_manpower: 'Manpower Supply & Civil Work (+91 78638 52639)',
  admin_support: 'Admin, Office & General Support (+91 99133 58720)',
};

const STATUS_LABELS: Record<InquiryStatus, string> = {
  new: 'New',
  reviewed: 'Reviewed',
  quoted: 'Quoted',
  closed: 'Closed',
};

const STATUS_STYLES: Record<InquiryStatus, string> = {
  new: 'bg-[#E2A740]/15 text-[#EDC06A] border-[#E2A740]/40',
  reviewed: 'bg-sky-500/15 text-sky-200 border-sky-400/35',
  quoted: 'bg-emerald-500/15 text-emerald-200 border-emerald-400/35',
  closed: 'bg-slate-500/20 text-slate-300 border-slate-400/30',
};

const ALL_STATUSES: InquiryStatus[] = ['new', 'reviewed', 'quoted', 'closed'];

function formatTimestamp(ts: InquiryRecord['createdAt']): string {
  if (!ts) return 'Just now';
  try {
    return ts.toDate().toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return 'Recent';
  }
}

export function InquiriesPanel() {
  const {
    user,
    authReady,
    isVerified,
    isAdmin,
    signingIn,
    authError,
    signInWithGoogle,
    signOutUser,
  } = useFirebaseAuth();

  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);
  const [loadingList, setLoadingList] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [asyncError, setAsyncError] = useState<Error | null>(null);

  if (asyncError) {
    throw asyncError;
  }

  useEffect(() => {
    if (!authReady || !user || !isVerified) {
      setInquiries([]);
      setLoadingList(false);
      return;
    }

    setLoadingList(true);
    const path = 'inquiries';
    const q = isAdmin
      ? query(collection(db, path), limit(50))
      : query(collection(db, path), where('ownerUid', '==', user.uid), limit(50));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const rows: InquiryRecord[] = snapshot.docs.map((docSnap) => {
          const data = docSnap.data();
          return {
            id: String(data.id ?? docSnap.id),
            ownerUid: String(data.ownerUid ?? ''),
            fullName: String(data.fullName ?? ''),
            company: String(data.company ?? ''),
            phone: String(data.phone ?? ''),
            email: String(data.email ?? ''),
            serviceName: String(data.serviceName ?? ''),
            department: (data.department as DepartmentKey) || 'primary',
            message: String(data.message ?? ''),
            status: (data.status as InquiryStatus) || 'new',
            createdAt: data.createdAt ?? null,
            updatedAt: data.updatedAt ?? null,
          };
        });

        rows.sort((a, b) => {
          const timeA = a.createdAt ? a.createdAt.toMillis() : Number.MAX_SAFE_INTEGER;
          const timeB = b.createdAt ? b.createdAt.toMillis() : Number.MAX_SAFE_INTEGER;
          return timeB - timeA;
        });

        setInquiries(rows);
        setLoadingList(false);
      },
      (error) => {
        setLoadingList(false);
        try {
          handleFirestoreError(error, OperationType.LIST, path);
        } catch (err) {
          setAsyncError(err instanceof Error ? err : new Error(String(err)));
        }
      }
    );

    return unsubscribe;
  }, [authReady, user, isVerified, isAdmin]);

  const handleStatusChange = async (inquiryId: string, nextStatus: InquiryStatus) => {
    setBusyId(inquiryId);
    try {
      await updateInquiryStatus(inquiryId, nextStatus);
    } catch (err) {
      setAsyncError(err instanceof Error ? err : new Error(String(err)));
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (inquiryId: string) => {
    setBusyId(inquiryId);
    try {
      await deleteInquiryRecord(inquiryId);
      setConfirmDeleteId(null);
    } catch (err) {
      setAsyncError(err instanceof Error ? err : new Error(String(err)));
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="mt-14 pt-12 border-t border-white/15">
      <div className="rounded-lg border border-white/15 bg-[#132844]/75 p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#E2A740]">
              {isAdmin ? 'Admin Inquiry Desk' : 'Client Inquiry Portal'}
            </p>
            <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold text-white">
              {user && isVerified
                ? isAdmin
                  ? 'All Submitted Inquiries'
                  : 'Your Saved Inquiries'
                : 'Save & Track Your Project Inquiries'}
            </h3>
            <p className="mt-1 text-sm text-slate-300">
              {user && isVerified
                ? `Signed in as ${user.displayName || user.email} (${user.email})`
                : 'Sign in with Google to save submitted inquiries to your account and track status updates.'}
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {authReady && user ? (
              <button
                type="button"
                onClick={() => void signOutUser()}
                className="inline-flex items-center justify-center gap-2 h-10 px-4 text-sm font-medium text-white border border-white/25 rounded-md hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap"
              >
                <LogOut className="w-4 h-4" aria-hidden="true" />
                Sign Out
              </button>
            ) : (
              <button
                type="button"
                disabled={!authReady || signingIn}
                onClick={() => void signInWithGoogle()}
                className="inline-flex items-center justify-center gap-2 h-11 px-5 text-sm font-semibold text-[#0B192C] bg-[#E2A740] rounded-md hover:bg-[#EDC06A] disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap"
              >
                <LogIn className="w-4 h-4" aria-hidden="true" />
                {signingIn ? 'Signing in...' : 'Sign in with Google'}
              </button>
            )}
          </div>
        </div>

        {authError && (
          <p className="mt-4 text-sm font-medium text-amber-200 bg-amber-950/50 border border-amber-400/30 rounded-md px-4 py-2.5">
            {authError}
          </p>
        )}

        {user && !isVerified && (
          <p className="mt-4 text-sm text-amber-200 bg-amber-950/40 border border-amber-400/30 rounded-md px-4 py-3">
            Please verify your Google account email address to view and manage saved inquiries.
          </p>
        )}

        {user && isVerified && (
          <div className="mt-6">
            {loadingList ? (
              <p className="text-sm text-slate-300 py-4">Loading saved inquiries...</p>
            ) : inquiries.length === 0 ? (
              <div className="rounded-md border border-white/10 bg-[#0B192C]/60 px-5 py-6 text-sm text-slate-300">
                No saved inquiries yet. Submit the inquiry form above while signed in to save and
                track your request here.
              </div>
            ) : (
              <div className="space-y-4">
                {inquiries.map((item) => {
                  const isBusy = busyId === item.id;
                  return (
                    <div
                      key={item.id}
                      className="rounded-md border border-white/12 bg-[#0B192C]/85 p-5 transition-colors"
                    >
                      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                        <div className="space-y-1.5 min-w-0">
                          <div className="flex flex-wrap items-center gap-2.5">
                            <h4 className="font-display text-base font-semibold text-white">
                              {item.serviceName}
                            </h4>
                            <span
                              className={`inline-flex items-center gap-1.5 rounded px-2.5 py-0.5 text-xs font-semibold border ${STATUS_STYLES[item.status]}`}
                            >
                              {item.status === 'quoted' || item.status === 'reviewed' ? (
                                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                              ) : (
                                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                              )}
                              {STATUS_LABELS[item.status]}
                            </span>
                          </div>
                          <p className="text-xs text-slate-400 font-mono tabular-nums">
                            Ref: {item.id} · {formatTimestamp(item.createdAt)} ·{' '}
                            {DEPARTMENT_LABELS[item.department]}
                          </p>
                          <p className="text-sm text-slate-200 leading-relaxed pt-1">
                            {item.message}
                          </p>
                          <p className="text-xs text-slate-300 pt-1">
                            Contact: <span className="font-medium text-white">{item.fullName}</span>
                            {item.company ? ` (${item.company})` : ''} ·{' '}
                            <span className="font-mono tabular-nums">{item.phone}</span> ·{' '}
                            {item.email}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                          {isAdmin ? (
                            <>
                              <label htmlFor={`status-${item.id}`} className="sr-only">
                                Update status for {item.id}
                              </label>
                              <select
                                id={`status-${item.id}`}
                                value={item.status}
                                disabled={isBusy}
                                onChange={(e) =>
                                  void handleStatusChange(item.id, e.target.value as InquiryStatus)
                                }
                                className="h-9 px-3 text-xs font-medium bg-[#132844] text-white border border-white/25 rounded-md focus:outline-none focus:border-[#E2A740]"
                              >
                                {ALL_STATUSES.map((st) => (
                                  <option key={st} value={st}>
                                    Status: {STATUS_LABELS[st]}
                                  </option>
                                ))}
                              </select>

                              {confirmDeleteId === item.id ? (
                                <div className="inline-flex items-center gap-1.5">
                                  <button
                                    type="button"
                                    disabled={isBusy}
                                    onClick={() => void handleDelete(item.id)}
                                    className="h-9 px-3 text-xs font-semibold text-white bg-red-700 hover:bg-red-600 rounded-md cursor-pointer whitespace-nowrap"
                                  >
                                    Confirm Delete
                                  </button>
                                  <button
                                    type="button"
                                    disabled={isBusy}
                                    onClick={() => setConfirmDeleteId(null)}
                                    className="h-9 px-2.5 text-xs font-medium text-slate-300 hover:text-white border border-white/20 rounded-md cursor-pointer"
                                  >
                                    Cancel
                                  </button>
                                </div>
                              ) : (
                                <button
                                  type="button"
                                  disabled={isBusy}
                                  onClick={() => setConfirmDeleteId(item.id)}
                                  aria-label={`Delete inquiry ${item.id}`}
                                  className="inline-flex items-center gap-1.5 h-9 px-3 text-xs font-medium text-red-200 border border-red-400/30 rounded-md hover:bg-red-950/50 transition-colors cursor-pointer whitespace-nowrap"
                                >
                                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                                  Delete
                                </button>
                              )}
                            </>
                          ) : (
                            item.status === 'new' && (
                              <button
                                type="button"
                                disabled={isBusy}
                                onClick={() => void handleStatusChange(item.id, 'closed')}
                                className="h-9 px-3.5 text-xs font-medium text-slate-200 border border-white/25 rounded-md hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap"
                              >
                                {isBusy ? 'Closing...' : 'Close Inquiry'}
                              </button>
                            )
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
