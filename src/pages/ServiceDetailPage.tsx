import { Link, useParams } from 'react-router-dom';
import {
  Phone,
  MessageCircle,
  MapPin,
  CheckCircle2,
  Clock,
  AlertCircle,
  ShieldCheck,
  Lock,
  ArrowRight,
} from 'lucide-react';
import { getRelatedServices, getServiceBySlug } from '../data/services';
import { SERVICE_CATEGORIES } from '../data/serviceCategories';
import { BUSINESS_INFO } from '../data/businessInfo';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { ImageWithFallback } from '../components/ui/ImageWithFallback';
import { ServiceCard } from '../components/services/ServiceCard';
import { buildAbsoluteUrl, buildBreadcrumbSchema, buildDaySpaSchema, useSeo } from '../lib/seo';

export function ServiceDetailPage() {
  const { slug = '' } = useParams();
  const service = getServiceBySlug(slug);

  useSeo(
    service
      ? {
          title: service.seoTitle,
          description: service.seoDescription,
          canonicalPath: `/services/${service.slug}/`,
          schema: [
            buildDaySpaSchema(),
            buildBreadcrumbSchema([
              { name: 'Home', path: '/' },
              { name: 'Services', path: '/services/' },
              { name: service.name, path: `/services/${service.slug}/` },
            ]),
            {
              '@context': 'https://schema.org',
              '@type': 'Service',
              name: service.name,
              description: service.seoDescription,
              url: buildAbsoluteUrl(`/services/${service.slug}/`),
              serviceType: service.primaryKeyword,
              provider: {
                '@type': 'DaySpa',
                name: BUSINESS_INFO.fullBrandName,
                telephone: BUSINESS_INFO.phoneDisplay,
                address: BUSINESS_INFO.address.full,
              },
              areaServed: 'Thane, Maharashtra',
            },
            {
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: service.faqs.map((faq) => ({
                '@type': 'Question',
                name: faq.question,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: faq.answer,
                },
              })),
            },
          ],
        }
      : {
          title: 'Treatment Not Found | The Royal Spa Thane',
          description: 'Explore all 40 spa and massage treatments at The Royal Spa Thane.',
          canonicalPath: '/services/',
        }
  );

  if (!service) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6">
        <h1 className="font-display text-4xl font-semibold text-[#403044] dark:text-[#F7F2F0]">
          Treatment Not Found
        </h1>
        <p className="mt-3 text-sm text-[#756B73] dark:text-[#CBBEC6]">
          We could not find that specific treatment URL. Browse all 40 spa treatments in our master catalogue.
        </p>
        <Link
          to="/services/"
          className="mt-6 inline-flex rounded-md bg-[#403044] px-5 py-2.5 text-sm font-medium text-[#FFFFFF] dark:bg-[#B77C82] dark:text-[#231926]"
        >
          Back to All 40 Treatments
        </Link>
      </div>
    );
  }

  const category = SERVICE_CATEGORIES.find((c) => c.id === service.categoryId);
  const related = getRelatedServices(service);

  return (
    <article className="py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* 1. Breadcrumb Navigation */}
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Services', to: '/services/' },
            { label: service.name },
          ]}
        />

        {/* Hero Split: Image + H1 + Intro + Status & CTA */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#756B73] dark:text-[#CBBEC6]">
              <span>{category?.name}</span>
              <span aria-hidden="true">·</span>
              <span>Entry #{String(service.id).padStart(2, '0')} of 40</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 font-semibold text-[#403044] dark:text-[#F7F2F0]">
                {service.status === 'Approved' ? (
                  <>
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#403044] dark:text-[#B77C82]" />
                    <span>Approved for Enquiry</span>
                  </>
                ) : (
                  <>
                    <Clock className="h-3.5 w-3.5 text-[#B77C82]" />
                    <span>Pending Confirmation</span>
                  </>
                )}
              </span>
            </div>

            {/* 3. Unique H1 */}
            <h1 className="mt-3 font-display text-3xl leading-[1.12] font-semibold text-[#403044] text-balance sm:text-5xl dark:text-[#F7F2F0]">
              {service.h1}
            </h1>

            {/* 4. Introduction */}
            <p className="mt-5 text-base leading-relaxed text-[#302A30] dark:text-[#E7DCE3]">
              {service.introduction}
            </p>

            {/* Business Validation Banner when Pending Confirmation */}
            {!service.bookingEnabled && (
              <div className="mt-6 rounded-xl border border-[#B77C82]/50 bg-[#FFFFFF] p-5 dark:bg-[#2E2231]">
                <div className="flex items-start gap-3">
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#B77C82]" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-[#403044] dark:text-[#F7F2F0]">
                      Service Status: {service.status}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-[#756B73] dark:text-[#CBBEC6]">
                      {service.statusNote}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* 24. Booking CTA */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              {service.bookingEnabled ? (
                <>
                  <Link
                    to={`/booking/?service=${service.slug}`}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#403044] px-6 py-3 text-sm font-medium text-[#FFFFFF] transition-colors hover:bg-[#523E57] whitespace-nowrap dark:bg-[#B77C82] dark:text-[#231926] dark:hover:bg-[#CFA0A5]"
                  >
                    <span>Book This Treatment</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#403044]/20 px-5 py-3 text-sm font-medium text-[#403044] hover:border-[#403044]/50 whitespace-nowrap dark:border-[#F7F2F0]/25 dark:text-[#F7F2F0]"
                  >
                    <Phone className="h-4 w-4 text-[#B77C82]" aria-hidden="true" />
                    <span className="tabular-nums">{BUSINESS_INFO.phoneDisplay}</span>
                  </a>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    disabled
                    className="inline-flex min-h-[44px] cursor-not-allowed items-center gap-2 rounded-md bg-[#403044]/20 px-6 py-3 text-sm font-medium text-[#756B73] whitespace-nowrap dark:bg-[#F7F2F0]/10 dark:text-[#CBBEC6]"
                  >
                    <Clock className="h-4 w-4" aria-hidden="true" />
                    <span>Booking Disabled (Pending Confirmation)</span>
                  </button>
                  <Link
                    to="/services/"
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-[#403044]/20 px-5 py-3 text-sm font-medium text-[#403044] hover:border-[#B77C82] whitespace-nowrap dark:border-[#F7F2F0]/25 dark:text-[#F7F2F0]"
                  >
                    <span>Explore Approved Services</span>
                  </Link>
                </>
              )}
            </div>
          </div>

          {/* 2. Treatment-specific Hero Image */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-[#403044]/12 bg-[#FFFFFF] dark:border-[#F7F2F0]/12 dark:bg-[#2E2231]">
              <ImageWithFallback
                src={service.image}
                alt={service.imageAlt}
                loading="eager"
                titleFallback={service.name}
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="border-t border-[#403044]/10 p-5 text-xs text-[#756B73] dark:border-[#F7F2F0]/10 dark:text-[#CBBEC6]">
                <p>
                  <strong className="text-[#403044] dark:text-[#F7F2F0]">Suitable Guests:</strong>{' '}
                  {service.audience.join(' · ')}
                </p>
                <p className="mt-1.5">
                  <strong className="text-[#403044] dark:text-[#F7F2F0]">Session Timing:</strong>{' '}
                  {service.durationVerification}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Main 24-Section Structured Body */}
        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-8">
            {/* 5 & 6. What is this & History */}
            <section className="border-t border-[#403044]/12 pt-8 dark:border-[#F7F2F0]/12">
              <h2 className="font-display text-2xl font-semibold text-[#403044] dark:text-[#F7F2F0]">
                What Is {service.name}?
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#302A30] dark:text-[#E7DCE3]">
                {service.whatIsIt}
              </p>

              <h3 className="mt-6 font-display text-xl font-semibold text-[#403044] dark:text-[#F7F2F0]">
                Origin &amp; Tradition
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#756B73] dark:text-[#CBBEC6]">
                {service.originAndHistory}
              </p>
            </section>

            {/* 7. Techniques & 8. Detailed Process */}
            <section className="border-t border-[#403044]/12 pt-8 dark:border-[#F7F2F0]/12">
              <h2 className="font-display text-2xl font-semibold text-[#403044] dark:text-[#F7F2F0]">
                Core Techniques &amp; Step-by-Step Process
              </h2>

              <div className="mt-5 grid grid-cols-1 gap-8 md:grid-cols-2">
                <div>
                  <h3 className="text-sm font-semibold text-[#403044] dark:text-[#F7F2F0]">
                    Techniques Applied
                  </h3>
                  <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#756B73] dark:text-[#CBBEC6]">
                    {service.techniques.map((tech, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B77C82]" />
                        <span>{tech}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-[#403044] dark:text-[#F7F2F0]">
                    Session Sequence
                  </h3>
                  <ol className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#756B73] dark:text-[#CBBEC6]">
                    {service.processSteps.map((step, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="font-mono text-xs font-semibold tabular-nums text-[#B77C82]">
                          {String(idx + 1).padStart(2, '0')}.
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </section>

            {/* 9, 10 & 11. Expectations, Suitability & Relaxation Benefits */}
            <section className="border-t border-[#403044]/12 pt-8 dark:border-[#F7F2F0]/12">
              <h2 className="font-display text-2xl font-semibold text-[#403044] dark:text-[#F7F2F0]">
                What to Expect &amp; Potential Relaxation Benefits
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#302A30] dark:text-[#E7DCE3]">
                {service.expectations}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="rounded-xl border border-[#403044]/10 bg-[#FFFFFF] p-5 dark:border-[#F7F2F0]/10 dark:bg-[#2E2231]">
                  <h3 className="font-display text-lg font-semibold text-[#403044] dark:text-[#F7F2F0]">
                    Suitable Customer Preferences
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-[#756B73] dark:text-[#CBBEC6]">
                    {service.suitableFor.map((item, idx) => (
                      <li key={idx}>· {item}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-[#403044]/10 bg-[#FFFFFF] p-5 dark:border-[#F7F2F0]/10 dark:bg-[#2E2231]">
                  <h3 className="font-display text-lg font-semibold text-[#403044] dark:text-[#F7F2F0]">
                    Potential Relaxation Benefits
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-[#756B73] dark:text-[#CBBEC6]">
                    {service.relaxationBenefits.map((benefit, idx) => (
                      <li key={idx}>· {benefit}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* 12, 13, 14 & 15. Limitations, Precautions, Preparation & Aftercare */}
            <section className="border-t border-[#403044]/12 pt-8 dark:border-[#F7F2F0]/12">
              <h2 className="font-display text-2xl font-semibold text-[#403044] dark:text-[#F7F2F0]">
                Limitations, Precautions &amp; Care Guide
              </h2>

              <div className="mt-5 space-y-5 text-sm leading-relaxed">
                <div>
                  <h3 className="font-semibold text-[#403044] dark:text-[#F7F2F0]">
                    Scope &amp; Limitations
                  </h3>
                  <p className="mt-1 text-[#756B73] dark:text-[#CBBEC6]">{service.limitations}</p>
                </div>

                <div>
                  <h3 className="font-semibold text-[#403044] dark:text-[#F7F2F0]">Precautions</h3>
                  <ul className="mt-1.5 space-y-1.5 text-[#756B73] dark:text-[#CBBEC6]">
                    {service.precautions.map((p, idx) => (
                      <li key={idx}>· {p}</li>
                    ))}
                  </ul>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div>
                    <h3 className="font-semibold text-[#403044] dark:text-[#F7F2F0]">
                      Preparation Before Arrival
                    </h3>
                    <p className="mt-1 text-[#756B73] dark:text-[#CBBEC6]">{service.preparation}</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#403044] dark:text-[#F7F2F0]">
                      Post-Session Aftercare
                    </h3>
                    <p className="mt-1 text-[#756B73] dark:text-[#CBBEC6]">{service.aftercare}</p>
                  </div>
                </div>
              </div>
            </section>

            {/* 16, 17, 18 & 19. Hygiene, Privacy, Facilities & Duration */}
            <section className="border-t border-[#403044]/12 pt-8 dark:border-[#F7F2F0]/12">
              <h2 className="font-display text-2xl font-semibold text-[#403044] dark:text-[#F7F2F0]">
                Hygiene, Privacy &amp; Suite Facilities
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="rounded-xl border border-[#403044]/10 bg-[#FFFFFF] p-5 dark:border-[#F7F2F0]/10 dark:bg-[#2E2231]">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#403044] dark:text-[#F7F2F0]">
                    <ShieldCheck className="h-4 w-4 text-[#B77C82]" aria-hidden="true" />
                    <span>Hygiene Protocol</span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#756B73] dark:text-[#CBBEC6]">
                    {service.hygieneNote}
                  </p>
                </div>

                <div className="rounded-xl border border-[#403044]/10 bg-[#FFFFFF] p-5 dark:border-[#F7F2F0]/10 dark:bg-[#2E2231]">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#403044] dark:text-[#F7F2F0]">
                    <Lock className="h-4 w-4 text-[#B77C82]" aria-hidden="true" />
                    <span>Privacy &amp; Draping</span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#756B73] dark:text-[#CBBEC6]">
                    {service.privacyNote}
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-2 text-sm text-[#756B73] dark:text-[#CBBEC6]">
                <p>
                  <strong className="text-[#403044] dark:text-[#F7F2F0]">Facilities Involved:</strong>{' '}
                  {service.facilitiesInvolved}
                </p>
                <p>
                  <strong className="text-[#403044] dark:text-[#F7F2F0]">Duration &amp; Tariff:</strong>{' '}
                  {service.durationVerification} No estimated or unverified pricing is published online.
                </p>
              </div>
            </section>

            {/* 20. FAQs */}
            <section className="border-t border-[#403044]/12 pt-8 dark:border-[#F7F2F0]/12">
              <h2 className="font-display text-2xl font-semibold text-[#403044] dark:text-[#F7F2F0]">
                Frequently Asked Questions
              </h2>
              <div className="mt-5 space-y-5">
                {service.faqs.map((faq, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-[#403044]/10 bg-[#FFFFFF] p-5 dark:border-[#F7F2F0]/10 dark:bg-[#2E2231]"
                  >
                    <h3 className="text-sm font-semibold text-[#403044] dark:text-[#F7F2F0]">
                      {faq.question}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#756B73] dark:text-[#CBBEC6]">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* 22 & 23. Sidebar: Related Branch & Direct Contact */}
          <aside className="space-y-6 lg:col-span-4">
            <div className="sticky top-24 space-y-6">
              <div className="rounded-xl border border-[#403044]/12 bg-[#FFFFFF] p-6 dark:border-[#F7F2F0]/12 dark:bg-[#2E2231]">
                <p className="text-xs font-medium tracking-wider text-[#B77C82] uppercase">
                  Verified Branch Location
                </p>
                <h2 className="mt-2 font-display text-2xl font-semibold text-[#403044] dark:text-[#F7F2F0]">
                  The Royal Spa Thane
                </h2>
                <div className="mt-3 flex items-start gap-2.5 text-sm text-[#756B73] dark:text-[#CBBEC6]">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B77C82]" aria-hidden="true" />
                  <span>{BUSINESS_INFO.address.full}</span>
                </div>
                <p className="mt-3 text-xs text-[#756B73] dark:text-[#CBBEC6]">
                  {BUSINESS_INFO.hoursNotice}
                </p>

                <div className="mt-5 flex flex-col gap-2.5">
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#403044] px-4 py-2.5 text-sm font-medium text-[#FFFFFF] hover:bg-[#523E57] dark:bg-[#B77C82] dark:text-[#231926]"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span className="tabular-nums">Call {BUSINESS_INFO.phoneDisplay}</span>
                  </a>
                  <a
                    href={BUSINESS_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-[#403044]/20 px-4 py-2.5 text-sm font-medium text-[#403044] hover:border-[#B77C82] dark:border-[#F7F2F0]/20 dark:text-[#F7F2F0]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#B77C82]" aria-hidden="true" />
                    <span>Message on WhatsApp</span>
                  </a>
                  <Link
                    to="/locations/kapurbawdi/"
                    className="pt-1 text-center text-xs font-medium text-[#403044] underline-offset-4 hover:underline dark:text-[#F7F2F0]"
                  >
                    View Kapurbawdi &amp; Lake City Directions →
                  </Link>
                </div>
              </div>
            </div>
          </aside>
        </div>

        {/* 21. Related Services */}
        {related.length > 0 && (
          <section className="mt-16 border-t border-[#403044]/12 pt-12 dark:border-[#F7F2F0]/12">
            <h2 className="font-display text-3xl font-semibold text-[#403044] dark:text-[#F7F2F0]">
              Related Treatments at The Royal Spa Thane
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {related.map((rel) => (
                <ServiceCard key={rel.id} service={rel} compact />
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
