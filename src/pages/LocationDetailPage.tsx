import { Link, useParams } from 'react-router-dom';
import { MapPin, Phone, MessageCircle, ArrowRight, Compass } from 'lucide-react';
import { getLocationBySlug } from '../data/locations';
import { getServiceBySlug } from '../data/services';
import { BUSINESS_INFO, IMAGE_ASSETS } from '../data/businessInfo';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { ImageWithFallback } from '../components/ui/ImageWithFallback';
import { ServiceCard } from '../components/services/ServiceCard';
import { buildBreadcrumbSchema, buildDaySpaSchema, useSeo } from '../lib/seo';

export function LocationDetailPage() {
  const { slug = '' } = useParams();
  const location = getLocationBySlug(slug);

  useSeo(
    location
      ? {
          title: location.seoTitle,
          description: location.seoDescription,
          canonicalPath: `/locations/${location.slug}/`,
          schema: [
            buildDaySpaSchema(),
            buildBreadcrumbSchema([
              { name: 'Home', path: '/' },
              { name: 'Locations', path: '/locations/' },
              { name: location.name, path: `/locations/${location.slug}/` },
            ]),
            {
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: location.faqs.map((f) => ({
                '@type': 'Question',
                name: f.question,
                acceptedAnswer: { '@type': 'Answer', text: f.answer },
              })),
            },
          ],
        }
      : {
          title: 'Location Not Found | The Royal Spa Thane',
          description: 'Visit The Royal Spa Thane at 3rd Floor, Lake City, Samata Nagar, Kapurbawdi Junction.',
          canonicalPath: '/locations/',
        }
  );

  if (!location) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center">
        <h1 className="font-display text-4xl font-semibold text-[#403044] dark:text-[#F7F2F0]">
          Location Guide Not Found
        </h1>
        <Link
          to="/locations/"
          className="mt-6 inline-flex rounded-md bg-[#403044] px-5 py-2.5 text-sm font-medium text-[#FFFFFF]"
        >
          View All Thane Location Guides
        </Link>
      </div>
    );
  }

  const featuredServices = location.featuredServiceSlugs
    .map((s) => getServiceBySlug(s))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <div className="py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Locations', to: '/locations/' },
            { label: location.name },
          ]}
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-wider text-[#B77C82] uppercase">
              {location.type} · {location.travelTimeNote}
            </p>
            <h1 className="mt-2 font-display text-3xl leading-[1.12] font-semibold text-[#403044] text-balance sm:text-5xl dark:text-[#F7F2F0]">
              {location.h1}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#302A30] dark:text-[#E7DCE3]">
              {location.intro}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#756B73] dark:text-[#CBBEC6]">
              {location.localContext}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/booking/"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#403044] px-6 py-3 text-sm font-medium text-[#FFFFFF] hover:bg-[#523E57] dark:bg-[#B77C82] dark:text-[#231926]"
              >
                <span>Request Appointment</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#403044]/20 px-5 py-3 text-sm font-medium text-[#403044] dark:border-[#F7F2F0]/25 dark:text-[#F7F2F0]"
              >
                <Phone className="h-4 w-4 text-[#B77C82]" aria-hidden="true" />
                <span className="tabular-nums">{BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#403044]/12 bg-[#FFFFFF] lg:col-span-5 dark:border-[#F7F2F0]/12 dark:bg-[#2E2231]">
            <ImageWithFallback
              src={IMAGE_ASSETS.receptionLounge}
              alt="The Royal Spa Thane sanctuary interior at Lake City Kapurbawdi"
              loading="eager"
              className="aspect-[16/9] w-full object-cover"
            />
            <div className="p-5 text-sm">
              <p className="text-xs font-medium text-[#B77C82]">Verified Branch Address</p>
              <p className="mt-1 font-medium text-[#403044] dark:text-[#F7F2F0]">
                {BUSINESS_INFO.address.full}
              </p>
              <p className="mt-2 text-xs text-[#756B73] dark:text-[#CBBEC6]">
                {BUSINESS_INFO.hoursNotice}
              </p>
            </div>
          </div>
        </div>

        {/* Landmarks, Directions & Map */}
        <section className="mt-14 grid grid-cols-1 gap-8 border-t border-[#403044]/12 pt-10 lg:grid-cols-12 dark:border-[#F7F2F0]/12">
          <div className="space-y-5 lg:col-span-6">
            <h2 className="font-display text-2xl font-semibold text-[#403044] dark:text-[#F7F2F0]">
              Directions &amp; Nearby Landmarks
            </h2>
            <div className="rounded-xl border border-[#403044]/10 bg-[#FFFFFF] p-5 dark:border-[#F7F2F0]/10 dark:bg-[#2E2231]">
              <div className="flex items-start gap-2.5 text-sm text-[#302A30] dark:text-[#E7DCE3]">
                <Compass className="mt-0.5 h-4 w-4 shrink-0 text-[#B77C82]" aria-hidden="true" />
                <span>{location.directionsSummary}</span>
              </div>
            </div>
            <ul className="space-y-2.5 text-sm text-[#756B73] dark:text-[#CBBEC6]">
              {location.landmarks.map((lm) => (
                <li key={lm} className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B77C82]" aria-hidden="true" />
                  <span>{lm}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={BUSINESS_INFO.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#403044] underline-offset-4 hover:underline dark:text-[#F7F2F0]"
              >
                <span>Open Directions on Google Maps</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={BUSINESS_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#403044] underline-offset-4 hover:underline dark:text-[#F7F2F0]"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#B77C82]" aria-hidden="true" />
                <span>Ask Reception on WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-[#403044]/12 lg:col-span-6 dark:border-[#F7F2F0]/12">
            <iframe
              title={`Map to The Royal Spa Thane from ${location.name}`}
              src={BUSINESS_INFO.googleMapsEmbedUrl}
              loading="lazy"
              className="h-72 w-full border-0"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </section>

        {/* Popular Services for Area */}
        <section className="mt-14 border-t border-[#403044]/12 pt-10 dark:border-[#F7F2F0]/12">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <h2 className="font-display text-3xl font-semibold text-[#403044] dark:text-[#F7F2F0]">
              Popular Treatments Chosen by {location.name} Guests
            </h2>
            <Link
              to="/services/"
              className="text-sm font-semibold text-[#403044] hover:text-[#B77C82] dark:text-[#F7F2F0]"
            >
              View All 40 Services →
            </Link>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredServices.map((svc) => (
              <ServiceCard key={svc.id} service={svc} compact />
            ))}
          </div>
        </section>

        {/* Local FAQs */}
        <section className="mt-14 border-t border-[#403044]/12 pt-10 dark:border-[#F7F2F0]/12">
          <h2 className="font-display text-2xl font-semibold text-[#403044] dark:text-[#F7F2F0]">
            Local Questions for {location.name} Visitors
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
            {location.faqs.map((faq, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-[#403044]/12 bg-[#FFFFFF] p-5 dark:border-[#F7F2F0]/12 dark:bg-[#2E2231]"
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
    </div>
  );
}
