import { useState } from 'react';
import { Menu, X, Snowflake, Mail, Sun, Moon } from 'lucide-react';
import { profileData, footerData } from '../data/portfolioData';

export default function Navbar({
  theme = 'dark',
  onChangeTheme,
  snowEnabled = true,
  onToggleSnow,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-900/10 bg-white/75 backdrop-blur-md transition-colors duration-300 dark:border-white/10 dark:bg-[#070D1D]/80">
      {/* Subtle minimalist festive light dots along top rim */}
      <div
        aria-hidden="true"
        className="flex h-1 w-full items-center justify-around overflow-hidden bg-slate-100/80 dark:bg-[#070D1D]"
      >
        {[
          '#EF4444',
          '#FBBF24',
          '#10B981',
          '#38BDF8',
          '#EF4444',
          '#FBBF24',
          '#10B981',
          '#38BDF8',
          '#EF4444',
          '#FBBF24',
          '#10B981',
          '#38BDF8',
        ].map((color, idx) => (
          <span
            key={idx}
            className="h-1 w-1 rounded-full opacity-85"
            style={{ backgroundColor: color, boxShadow: `0 0 6px ${color}` }}
          />
        ))}
      </div>

      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand */}
        <a
          href="#hero"
          className="group inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-slate-900 dark:text-[#F8FAFC]"
        >
          <span className="relative flex h-8 w-8 items-center justify-center rounded-lg border border-sky-500/30 bg-sky-500/10 text-sky-600 transition-colors group-hover:border-red-400/50 group-hover:bg-red-500/10 dark:border-[#38BDF8]/30 dark:bg-[#38BDF8]/10 dark:text-[#38BDF8]">
            <Snowflake className="h-4 w-4" />
            <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-red-500 shadow-[0_0_6px_rgba(239,68,68,0.9)]" />
          </span>
          <span className="font-mono text-sky-700 transition-colors group-hover:text-slate-900 dark:text-[#BAE6FD] dark:group-hover:text-[#F8FAFC]">
            {profileData.brandTag}
          </span>
        </a>

        {/* Desktop Links & Controls */}
        <nav className="hidden items-center gap-5 md:flex" aria-label="Primary Navigation">
          {footerData.quickLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-sky-600 dark:text-[#BAE6FD]/80 dark:hover:text-[#38BDF8]"
            >
              {link.label}
            </a>
          ))}

          {/* Explicit Light / Dark Theme Switcher */}
          {onChangeTheme && (
            <div
              className="inline-flex items-center rounded-lg border border-slate-900/10 bg-slate-100/80 p-0.5 dark:border-white/10 dark:bg-white/5"
              role="group"
              aria-label="Theme switcher"
            >
              <button
                type="button"
                onClick={() => onChangeTheme('light')}
                aria-pressed={theme === 'light'}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-all ${
                  theme === 'light'
                    ? 'bg-white text-amber-600 shadow-sm'
                    : 'text-slate-500 hover:text-slate-900 dark:text-[#BAE6FD]/70 dark:hover:text-[#F8FAFC]'
                }`}
                title="Light theme (Morning to Evening)"
              >
                <Sun className="h-3.5 w-3.5" />
                Light
              </button>
              <button
                type="button"
                onClick={() => onChangeTheme('dark')}
                aria-pressed={theme === 'dark'}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-all ${
                  theme === 'dark'
                    ? 'bg-[#1C2541] text-[#38BDF8] shadow-sm'
                    : 'text-slate-500 hover:text-slate-900 dark:text-[#BAE6FD]/70 dark:hover:text-[#F8FAFC]'
                }`}
                title="Dark theme (Evening to Night)"
              >
                <Moon className="h-3.5 w-3.5" />
                Dark
              </button>
            </div>
          )}

          {/* Snow Toggle */}
          {onToggleSnow && (
            <button
              type="button"
              onClick={onToggleSnow}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-all ${
                snowEnabled
                  ? 'border-sky-500/35 bg-sky-500/10 text-sky-700 hover:bg-sky-500/20 dark:border-[#38BDF8]/40 dark:bg-[#38BDF8]/10 dark:text-[#BAE6FD] dark:hover:bg-[#38BDF8]/20'
                  : 'border-slate-900/10 bg-slate-100 text-slate-500 hover:text-slate-900 dark:border-white/10 dark:bg-white/5 dark:text-[#BAE6FD]/60 dark:hover:text-[#F8FAFC]'
              }`}
              title="Toggle interactive snowfall"
            >
              <Snowflake className="h-3.5 w-3.5 text-sky-500 dark:text-[#38BDF8]" />
              {snowEnabled ? 'Snow On' : 'Snow Off'}
            </button>
          )}

          <a
            href={profileData.links.contact}
            className="inline-flex items-center gap-2 rounded-lg border border-red-500/35 bg-red-500/10 px-3.5 py-1.5 text-sm font-medium text-red-700 transition-all hover:border-red-500 hover:bg-red-500/20 dark:border-red-400/40 dark:bg-red-500/15 dark:text-[#F8FAFC] dark:hover:border-red-400 dark:hover:bg-red-500/25"
          >
            <Mail className="h-3.5 w-3.5 text-red-500 dark:text-red-300" />
            Contact
          </a>
        </nav>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg border border-slate-900/10 bg-white/70 p-2 text-slate-700 transition-colors hover:border-sky-500/40 dark:border-white/10 dark:bg-white/5 dark:text-[#BAE6FD] dark:hover:text-[#F8FAFC] md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <nav
          className="border-t border-slate-900/10 bg-white/95 px-4 py-4 backdrop-blur-md dark:border-white/10 dark:bg-[#070D1D]/95 md:hidden"
          aria-label="Mobile Navigation"
        >
          <div className="flex flex-col gap-3">
            {footerData.quickLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-sky-600 dark:text-[#BAE6FD]/90 dark:hover:bg-white/5 dark:hover:text-[#38BDF8]"
              >
                {link.label}
              </a>
            ))}

            {/* Mobile Theme + Snow Controls */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {onChangeTheme && (
                <div className="inline-flex flex-1 items-center rounded-lg border border-slate-900/10 bg-slate-100 p-1 dark:border-white/10 dark:bg-white/5">
                  <button
                    type="button"
                    onClick={() => onChangeTheme('light')}
                    className={`flex flex-1 items-center justify-center gap-1.5 rounded-md py-1.5 text-xs font-medium ${
                      theme === 'light'
                        ? 'bg-white text-amber-600 shadow-sm'
                        : 'text-slate-600 dark:text-[#BAE6FD]/70'
                    }`}
                  >
                    <Sun className="h-3.5 w-3.5" />
                    Light
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeTheme('dark')}
                    className={`flex flex-1 items-center justify-center gap-1.5 rounded-md py-1.5 text-xs font-medium ${
                      theme === 'dark'
                        ? 'bg-[#1C2541] text-[#38BDF8] shadow-sm'
                        : 'text-slate-600 dark:text-[#BAE6FD]/70'
                    }`}
                  >
                    <Moon className="h-3.5 w-3.5" />
                    Dark
                  </button>
                </div>
              )}
              {onToggleSnow && (
                <button
                  type="button"
                  onClick={onToggleSnow}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-sky-500/35 bg-sky-500/10 px-3 py-2 text-xs font-medium text-sky-700 dark:border-[#38BDF8]/40 dark:bg-[#38BDF8]/10 dark:text-[#BAE6FD]"
                >
                  <Snowflake className="h-3.5 w-3.5" />
                  {snowEnabled ? 'Snow On' : 'Snow Off'}
                </button>
              )}
            </div>

            <a
              href={profileData.links.contact}
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-lg border border-red-500/35 bg-red-500/10 px-3.5 py-2 text-sm font-medium text-red-700 dark:border-red-400/40 dark:bg-red-500/15 dark:text-[#F8FAFC]"
            >
              <Mail className="h-4 w-4 text-red-500 dark:text-red-300" />
              Contact Me
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
