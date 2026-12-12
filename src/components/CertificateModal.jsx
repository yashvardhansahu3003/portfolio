import { useEffect } from 'react';
import { Award, Calendar, ExternalLink, Hash, ShieldCheck, X } from 'lucide-react';

export default function CertificateModal({ certificate, onClose }) {
  useEffect(() => {
    if (!certificate) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [certificate, onClose]);

  if (!certificate) return null;

  const hasImage = Boolean(certificate.image && certificate.image.trim());

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-md dark:bg-[#0B132B]/80"
      role="dialog"
      aria-modal="true"
      aria-labelledby="certificate-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-slate-900/15 bg-white/95 p-6 shadow-[0_24px_64px_rgba(15,23,42,0.28)] dark:border-[#38BDF8]/30 dark:bg-[#1C2541]/95 dark:shadow-[0_24px_64px_rgba(11,19,43,0.85)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Row */}
        <div className="flex items-start justify-between gap-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 font-mono text-xs text-sky-700 dark:border-[#38BDF8]/30 dark:bg-[#38BDF8]/10 dark:text-[#BAE6FD]">
            <ShieldCheck className="h-3.5 w-3.5 text-sky-600 dark:text-[#38BDF8]" />
            Credential Verification
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-900/10 bg-slate-100 p-1.5 text-slate-600 transition-colors hover:border-sky-500/40 hover:text-slate-900 dark:border-white/10 dark:bg-white/5 dark:text-[#BAE6FD] dark:hover:text-[#F8FAFC]"
            aria-label="Close modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Certificate Preview */}
        <div className="mt-5 overflow-hidden rounded-xl border border-slate-900/10 bg-sky-50/80 dark:border-white/10 dark:bg-[#0B132B]/70">
          {hasImage ? (
            <img
              src={certificate.image}
              alt={`${certificate.title} badge`}
              className="h-48 w-full object-cover"
            />
          ) : (
            <div className="flex h-40 flex-col items-center justify-center gap-2 bg-gradient-to-br from-sky-100 to-white p-4 text-center dark:from-[#0B132B] dark:to-[#1C2541]">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-sky-500/30 bg-sky-500/15 text-sky-600 dark:border-[#38BDF8]/30 dark:bg-[#38BDF8]/15 dark:text-[#38BDF8]">
                <Award className="h-6 w-6" />
              </span>
              <span className="font-mono text-xs text-slate-500 dark:text-[#BAE6FD]/75">
                CERTIFICATE {certificate.slot} // VERIFIED RECORD
              </span>
            </div>
          )}
        </div>

        {/* Metadata */}
        <div className="mt-5">
          <h3
            id="certificate-modal-title"
            className="text-xl font-bold text-slate-900 dark:text-[#F8FAFC]"
          >
            {certificate.title}
          </h3>
          <p className="mt-1 text-sm text-slate-600 dark:text-[#BAE6FD]/85">
            {certificate.issuer}
          </p>

          <div className="mt-4 space-y-2 rounded-xl border border-slate-900/10 bg-slate-50 p-3.5 text-xs dark:border-white/10 dark:bg-white/5">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-slate-500 dark:text-[#BAE6FD]/70">
                <Calendar className="h-3.5 w-3.5 text-sky-600 dark:text-[#38BDF8]" />
                Issued Date
              </span>
              <span className="font-mono text-slate-900 dark:text-[#F8FAFC]">
                {certificate.date}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-slate-500 dark:text-[#BAE6FD]/70">
                <Hash className="h-3.5 w-3.5 text-sky-600 dark:text-[#38BDF8]" />
                Credential ID
              </span>
              <span className="font-mono text-slate-900 dark:text-[#F8FAFC]">
                {certificate.credentialId}
              </span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-900/10 bg-slate-100 px-4 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-200 dark:border-white/10 dark:bg-white/5 dark:text-[#BAE6FD] dark:hover:bg-white/10 dark:hover:text-[#F8FAFC]"
          >
            Close
          </button>
          <a
            href={certificate.verifyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl bg-sky-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-sky-500 dark:bg-[#38BDF8] dark:text-[#0B132B] dark:hover:bg-[#BAE6FD]"
          >
            Open Verification Link
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
