import { Link } from 'react-router-dom';
import { Phone, MessageCircle, MapPin, Sun, Moon, Monitor } from 'lucide-react';
import { BUSINESS_INFO } from '../../data/businessInfo';
import { useTheme, type ThemeMode } from '../../context/ThemeContext';

export function SiteFooter() {
  const { theme, setTheme } = useTheme();

  return (
    <footer className="border-t border-[#403044]/12 bg-[#FFFFFF] text-[#302A30] dark:border-[#F7F2F0]/12 dark:bg-[#1B131E] dark:text-[#F7F2F0]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Brand & Address */}
          <div className="space-y-4">
            <Link to="/" className="font-display text-2xl font-semibold text-[#403044] dark:text-[#F7F2F0]">
              The Royal Spa Thane
            </Link>
            <p className="text-sm leading-relaxed text-[#756B73] dark:text-[#CBBEC6]">
              Professional spa, massage, and relaxation sanctuary for men, women, and couples in Kapurbawdi, Thane.
            </p>
            <div className="flex items-start gap-2.5 text-sm text-[#302A30] dark:text-[#E7DCE3]">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B77C82]" />
              <span>{BUSINESS_INFO.address.full}</span>
            </div>
            <div className="flex flex-wrap items-center gap-4 pt-1 text-sm">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center gap-1.5 font-medium text-[#403044] hover:text-[#B77C82] dark:text-[#F7F2F0]"
              >
                <Phone className="h-4 w-4 text-[#B77C82]" />
                <span className="tabular-nums">{BUSINESS_INFO.phoneDisplay}</span>
              </a>
              <a
                href={BUSINESS_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-[#403044] hover:text-[#B77C82] dark:text-[#F7F2F0]"
              >
                <MessageCircle className="h-4 w-4 text-[#B77C82]" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Column 2: Explore */}
          <div>
            <h3 className="font-display text-lg font-semibold text-[#403044] dark:text-[#F7F2F0]">
              Explore Sanctuary
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#756B73] dark:text-[#CBBEC6]">
              <li>
                <Link to="/services/" className="hover:text-[#403044] dark:hover:text-[#F7F2F0]">
                  All 40 Spa Treatments
                </Link>
              </li>
              <li>
                <Link to="/about/" className="hover:text-[#403044] dark:hover:text-[#F7F2F0]">
                  About &amp; Standards
                </Link>
              </li>
              <li>
                <Link to="/gallery/" className="hover:text-[#403044] dark:hover:text-[#F7F2F0]">
                  Interior &amp; Suite Gallery
                </Link>
              </li>
              <li>
                <Link to="/offers/" className="hover:text-[#403044] dark:hover:text-[#F7F2F0]">
                  Packages &amp; Offers
                </Link>
              </li>
              <li>
                <Link to="/journal/" className="hover:text-[#403044] dark:hover:text-[#F7F2F0]">
                  Wellness Journal
                </Link>
              </li>
              <li>
                <Link to="/booking/" className="hover:text-[#403044] dark:hover:text-[#F7F2F0]">
                  Book an Appointment
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Popular Treatments & Locations */}
          <div>
            <h3 className="font-display text-lg font-semibold text-[#403044] dark:text-[#F7F2F0]">
              Thane Local Areas
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#756B73] dark:text-[#CBBEC6]">
              <li>
                <Link to="/locations/kapurbawdi/" className="hover:text-[#403044] dark:hover:text-[#F7F2F0]">
                  Spa in Kapurbawdi
                </Link>
              </li>
              <li>
                <Link to="/locations/samata-nagar/" className="hover:text-[#403044] dark:hover:text-[#F7F2F0]">
                  Massage Near Samata Nagar
                </Link>
              </li>
              <li>
                <Link to="/locations/thane-west/" className="hover:text-[#403044] dark:hover:text-[#F7F2F0]">
                  Day Spa in Thane West
                </Link>
              </li>
              <li>
                <Link to="/locations/majiwada/" className="hover:text-[#403044] dark:hover:text-[#F7F2F0]">
                  Spa Near Majiwada
                </Link>
              </li>
              <li>
                <Link to="/locations/ghodbunder-road/" className="hover:text-[#403044] dark:hover:text-[#F7F2F0]">
                  Ghodbunder Road Corridor
                </Link>
              </li>
              <li>
                <Link to="/locations/" className="hover:text-[#403044] dark:hover:text-[#F7F2F0]">
                  All Thane Service Areas
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Policies & Theme Preference */}
          <div className="space-y-5">
            <div>
              <h3 className="font-display text-lg font-semibold text-[#403044] dark:text-[#F7F2F0]">
                Policies &amp; Governance
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#756B73] dark:text-[#CBBEC6]">
                <li>
                  <Link to="/contact/" className="hover:text-[#403044] dark:hover:text-[#F7F2F0]">
                    Contact &amp; Directions
                  </Link>
                </li>
                <li>
                  <Link to="/privacy-policy/" className="hover:text-[#403044] dark:hover:text-[#F7F2F0]">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link to="/terms-and-conditions/" className="hover:text-[#403044] dark:hover:text-[#F7F2F0]">
                    Terms &amp; Spa Conduct
                  </Link>
                </li>
                <li>
                  <Link to="/seo-architecture/" className="hover:text-[#403044] dark:hover:text-[#F7F2F0]">
                    SEO, Competitor &amp; Migration Audit
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="mb-2 text-xs font-medium text-[#756B73] dark:text-[#CBBEC6]">
                Theme Preference
              </p>
              <div
                role="group"
                aria-label="Theme preference"
                className="inline-flex rounded-md border border-[#403044]/15 bg-[#F7F2F0] p-1 dark:border-[#F7F2F0]/15 dark:bg-[#231926]"
              >
                {(['light', 'dark', 'system'] as ThemeMode[]).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setTheme(mode)}
                    className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium capitalize transition-colors whitespace-nowrap shrink-0 ${
                      theme === mode
                        ? 'bg-[#403044] text-[#FFFFFF] dark:bg-[#B77C82] dark:text-[#231926]'
                        : 'text-[#756B73] hover:text-[#403044] dark:text-[#CBBEC6] dark:hover:text-[#F7F2F0]'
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

        <div className="mt-12 flex flex-col gap-3 border-t border-[#403044]/10 pt-6 text-xs text-[#756B73] sm:flex-row sm:items-center sm:justify-between dark:border-[#F7F2F0]/10 dark:text-[#CBBEC6]">
          <p>
            © {new Date().getFullYear()} The Royal Spa Thane · Primary Domain: theroyalspathane.in
          </p>
          <p>
            Strictly professional wellness and massage centre. Non-medical &amp; non-Ayurvedic services.
          </p>
        </div>
      </div>
    </footer>
  );
}
