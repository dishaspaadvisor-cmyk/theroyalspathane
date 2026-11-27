import { useState } from 'react';
import { Info } from 'lucide-react';
import {
  FACILITY_DISCLOSURE_NOTES,
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  type GalleryCategory,
} from '../data/gallery';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { ImageWithFallback } from '../components/ui/ImageWithFallback';
import { buildBreadcrumbSchema, buildDaySpaSchema, useSeo } from '../lib/seo';

export function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('All');

  useSeo({
    title: 'Spa Gallery | Suites, Oils & Relaxation Spaces | The Royal Spa Thane',
    description:
      'Explore The Royal Spa Thane interior aesthetic—private massage suites, couples rooms, botanical oils, and honest facility verification disclosures.',
    canonicalPath: '/gallery/',
    schema: [
      buildDaySpaSchema(),
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Gallery', path: '/gallery/' },
      ]),
    ],
  });

  const visibleItems =
    selectedCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Gallery' }]} />

        <div className="max-w-3xl">
          <p className="text-xs font-medium tracking-wider text-[#B77C82] uppercase">
            Royal Botanical Elegance · Visual Showcase
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold text-[#403044] text-balance sm:text-5xl dark:text-[#F7F2F0]">
            Suites, Botanicals &amp; Atmosphere
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#756B73] dark:text-[#D5C9D0]">
            Curated interior and preparation photography showcasing our muted plum, dusty rose, and soft pearl palette. Note: illustrative concept images are labelled transparently below and never misrepresented as unverified amenities.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Gallery categories"
          className="mt-8 flex flex-wrap gap-2"
        >
          {GALLERY_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category}
              onClick={() => setSelectedCategory(category)}
              className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                selectedCategory === category
                  ? 'bg-[#403044] text-[#FFFFFF] dark:bg-[#B77C82] dark:text-[#231926]'
                  : 'border border-[#403044]/15 bg-[#FFFFFF] text-[#756B73] hover:text-[#403044] dark:border-[#F7F2F0]/15 dark:bg-[#2E2231] dark:text-[#CBBEC6]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item) => (
            <figure
              key={item.id}
              className="flex flex-col overflow-hidden rounded-xl border border-[#403044]/12 bg-[#FFFFFF] dark:border-[#F7F2F0]/12 dark:bg-[#2E2231]"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <ImageWithFallback
                  src={item.image}
                  alt={item.alt}
                  titleFallback={item.title}
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <p className="text-xs text-[#B77C82]">{item.category}</p>
                  <h2 className="mt-1 font-display text-xl font-semibold text-[#403044] dark:text-[#F7F2F0]">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#756B73] dark:text-[#CBBEC6]">
                    {item.caption}
                  </p>
                </div>
                <p className="mt-4 border-t border-[#403044]/10 pt-3 text-xs text-[#756B73] dark:border-[#F7F2F0]/10 dark:text-[#CBBEC6]">
                  {item.assetNote}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Transparent Disclosure for Jacuzzi & Hammam */}
        <section className="mt-14 rounded-xl border border-[#403044]/12 bg-[#FFFFFF] p-6 sm:p-8 dark:border-[#F7F2F0]/12 dark:bg-[#2E2231]">
          <div className="flex items-start gap-3">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#B77C82]" aria-hidden="true" />
            <div>
              <h2 className="font-display text-2xl font-semibold text-[#403044] dark:text-[#F7F2F0]">
                Specialty Facility Photography Disclosure
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-2">
                {FACILITY_DISCLOSURE_NOTES.map((item) => (
                  <div
                    key={item.facility}
                    className="rounded-lg border border-[#403044]/10 p-4 dark:border-[#F7F2F0]/10"
                  >
                    <p className="text-sm font-semibold text-[#403044] dark:text-[#F7F2F0]">
                      {item.facility} ·{' '}
                      <span className="font-normal text-[#B77C82]">{item.status}</span>
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#756B73] dark:text-[#CBBEC6]">
                      {item.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
