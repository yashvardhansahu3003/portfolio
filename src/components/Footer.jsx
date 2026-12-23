import { Github, Linkedin, Mail } from 'lucide-react';
import { footerData, profileData } from '../data/portfolioData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#BAE6FD]/25 bg-[#070D1D]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 py-8 sm:flex-row sm:px-6 lg:px-8">
        {/* Copyright */}
        <p className="text-xs text-[#BAE6FD]/75">
          &copy; {currentYear}{' '}
          <span className="font-medium text-[#F8FAFC]">{profileData.name}</span>. All
          rights reserved.
        </p>

        {/* Quick Navigation Links */}
        <nav className="flex flex-wrap items-center justify-center gap-5" aria-label="Footer Navigation">
          {footerData.quickLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-medium text-[#BAE6FD]/75 transition-colors hover:text-[#38BDF8]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Social Links */}
        <div className="flex items-center gap-3">
          <a
            href={profileData.links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="rounded-lg border border-white/10 bg-white/5 p-2 text-[#BAE6FD]/80 transition-colors hover:border-[#38BDF8]/40 hover:text-[#38BDF8]"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={profileData.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="rounded-lg border border-white/10 bg-white/5 p-2 text-[#BAE6FD]/80 transition-colors hover:border-[#38BDF8]/40 hover:text-[#38BDF8]"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={profileData.links.contact}
            aria-label="Email"
            className="rounded-lg border border-white/10 bg-white/5 p-2 text-[#BAE6FD]/80 transition-colors hover:border-[#38BDF8]/40 hover:text-[#38BDF8]"
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
