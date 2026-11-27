import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Sun, Moon, Monitor } from 'lucide-react';
import { useTheme, type ThemeMode } from '../../context/ThemeContext';

const DESKTOP_NAV = [
  { label: 'Services', to: '/services/' },
  { label: 'Locations', to: '/locations/' },
  { label: 'Offers', to: '/offers/' },
  { label: 'Journal', to: '/journal/' },
  { label: 'Contact', to: '/contact/' },
];

const MOBILE_ALL_LINKS = [
  { label: 'Home', to: '/' },
  { label: '40+ Spa Services', to: '/services/' },
  { label: 'Locations & Kapurbawdi', to: '/locations/' },
  { label: 'Gallery', to: '/gallery/' },
  { label: 'Offers & Packages', to: '/offers/' },
  { label: 'Wellness Journal', to: '/journal/' },
  { label: 'About Us', to: '/about/' },
  { label: 'Contact & Directions', to: '/contact/' },
];

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, setTheme } = useTheme();

  return (
    <header className="sticky top-0 z-40 border-b border-[#403044]/10 bg-[#F7F2F0]/95 backdrop-blur-md dark:border-[#F7F2F0]/10 dark:bg-[#231926]/95">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="font-display text-2xl font-semibold tracking-tight text-[#403044] whitespace-nowrap shrink-0 dark:text-[#F7F2F0]"
        >
          The Royal Spa
        </Link>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-7">
          {DESKTOP_NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `text-sm font-medium whitespace-nowrap shrink-0 transition-colors underline-offset-8 hover:underline ${
                  isActive
                    ? 'text-[#403044] underline decoration-[#B77C82] decoration-2 dark:text-[#F7F2F0]'
                    : 'text-[#756B73] hover:text-[#403044] dark:text-[#CBBEC6] dark:hover:text-[#F7F2F0]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: 1 primary CTA on desktop + mobile toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/booking/"
            className="hidden md:inline-flex items-center justify-center rounded-md bg-[#403044] px-4 py-2 text-xs font-medium tracking-wide text-[#FFFFFF] transition-colors hover:bg-[#523E57] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B77C82] dark:bg-[#B77C82] dark:text-[#231926] dark:hover:bg-[#CFA0A5]"
          >
            Book Appointment
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md text-[#403044] hover:bg-[#403044]/5 md:hidden dark:text-[#F7F2F0] dark:hover:bg-[#F7F2F0]/10"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#403044]/10 bg-[#F7F2F0] px-4 py-5 md:hidden dark:border-[#F7F2F0]/10 dark:bg-[#231926]">
          <nav aria-label="Mobile" className="flex flex-col space-y-1">
            {MOBILE_ALL_LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-3 py-2.5 text-sm font-medium text-[#302A30] hover:bg-[#403044]/5 dark:text-[#F7F2F0] dark:hover:bg-[#F7F2F0]/10"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="mt-4 flex flex-col gap-3 border-t border-[#403044]/10 pt-4 dark:border-[#F7F2F0]/10">
            <Link
              to="/booking/"
              onClick={() => setMobileOpen(false)}
              className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#403044] px-4 py-2.5 text-sm font-medium text-[#FFFFFF] dark:bg-[#B77C82] dark:text-[#231926]"
            >
              Book Appointment
            </Link>

            <div className="flex items-center justify-between pt-1">
              <span className="text-xs text-[#756B73] dark:text-[#CBBEC6]">Appearance</span>
              <div className="inline-flex rounded-md border border-[#403044]/15 p-0.5 dark:border-[#F7F2F0]/15">
                {(['light', 'dark', 'system'] as ThemeMode[]).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setTheme(mode)}
                    className={`inline-flex items-center gap-1 rounded px-2.5 py-1.5 text-xs capitalize transition-colors ${
                      theme === mode
                        ? 'bg-[#403044] text-[#FFFFFF] dark:bg-[#B77C82] dark:text-[#231926]'
                        : 'text-[#756B73] dark:text-[#CBBEC6]'
                    }`}
                  >
                    {mode === 'light' && <Sun className="h-3.5 w-3.5" />}
                    {mode === 'dark' && <Moon className="h-3.5 w-3.5" />}
                    {mode === 'system' && <Monitor className="h-3.5 w-3.5" />}
                    <span>{mode}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
