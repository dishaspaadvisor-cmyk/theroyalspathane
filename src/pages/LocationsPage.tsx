import { Link } from 'react-router-dom';
import { MapPin, ArrowRight, Phone } from 'lucide-react';
import { LOCATIONS } from '../data/locations';
import { BUSINESS_INFO } from '../data/businessInfo';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { buildBreadcrumbSchema, buildDaySpaSchema, useSeo } from '../lib/seo';

export function LocationsPage() {
  useSeo({
    title: 'Locations & Service Areas in Thane | The Royal Spa Kapurbawdi',
    description:
      'Find The Royal Spa Thane at 3rd Floor, Lake City, TA 04, Samata Nagar, Kapurbawdi Junction. Serving Majiwada, Ghodbunder Road, Vartak Nagar, and Thane West.',
    canonicalPath: '/locations/',
    schema: [
      buildDaySpaSchema(),
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Locations', path: '/locations/' },
      ]),
    ],
  });

  const primaryLocations = LOCATIONS.filter((l) => l.type !== 'Nearby Service Area');
  const nearbyAreas = LOCATIONS.filter((l) => l.type === 'Nearby Service Area');

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Locations' }]} />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-6">
            <p className="text-xs font-medium tracking-wider text-[#B77C82] uppercase">
              Verified Single-Branch Sanctuary
            </p>
            <h1 className="mt-2 font-display text-4xl font-semibold text-[#403044] text-balance sm:text-5xl dark:text-[#F7F2F0]">
              Our Thane Sanctuary at Kapurbawdi Junction
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#756B73] dark:text-[#D5C9D0]">
              The Royal Spa Thane operates one verified physical branch located centrally at{' '}
              <strong className="text-[#403044] dark:text-[#F7F2F0]">
                {BUSINESS_INFO.address.full}
              </strong>
              . We welcome guests travelling from across Thane West, Ghodbunder Road, and the Eastern Express Highway corridor.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#403044] px-5 py-2.5 text-sm font-medium text-[#FFFFFF] dark:bg-[#B77C82] dark:text-[#231926]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span className="tabular-nums">{BUSINESS_INFO.phoneDisplay}</span>
              </a>
              <a
                href={BUSINESS_INFO.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#403044]/20 px-5 py-2.5 text-sm font-medium text-[#403044] dark:border-[#F7F2F0]/25 dark:text-[#F7F2F0]"
              >
                <MapPin className="h-4 w-4 text-[#B77C82]" aria-hidden="true" />
                <span>Open in Google Maps</span>
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-[#403044]/12 lg:col-span-6 dark:border-[#F7F2F0]/12">
            <iframe
              title="The Royal Spa Thane Kapurbawdi Location"
              src={BUSINESS_INFO.googleMapsEmbedUrl}
              loading="lazy"
              className="h-72 w-full border-0"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        {/* Primary Location Guides */}
        <section className="mt-14">
          <h2 className="font-display text-3xl font-semibold text-[#403044] dark:text-[#F7F2F0]">
            Primary Local Guides
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {primaryLocations.map((loc) => (
              <Link
                key={loc.slug}
                to={`/locations/${loc.slug}/`}
                className="group flex flex-col justify-between rounded-xl border border-[#403044]/12 bg-[#FFFFFF] p-6 transition-colors hover:border-[#B77C82] dark:border-[#F7F2F0]/12 dark:bg-[#2E2231]"
              >
                <div>
                  <p className="text-xs text-[#B77C82]">{loc.travelTimeNote}</p>
                  <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#403044] group-hover:text-[#B77C82] dark:text-[#F7F2F0]">
                    {loc.h1}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#756B73] dark:text-[#CBBEC6]">
                    {loc.intro}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#403044] dark:text-[#F7F2F0]">
                  <span>View Directions &amp; FAQs</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Nearby Service Areas */}
        <section className="mt-14 border-t border-[#403044]/12 pt-12 dark:border-[#F7F2F0]/12">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-semibold text-[#403044] dark:text-[#F7F2F0]">
              Nearby Thane Neighbourhoods We Serve
            </h2>
            <p className="mt-2 text-sm text-[#756B73] dark:text-[#CBBEC6]">
              For full clarity, we do not operate satellite branches inside these neighbourhoods—each guide below provides honest driving routes directly to our Lake City, Kapurbawdi branch.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {nearbyAreas.map((area) => (
              <Link
                key={area.slug}
                to={`/locations/${area.slug}/`}
                className="rounded-xl border border-[#403044]/12 bg-[#FFFFFF] p-5 transition-colors hover:border-[#B77C82] dark:border-[#F7F2F0]/12 dark:bg-[#2E2231]"
              >
                <p className="text-xs text-[#756B73] dark:text-[#CBBEC6]">{area.travelTimeNote}</p>
                <h3 className="mt-1 font-display text-xl font-semibold text-[#403044] dark:text-[#F7F2F0]">
                  {area.name}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#756B73] dark:text-[#CBBEC6]">
                  {area.directionsSummary}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
