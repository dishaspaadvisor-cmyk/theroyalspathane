import { Link } from 'react-router-dom';
import { ShieldCheck, Lock, MapPin, Phone, ArrowRight } from 'lucide-react';
import { BUSINESS_INFO, IMAGE_ASSETS } from '../data/businessInfo';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { ImageWithFallback } from '../components/ui/ImageWithFallback';
import { buildBreadcrumbSchema, buildDaySpaSchema, useSeo } from '../lib/seo';

export function AboutPage() {
  useSeo({
    title: 'About The Royal Spa Thane | Philosophy, Hygiene & Conduct',
    description:
      'Learn about The Royal Spa Thane at Lake City, Samata Nagar, Kapurbawdi—our relaxation philosophy, strict hygiene standards, privacy protocols, and booking process.',
    canonicalPath: '/about/',
    schema: [
      buildDaySpaSchema(),
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about/' },
      ]),
    ],
  });

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'About Us' }]} />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <p className="text-xs font-medium tracking-wider text-[#B77C82] uppercase">
              Royal Botanical Elegance
            </p>
            <h1 className="mt-2 font-display text-4xl font-semibold text-[#403044] text-balance sm:text-5xl dark:text-[#F7F2F0]">
              Calm, Legitimate Spa Hospitality in Thane
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#302A30] dark:text-[#E7DCE3]">
              The Royal Spa Thane is a dedicated massage, body polish, and relaxation wellness centre situated at 3rd Floor, Lake City, TA 04, Samata Nagar, Kapurbawdi Junction. We exist to give Thane residents, working professionals, and couples a tranquil retreat rooted in respect, cleanliness, and unhurried craft.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#756B73] dark:text-[#CBBEC6]">
              We communicate transparently: we do not invent years of operation, fabricated certifications, or exaggerated medical claims. Instead, we let disciplined sanitation, clear boundaries, and thoughtful session pacing define every visit.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#403044]/12 lg:col-span-6 dark:border-[#F7F2F0]/12">
            <ImageWithFallback
              src={IMAGE_ASSETS.heroSanctuary}
              alt="The Royal Spa Thane private botanical suite interior"
              loading="eager"
              className="aspect-[16/9] w-full object-cover"
            />
          </div>
        </div>

        {/* Philosophy & Conduct Pillars */}
        <section className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-xl border border-[#403044]/12 bg-[#FFFFFF] p-6 dark:border-[#F7F2F0]/12 dark:bg-[#2E2231]">
            <h2 className="font-display text-2xl font-semibold text-[#403044] dark:text-[#F7F2F0]">
              Spa Philosophy
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#756B73] dark:text-[#CBBEC6]">
              True rest requires safety and calm. From muted plum-and-pearl interiors to unhurried pre-session consultations, every detail helps lower sensory noise from Kapurbawdi traffic. We offer global wellness bodywork—strictly non-Ayurvedic and non-clinical.
            </p>
          </div>

          <div className="rounded-xl border border-[#403044]/12 bg-[#FFFFFF] p-6 dark:border-[#F7F2F0]/12 dark:bg-[#2E2231]">
            <h2 className="font-display text-2xl font-semibold text-[#403044] dark:text-[#F7F2F0]">
              Professional Conduct
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#756B73] dark:text-[#CBBEC6]">
              Men, women, and couples are welcomed under unambiguous professional boundaries. Trained therapists maintain clear verbal check-ins, respectful modesty draping, and strictly legitimate wellness practices at all times.
            </p>
          </div>

          <div className="rounded-xl border border-[#403044]/12 bg-[#FFFFFF] p-6 dark:border-[#F7F2F0]/12 dark:bg-[#2E2231]">
            <h2 className="font-display text-2xl font-semibold text-[#403044] dark:text-[#F7F2F0]">
              Customer Comfort
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#756B73] dark:text-[#CBBEC6]">
              Guests control room warmth, pressure intensity (light, medium, or firm), scent preference (botanical essential blends or unscented neutral oils), and music quietness before and during every appointment.
            </p>
          </div>
        </section>

        {/* Hygiene, Privacy & Booking Process */}
        <section className="mt-14 grid grid-cols-1 gap-10 border-t border-[#403044]/12 pt-12 lg:grid-cols-12 dark:border-[#F7F2F0]/12">
          <div className="space-y-5 lg:col-span-7">
            <h2 className="font-display text-3xl font-semibold text-[#403044] dark:text-[#F7F2F0]">
              Hygiene, Privacy &amp; Verified Facilities
            </h2>
            <ul className="space-y-3 text-sm leading-relaxed text-[#302A30] dark:text-[#E7DCE3]">
              {BUSINESS_INFO.hygieneStandards.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#B77C82]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
              <li className="flex items-start gap-2.5">
                <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#B77C82]" aria-hidden="true" />
                <span>
                  Every enclosed room provides personal changing privacy and full sheet draping uncovering only the active massage area.
                </span>
              </li>
            </ul>
          </div>

          <div className="rounded-xl border border-[#403044]/12 bg-[#FFFFFF] p-6 sm:p-8 lg:col-span-5 dark:border-[#F7F2F0]/12 dark:bg-[#2E2231]">
            <h2 className="font-display text-2xl font-semibold text-[#403044] dark:text-[#F7F2F0]">
              How Booking Works
            </h2>
            <ol className="mt-4 space-y-3 text-sm text-[#756B73] dark:text-[#CBBEC6]">
              <li>
                <strong className="text-[#403044] dark:text-[#F7F2F0]">01. Select Treatment:</strong> Browse our 40-service catalogue and choose any Approved treatment.
              </li>
              <li>
                <strong className="text-[#403044] dark:text-[#F7F2F0]">02. Confirm Slot:</strong> Call {BUSINESS_INFO.phoneDisplay}, message WhatsApp, or submit an online slot request.
              </li>
              <li>
                <strong className="text-[#403044] dark:text-[#F7F2F0]">03. Arrive &amp; Consult:</strong> Reach 3rd Floor, Lake City, TA 04 ten minutes early for oil &amp; pressure intake.
              </li>
            </ol>

            <div className="mt-6 border-t border-[#403044]/10 pt-5 text-xs text-[#756B73] dark:border-[#F7F2F0]/10 dark:text-[#CBBEC6]">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B77C82]" aria-hidden="true" />
                <span>{BUSINESS_INFO.address.full}</span>
              </p>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                to="/booking/"
                className="inline-flex items-center gap-2 rounded-md bg-[#403044] px-4 py-2.5 text-xs font-medium text-[#FFFFFF] dark:bg-[#B77C82] dark:text-[#231926]"
              >
                <span>Request Appointment</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#403044]/20 px-4 py-2.5 text-xs font-medium text-[#403044] dark:border-[#F7F2F0]/20 dark:text-[#F7F2F0]"
              >
                <Phone className="h-3.5 w-3.5 text-[#B77C82]" aria-hidden="true" />
                <span className="tabular-nums">{BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
