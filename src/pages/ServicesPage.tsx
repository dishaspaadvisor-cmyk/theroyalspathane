import { useMemo, useState } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import { SERVICES, type ServiceAudience, type ServiceStatus } from '../data/services';
import { SERVICE_CATEGORIES } from '../data/serviceCategories';
import { ServiceCard } from '../components/services/ServiceCard';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { buildBreadcrumbSchema, buildDaySpaSchema, useSeo } from '../lib/seo';

export function ServicesPage() {
  const [query, setQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'ALL' | 'A' | 'B' | 'C' | 'D' | 'E'>('ALL');
  const [statusFilter, setStatusFilter] = useState<'ALL' | ServiceStatus>('ALL');
  const [audienceFilter, setAudienceFilter] = useState<'ALL' | ServiceAudience>('ALL');

  useSeo({
    title: 'All 40 Spa & Massage Services in Thane | The Royal Spa Kapurbawdi',
    description:
      'Browse the complete 40-treatment spa and massage catalogue at The Royal Spa Thane—Thai, Balinese, Deep Tissue, Swedish, Four-Hand, Body Scrubs, and Couples Rituals.',
    canonicalPath: '/services/',
    schema: [
      buildDaySpaSchema(),
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services/' },
      ]),
    ],
  });

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SERVICES.filter((item) => {
      if (categoryFilter !== 'ALL' && item.categoryId !== categoryFilter) return false;
      if (statusFilter !== 'ALL' && item.status !== statusFilter) return false;
      if (audienceFilter !== 'ALL' && !item.audience.includes(audienceFilter)) return false;
      if (q) {
        const hay = `${item.name} ${item.shortSummary} ${item.primaryKeyword}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [query, categoryFilter, statusFilter, audienceFilter]);

  const approvedCount = SERVICES.filter((s) => s.status === 'Approved').length;
  const pendingCount = SERVICES.filter((s) => s.status === 'Pending Confirmation').length;

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Services Catalogue' }]} />

        <div className="max-w-3xl">
          <p className="text-xs font-medium tracking-wider text-[#B77C82] uppercase">
            Master Treatment Directory · 40 Entries
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold text-[#403044] text-balance sm:text-5xl dark:text-[#F7F2F0]">
            Complete Spa &amp; Massage Catalogue
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#756B73] dark:text-[#D5C9D0]">
            Explore all 40 international, targeted, multi-hand, and body-polish treatments curated for The Royal Spa Thane. Currently{' '}
            <span className="font-semibold tabular-nums text-[#403044] dark:text-[#F7F2F0]">
              {approvedCount}
            </span>{' '}
            treatments are verified available for appointment enquiry, while{' '}
            <span className="font-semibold tabular-nums text-[#403044] dark:text-[#F7F2F0]">
              {pendingCount}
            </span>{' '}
            specialty facility rituals remain marked Pending Confirmation with booking disabled.
          </p>
        </div>

        {/* Search and Filter Controls */}
        <div className="mt-8 rounded-xl border border-[#403044]/12 bg-[#FFFFFF] p-5 sm:p-6 dark:border-[#F7F2F0]/12 dark:bg-[#2E2231]">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="relative lg:col-span-5">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#756B73]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Thai, Balinese, Deep Tissue, Scrub..."
                aria-label="Search spa treatments"
                className="w-full rounded-md border border-[#403044]/20 bg-[#F7F2F0] py-2.5 pr-4 pl-10 text-sm text-[#302A30] placeholder:text-[#756B73] focus:border-[#B77C82] focus:outline-none dark:border-[#F7F2F0]/20 dark:bg-[#231926] dark:text-[#F7F2F0] dark:placeholder:text-[#CBBEC6]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2 lg:col-span-7 lg:justify-end">
              <span className="inline-flex items-center gap-1.5 text-xs text-[#756B73] dark:text-[#CBBEC6]">
                <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Status:</span>
              </span>
              {(['ALL', 'Approved', 'Pending Confirmation'] as const).map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setStatusFilter(status)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    statusFilter === status
                      ? 'bg-[#403044] text-[#FFFFFF] dark:bg-[#B77C82] dark:text-[#231926]'
                      : 'border border-[#403044]/15 text-[#756B73] hover:text-[#403044] dark:border-[#F7F2F0]/15 dark:text-[#CBBEC6]'
                  }`}
                >
                  {status === 'ALL' ? 'All Statuses' : status}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#403044]/10 pt-4 dark:border-[#F7F2F0]/10">
            <button
              type="button"
              onClick={() => setCategoryFilter('ALL')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                categoryFilter === 'ALL'
                  ? 'bg-[#403044] text-[#FFFFFF] dark:bg-[#B77C82] dark:text-[#231926]'
                  : 'border border-[#403044]/15 text-[#756B73] hover:text-[#403044] dark:border-[#F7F2F0]/15 dark:text-[#CBBEC6]'
              }`}
            >
              All 5 Categories
            </button>
            {SERVICE_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategoryFilter(cat.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  categoryFilter === cat.id
                    ? 'bg-[#403044] text-[#FFFFFF] dark:bg-[#B77C82] dark:text-[#231926]'
                    : 'border border-[#403044]/15 text-[#756B73] hover:text-[#403044] dark:border-[#F7F2F0]/15 dark:text-[#CBBEC6]'
                }`}
              >
                {cat.id}. {cat.shortName}
              </button>
            ))}
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="text-xs text-[#756B73] dark:text-[#CBBEC6]">Guest Focus:</span>
            {(['ALL', 'Men', 'Women', 'Couples', 'Working Professionals'] as const).map((aud) => (
              <button
                key={aud}
                type="button"
                onClick={() => setAudienceFilter(aud)}
                className={`rounded px-2.5 py-1 text-xs transition-colors whitespace-nowrap shrink-0 ${
                  audienceFilter === aud
                    ? 'bg-[#B77C82]/25 font-semibold text-[#403044] dark:text-[#F7F2F0]'
                    : 'text-[#756B73] hover:text-[#403044] dark:text-[#CBBEC6]'
                }`}
              >
                {aud === 'ALL' ? 'Everyone' : aud}
              </button>
            ))}
          </div>
        </div>

        {/* Result Count */}
        <p className="mt-6 text-xs font-medium tabular-nums text-[#756B73] dark:text-[#CBBEC6]">
          Showing {filtered.length} of {SERVICES.length} treatments
        </p>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-xl border border-[#403044]/12 bg-[#FFFFFF] p-10 text-center dark:border-[#F7F2F0]/12 dark:bg-[#2E2231]">
            <p className="font-display text-2xl font-semibold text-[#403044] dark:text-[#F7F2F0]">
              No matching treatments found
            </p>
            <p className="mt-2 text-sm text-[#756B73] dark:text-[#CBBEC6]">
              Try clearing your search or switching category filters to view all 40 spa treatments.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setCategoryFilter('ALL');
                setStatusFilter('ALL');
                setAudienceFilter('ALL');
              }}
              className="mt-5 rounded-md bg-[#403044] px-4 py-2 text-xs font-medium text-[#FFFFFF] dark:bg-[#B77C82] dark:text-[#231926]"
            >
              Reset All Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
