import { useState } from 'react';
import { Award, Calendar, ShieldCheck } from 'lucide-react';
import { certificatesData } from '../data/portfolioData';
import CertificateModal from './CertificateModal';

export default function CertificatesSection({ isEveningZone = true }) {
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  return (
    <section
      id="certificates"
      className="scroll-mt-24 mx-auto max-w-6xl px-4 pb-10 sm:px-6 lg:px-8"
    >
      {/* Header adapts smoothly as Light Mode enters Evening Twilight */}
      <div className="mb-8">
        <p
          className={`font-mono text-xs uppercase tracking-widest transition-colors duration-300 ${
            isEveningZone ? 'text-[#38BDF8]' : 'text-sky-700'
          }`}
        >
          Credentials // 06 Slots
        </p>
        <h2
          className={`mt-1.5 text-2xl font-bold tracking-tight transition-colors duration-300 sm:text-3xl ${
            isEveningZone ? 'text-[#F8FAFC]' : 'text-slate-900'
          }`}
        >
          Certificates & Achievements
        </h2>
      </div>

      {/* 3x2 Certificate Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {certificatesData.map((cert) => {
          const hasImage = Boolean(cert.image && cert.image.trim());

          return (
            <article
              key={cert.id}
              className="frost-card-hover flex flex-col overflow-hidden rounded-2xl p-5"
            >
              {/* Badge / Image Preview */}
              <div className="flex items-center justify-between gap-4">
                {hasImage ? (
                  <img
                    src={cert.image}
                    alt={`${cert.title} badge`}
                    loading="lazy"
                    className="h-14 w-14 rounded-xl border border-slate-900/10 object-cover dark:border-white/15"
                  />
                ) : (
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-sky-500/30 bg-gradient-to-br from-sky-100 to-sky-50 text-sky-600 dark:border-[#38BDF8]/30 dark:from-[#38BDF8]/15 dark:to-[#1C2541] dark:text-[#38BDF8]">
                    <Award className="h-7 w-7" />
                  </div>
                )}

                <span className="rounded-md border border-slate-900/10 bg-slate-900/5 px-2.5 py-1 font-mono text-[11px] text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-[#BAE6FD]/80">
                  CERT #{cert.slot}
                </span>
              </div>

              {/* Title & Issuer */}
              <div className="mt-4 flex-1">
                <h3 className="text-base font-semibold tracking-tight text-slate-900 dark:text-[#F8FAFC]">
                  {cert.title}
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-[#BAE6FD]/80">
                  {cert.issuer}
                </p>
              </div>

              {/* Date & Verify Trigger */}
              <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-900/10 pt-4 dark:border-white/10">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-500 dark:text-[#BAE6FD]/70">
                  <Calendar className="h-3.5 w-3.5 text-sky-600 dark:text-[#38BDF8]" />
                  {cert.date}
                </span>

                <button
                  type="button"
                  onClick={() => setSelectedCertificate(cert)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-sky-500/30 bg-sky-500/10 px-3 py-1.5 text-xs font-medium text-sky-700 transition-all hover:border-sky-600 hover:bg-sky-600 hover:text-white dark:border-[#38BDF8]/30 dark:bg-[#38BDF8]/10 dark:text-[#BAE6FD] dark:hover:border-[#38BDF8] dark:hover:bg-[#38BDF8] dark:hover:text-[#0B132B]"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Verify Credential
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {/* Credential Verification Modal */}
      <CertificateModal
        certificate={selectedCertificate}
        onClose={() => setSelectedCertificate(null)}
      />
    </section>
  );
}
