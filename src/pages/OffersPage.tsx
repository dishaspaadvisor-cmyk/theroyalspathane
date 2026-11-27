import { Link } from 'react-router-dom';
import { Phone, MessageCircle, ArrowRight } from 'lucide-react';
import { OFFERS } from '../data/offers';
import { BUSINESS_INFO } from '../data/businessInfo';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { buildBreadcrumbSchema, buildDaySpaSchema, useSeo } from '../lib/seo';

export function OffersPage() {
  useSeo({
    title: 'Spa Offers & Massage Packages in Thane | The Royal Spa Kapurbawdi',
    description:
      'Explore configurable First Visit Offers, Weekday Professional Packages, Seasonal Rituals, and Couples Experiences at The Royal Spa Thane.',
    canonicalPath: '/offers/',
    schema: [
      buildDaySpaSchema(),
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Offers', path: '/offers/' },
      ]),
    ],
  });

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Offers & Packages' }]} />

        <div className="max-w-3xl">
          <p className="text-xs font-medium tracking-wider text-[#B77C82] uppercase">
            Configurable Reception Privileges
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold text-[#403044] text-balance sm:text-5xl dark:text-[#F7F2F0]">
            Offers, Packages &amp; Seasonal Experiences
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#756B73] dark:text-[#D5C9D0]">
            In keeping with transparent local pricing ethics, The Royal Spa Thane never publishes fabricated percentage discounts or unverified prices online. Active package courtesies are configured directly with our Kapurbawdi reception team upon enquiry.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {OFFERS.map((offer) => (
            <article
              key={offer.id}
              className="flex flex-col justify-between rounded-xl border border-[#403044]/12 bg-[#FFFFFF] p-6 sm:p-7 dark:border-[#F7F2F0]/12 dark:bg-[#2E2231]"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-[#B77C82]">{offer.category}</span>
                  <span className="text-[#756B73] dark:text-[#CBBEC6]">
                    {offer.configuredStatus}
                  </span>
                </div>

                <h2 className="mt-2.5 font-display text-2xl font-semibold text-[#403044] dark:text-[#F7F2F0]">
                  {offer.title}
                </h2>
                <p className="mt-1 text-xs font-medium text-[#756B73] dark:text-[#CBBEC6]">
                  Eligibility: {offer.eligibility}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-[#302A30] dark:text-[#E7DCE3]">
                  {offer.summary}
                </p>

                <div className="mt-5 border-t border-[#403044]/10 pt-4 dark:border-[#F7F2F0]/10">
                  <p className="text-xs font-semibold text-[#403044] dark:text-[#F7F2F0]">
                    Featured Approved Treatments:
                  </p>
                  <ul className="mt-2 grid grid-cols-1 gap-1.5 text-xs text-[#756B73] sm:grid-cols-2 dark:text-[#CBBEC6]">
                    {offer.includedTreatments.map((t) => (
                      <li key={t}>· {t}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 border-t border-[#403044]/10 pt-4 dark:border-[#F7F2F0]/10">
                <p className="text-xs text-[#756B73] dark:text-[#CBBEC6]">{offer.bookingNote}</p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <Link
                    to="/booking/"
                    className="inline-flex items-center gap-1.5 rounded-md bg-[#403044] px-4 py-2 text-xs font-medium text-[#FFFFFF] hover:bg-[#523E57] dark:bg-[#B77C82] dark:text-[#231926]"
                  >
                    <span>Enquire About This Package</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <a
                    href={BUSINESS_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#403044]/20 px-4 py-2 text-xs font-medium text-[#403044] dark:border-[#F7F2F0]/20 dark:text-[#F7F2F0]"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-[#B77C82]" aria-hidden="true" />
                    <span>WhatsApp Desk</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 rounded-xl border border-[#403044]/12 bg-[#FFFFFF] p-6 sm:p-8 dark:border-[#F7F2F0]/12 dark:bg-[#2E2231]">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-display text-2xl font-semibold text-[#403044] dark:text-[#F7F2F0]">
                Need Today’s Confirmed Package Availability?
              </h2>
              <p className="mt-1 text-sm text-[#756B73] dark:text-[#CBBEC6]">
                Call our Kapurbawdi reception desk directly for verified privilege options and slot timings.
              </p>
            </div>
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#403044] px-5 py-2.5 text-sm font-medium text-[#FFFFFF] whitespace-nowrap shrink-0 dark:bg-[#B77C82] dark:text-[#231926]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span className="tabular-nums">{BUSINESS_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
