import { useState } from 'react';
import { Award, Calendar, Maximize2 } from 'lucide-react';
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
          Credentials // {String(certificatesData.length).padStart(2, '0')} Certificates
        </p>
        <h2
          className={`mt-1.5 text-2xl font-bold tracking-tight transition-colors duration-300 sm:text-3xl ${
            isEveningZone ? 'text-[#F8FAFC]' : 'text-slate-900'
          }`}
        >
          Certificates & Achievements
        </h2>
      </div>

      {/* 3-Column Certificate Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {certificatesData.map((cert) => {
          const hasImage = Boolean(cert.image && cert.image.trim());

          return (
            <article
              key={cert.id}
              className="frost-card-hover group flex flex-col overflow-hidden rounded-2xl"
            >
              {/* Certificate Preview Image (click to enlarge) */}
              <button
                type="button"
                onClick={() => setSelectedCertificate(cert)}
                className="relative aspect-[4/3] w-full overflow-hidden border-b border-slate-900/10 bg-white/90 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 dark:border-white/10 dark:bg-[#0B132B]/70"
                aria-label={`View ${cert.title}`}
              >
                {hasImage ? (
                  <img
                    src={cert.image}
                    alt={cert.title}
                    loading="lazy"
                    className="h-full w-full object-contain p-2 transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-sky-100 to-sky-50 text-sky-600 dark:from-[#38BDF8]/15 dark:to-[#1C2541] dark:text-[#38BDF8]">
                    <Award className="h-8 w-8" />
                  </div>
                )}

                <span className="absolute left-3 top-3 rounded-md border border-slate-900/10 bg-white/90 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 backdrop-blur-md dark:border-white/15 dark:bg-[#0B132B]/80 dark:text-[#BAE6FD]">
                  CERT #{cert.slot}
                </span>

                <span className="absolute bottom-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-900/10 bg-white/85 text-slate-600 opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100 dark:border-white/15 dark:bg-[#0B132B]/80 dark:text-[#BAE6FD]">
                  <Maximize2 className="h-3.5 w-3.5" />
                </span>
              </button>

              {/* Title, Issuer, Details & Date */}
              <div className="flex flex-1 flex-col p-5">
                <div className="flex-1">
                  <h3 className="text-base font-semibold tracking-tight text-slate-900 dark:text-[#F8FAFC]">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-sky-700 dark:text-[#38BDF8]">
                    {cert.issuer}
                  </p>
                  {cert.detail && (
                    <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-[#BAE6FD]/75">
                      {cert.detail}
                    </p>
                  )}
                </div>

                {/* Date Footer */}
                <div className="mt-4 flex items-center justify-between gap-3 border-t border-slate-900/10 pt-3.5 dark:border-white/10">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-600 dark:text-[#BAE6FD]/80">
                    <Calendar className="h-3.5 w-3.5 text-sky-600 dark:text-[#38BDF8]" />
                    {cert.date}
                  </span>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Full-Size Certificate Viewer Modal */}
      <CertificateModal
        certificate={selectedCertificate}
        onClose={() => setSelectedCertificate(null)}
      />
    </section>
  );
}
