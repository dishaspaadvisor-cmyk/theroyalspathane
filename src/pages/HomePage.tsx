import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Phone,
  MessageCircle,
  MapPin,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  Clock,
  ChevronDown,
} from 'lucide-react';
import { motion } from 'motion/react';
import { BUSINESS_INFO, IMAGE_ASSETS } from '../data/businessInfo';
import { SERVICES } from '../data/services';
import { SERVICE_CATEGORIES } from '../data/serviceCategories';
import { GALLERY_ITEMS } from '../data/gallery';
import { OFFERS } from '../data/offers';
import { GENERAL_FAQS } from '../data/faqs';
import { GUEST_STANDARD_NOTES } from '../data/testimonials';
import { BLOG_POSTS } from '../data/blogPosts';
import { ServiceCard } from '../components/services/ServiceCard';
import { ImageWithFallback } from '../components/ui/ImageWithFallback';
import { buildDaySpaSchema, useSeo } from '../lib/seo';

const POPULAR_SLUGS = [
  'thai-massage-thane',
  'balinese-massage-thane',
  'deep-tissue-massage-thane',
  'swedish-massage-thane',
  'hot-stone-massage-thane',
  'couples-spa-experience-thane',
];

export function HomePage() {
  const [activeCategory, setActiveCategory] = useState<'A' | 'B' | 'C' | 'D' | 'E'>('A');
  const [openFaqId, setOpenFaqId] = useState<string>(GENERAL_FAQS[0].id);

  useSeo({
    title: 'The Royal Spa Thane | Best Spa & Massage Centre in Kapurbawdi, Thane',
    description:
      'Discover professional massage and relaxation experiences at The Royal Spa Thane, located at 3rd Floor, Lake City, Samata Nagar, Kapurbawdi Junction.',
    canonicalPath: '/',
    schema: buildDaySpaSchema(),
  });

  const popularServices = POPULAR_SLUGS.map((slug) => SERVICES.find((s) => s.slug === slug)).filter(
    (s): s is NonNullable<typeof s> => Boolean(s)
  );

  const categoryServices = SERVICES.filter((s) => s.categoryId === activeCategory);
  const activeCatMeta = SERVICE_CATEGORIES.find((c) => c.id === activeCategory);

  return (
    <div>
      {/* 1 & 2. Hero Section */}
      <section className="border-b border-[#403044]/10 bg-[#F7F2F0] py-12 sm:py-16 lg:py-20 dark:border-[#F7F2F0]/10 dark:bg-[#231926]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-center lg:col-span-6"
            >
              <p className="text-xs font-medium tracking-wider text-[#B77C82] uppercase">
                Lake City · Samata Nagar · Kapurbawdi Junction
              </p>
              <h1 className="mt-3 font-display text-4xl leading-[1.1] font-semibold text-[#403044] text-balance sm:text-5xl dark:text-[#F7F2F0]">
                A Refined Spa Experience in Kapurbawdi, Thane.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#756B73] dark:text-[#D5C9D0]">
                Discover professional massage and relaxation experiences at The Royal Spa, located at Lake City, Samata Nagar, near Kapurbawdi Junction. Thoughtfully designed suites for men, women, and couples.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/booking/"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#403044] px-6 py-3 text-sm font-medium text-[#FFFFFF] transition-colors hover:bg-[#523E57] whitespace-nowrap shrink-0 dark:bg-[#B77C82] dark:text-[#231926] dark:hover:bg-[#CFA0A5]"
                >
                  <span>Book Appointment</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/services/"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-[#403044]/20 px-5 py-3 text-sm font-medium text-[#403044] transition-colors hover:border-[#403044]/50 whitespace-nowrap shrink-0 dark:border-[#F7F2F0]/25 dark:text-[#F7F2F0]"
                >
                  <span>Browse 40+ Treatments</span>
                </Link>
              </div>
            </motion.div>

            <div className="lg:col-span-6">
              <div className="h-full overflow-hidden rounded-2xl border border-[#403044]/10 bg-[#FFFFFF] dark:border-[#F7F2F0]/10 dark:bg-[#2E2231]">
                <ImageWithFallback
                  src={IMAGE_ASSETS.heroSanctuary}
                  alt="Calm luxury spa massage room at The Royal Spa Thane in Kapurbawdi"
                  loading="eager"
                  className="aspect-[16/9] w-full object-cover lg:aspect-auto lg:h-full"
                />
              </div>
            </div>
          </div>

          {/* Grounded Practical Quick Strip below Hero Split */}
          <div className="mt-10 grid grid-cols-1 gap-4 border-t border-[#403044]/10 pt-8 sm:grid-cols-2 lg:grid-cols-4 dark:border-[#F7F2F0]/10">
            <div>
              <p className="text-xs font-medium text-[#756B73] dark:text-[#CBBEC6]">Verified Address</p>
              <p className="mt-1 text-sm font-medium text-[#302A30] dark:text-[#F7F2F0]">
                3rd Floor, Lake City, TA 04, Samata Nagar
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-[#756B73] dark:text-[#CBBEC6]">Direct Reception</p>
              <a
                href={BUSINESS_INFO.phoneHref}
                className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold tabular-nums text-[#403044] hover:text-[#B77C82] dark:text-[#F7F2F0]"
              >
                <Phone className="h-3.5 w-3.5 text-[#B77C82]" aria-hidden="true" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </div>
            <div>
              <p className="text-xs font-medium text-[#756B73] dark:text-[#CBBEC6]">Catalogue Breadth</p>
              <p className="mt-1 text-sm font-medium tabular-nums text-[#302A30] dark:text-[#F7F2F0]">
                40 Structured Spa &amp; Massage Entries
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-[#756B73] dark:text-[#CBBEC6]">Guest Scope</p>
              <p className="mt-1 text-sm font-medium text-[#302A30] dark:text-[#F7F2F0]">
                Men, Women &amp; Couples · Non-Medical
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Brand Introduction */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium tracking-wider text-[#B77C82] uppercase">
                Royal Botanical Elegance
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#403044] text-balance sm:text-4xl dark:text-[#F7F2F0]">
                Quiet Discipline &amp; Genuine Hospitality in Thane West.
              </h2>
            </div>
            <div className="space-y-4 text-base leading-relaxed text-[#756B73] lg:col-span-7 dark:text-[#D5C9D0]">
              <p>
                The Royal Spa Thane was designed for guests who seek legitimate, hygienic, and unhurried massage therapy without loud sales pressure or ambiguous standards. Positioned directly near Kapurbawdi Junction, our sanctuary welcomes working professionals, local residents, and couples into quiet enclosed suites.
              </p>
              <p>
                Every treatment blends natural botanical warmth with structured bodywork disciplines—from dry Traditional Thai stretching and Balinese sweeping oil strokes to Deep Tissue muscle release and soothing Foot Reflexology. We focus strictly on genuine relaxation wellness (non-medical and non-Ayurvedic).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Popular Services */}
      <section className="border-y border-[#403044]/10 bg-[#FFFFFF] py-16 sm:py-20 dark:border-[#F7F2F0]/10 dark:bg-[#1E1521]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium tracking-wider text-[#B77C82] uppercase">
                Guest Favourites
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#403044] sm:text-4xl dark:text-[#F7F2F0]">
                Popular Massage &amp; Spa Treatments
              </h2>
            </div>
            <Link
              to="/services/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#403044] hover:text-[#B77C82] whitespace-nowrap shrink-0 dark:text-[#F7F2F0]"
            >
              <span>View Full 40-Service Catalogue</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {popularServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Complete 40-Service Catalogue Preview by Category A–E */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wider text-[#B77C82] uppercase">
              Complete 40-Treatment Directory
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#403044] sm:text-4xl dark:text-[#F7F2F0]">
              Explore All 5 Treatment Categories
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#756B73] dark:text-[#D5C9D0]">
              Every treatment has its own dedicated page. Services requiring specialty equipment such as Jacuzzi or Hammam remain transparently marked Pending Confirmation until verified on-site.
            </p>
          </div>

          {/* Interactive Category Tabs */}
          <div
            role="tablist"
            aria-label="Spa treatment categories"
            className="mt-8 flex flex-wrap gap-2"
          >
            {SERVICE_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                role="tab"
                type="button"
                aria-selected={activeCategory === cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`rounded-md px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  activeCategory === cat.id
                    ? 'bg-[#403044] text-[#FFFFFF] dark:bg-[#B77C82] dark:text-[#231926]'
                    : 'border border-[#403044]/15 bg-[#FFFFFF] text-[#756B73] hover:text-[#403044] dark:border-[#F7F2F0]/15 dark:bg-[#2E2231] dark:text-[#CBBEC6] dark:hover:text-[#F7F2F0]'
                }`}
              >
                {cat.id}. {cat.shortName}
              </button>
            ))}
          </div>

          {activeCatMeta && (
            <div className="mt-6 rounded-xl border border-[#403044]/12 bg-[#FFFFFF] p-6 dark:border-[#F7F2F0]/12 dark:bg-[#2E2231]">
              <div className="flex flex-col justify-between gap-2 border-b border-[#403044]/10 pb-4 sm:flex-row sm:items-center dark:border-[#F7F2F0]/10">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-[#403044] dark:text-[#F7F2F0]">
                    {activeCatMeta.name}
                  </h3>
                  <p className="mt-1 text-sm text-[#756B73] dark:text-[#CBBEC6]">
                    {activeCatMeta.description}
                  </p>
                </div>
                <span className="text-xs font-medium tabular-nums text-[#756B73] whitespace-nowrap shrink-0 dark:text-[#CBBEC6]">
                  {categoryServices.length} Treatments
                </span>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                {categoryServices.map((item) => (
                  <Link
                    key={item.id}
                    to={`/services/${item.slug}/`}
                    className="flex items-start justify-between gap-4 rounded-lg border border-[#403044]/10 p-4 transition-colors hover:border-[#B77C82] dark:border-[#F7F2F0]/10 dark:hover:border-[#B77C82]"
                  >
                    <div>
                      <p className="text-sm font-semibold text-[#403044] dark:text-[#F7F2F0]">
                        {String(item.id).padStart(2, '0')}. {item.name}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#756B73] dark:text-[#CBBEC6]">
                        {item.shortSummary}
                      </p>
                    </div>
                    <span className="mt-0.5 inline-flex items-center gap-1 text-xs font-medium whitespace-nowrap shrink-0 text-[#403044] dark:text-[#E7DCE3]">
                      {item.status === 'Approved' ? (
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#403044] dark:text-[#B77C82]" />
                      ) : (
                        <Clock className="h-3.5 w-3.5 text-[#B77C82]" />
                      )}
                      <span>{item.status === 'Approved' ? 'Open' : 'Pending'}</span>
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 6, 7, 8 & 9. Why Choose The Royal Spa, Hygiene, Privacy & Verified Facilities */}
      <section className="border-y border-[#403044]/10 bg-[#FFFFFF] py-16 sm:py-20 dark:border-[#F7F2F0]/10 dark:bg-[#1E1521]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-6">
              <div>
                <p className="text-xs font-medium tracking-wider text-[#B77C82] uppercase">
                  Standards &amp; Conduct
                </p>
                <h2 className="mt-2 font-display text-3xl font-semibold text-[#403044] sm:text-4xl dark:text-[#F7F2F0]">
                  Hygiene, Privacy &amp; Honest Transparency
                </h2>
              </div>

              <ul className="space-y-4">
                {BUSINESS_INFO.hygieneStandards.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 border-b border-[#403044]/8 pb-3 text-sm leading-relaxed text-[#302A30] last:border-b-0 dark:border-[#F7F2F0]/10 dark:text-[#E7DCE3]"
                  >
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#B77C82]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-[#403044]/12 bg-[#F7F2F0] p-6 sm:p-8 lg:col-span-6 dark:border-[#F7F2F0]/12 dark:bg-[#2E2231]">
              <h3 className="font-display text-2xl font-semibold text-[#403044] dark:text-[#F7F2F0]">
                Branch Facility Disclosure
              </h3>
              <p className="mt-2 text-sm text-[#756B73] dark:text-[#CBBEC6]">
                We never claim unverified facilities online. Below is our live operational verification summary for Lake City, TA 04:
              </p>

              <div className="mt-6 space-y-4">
                {BUSINESS_INFO.facilitiesStatus.map((fac) => (
                  <div
                    key={fac.name}
                    className="border-b border-[#403044]/10 pb-3.5 last:border-b-0 last:pb-0 dark:border-[#F7F2F0]/10"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-[#403044] dark:text-[#F7F2F0]">
                        {fac.name}
                      </span>
                      <span className="text-xs font-medium text-[#756B73] dark:text-[#CBBEC6]">
                        {fac.verified ? 'Verified Active' : 'Pending Confirmation'}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#756B73] dark:text-[#CBBEC6]">
                      {fac.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Gallery Preview */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium tracking-wider text-[#B77C82] uppercase">
                Interior Atmosphere
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#403044] sm:text-4xl dark:text-[#F7F2F0]">
                Inside Our Botanical Sanctuary Aesthetic
              </h2>
            </div>
            <Link
              to="/gallery/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#403044] hover:text-[#B77C82] whitespace-nowrap shrink-0 dark:text-[#F7F2F0]"
            >
              <span>Open Full Gallery</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {GALLERY_ITEMS.slice(0, 3).map((item) => (
              <figure
                key={item.id}
                className="overflow-hidden rounded-xl border border-[#403044]/12 bg-[#FFFFFF] dark:border-[#F7F2F0]/12 dark:bg-[#2E2231]"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <ImageWithFallback
                    src={item.image}
                    alt={item.alt}
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="p-4">
                  <p className="text-xs text-[#756B73] dark:text-[#CBBEC6]">{item.category}</p>
                  <p className="mt-1 font-display text-lg font-semibold text-[#403044] dark:text-[#F7F2F0]">
                    {item.title}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 11 & 12. Guest Standards & Configurable Offers */}
      <section className="border-y border-[#403044]/10 bg-[#FFFFFF] py-16 sm:py-20 dark:border-[#F7F2F0]/10 dark:bg-[#1E1521]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium tracking-wider text-[#B77C82] uppercase">
                Guest Expectations
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#403044] dark:text-[#F7F2F0]">
                Designed Around Real Thane Guest Priorities
              </h2>
              <div className="mt-6 space-y-5">
                {GUEST_STANDARD_NOTES.map((note) => (
                  <div
                    key={note.id}
                    className="rounded-xl border border-[#403044]/12 bg-[#F7F2F0] p-5 dark:border-[#F7F2F0]/12 dark:bg-[#2E2231]"
                  >
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#756B73] dark:text-[#CBBEC6]">
                      <span className="font-semibold text-[#403044] dark:text-[#F7F2F0]">
                        {note.guestProfile}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{note.area}</span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#302A30] dark:text-[#E7DCE3]">
                      “{note.quote}”
                    </p>
                    <p className="mt-2 text-xs text-[#756B73] dark:text-[#CBBEC6]">
                      {note.transparencyNote}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <p className="text-xs font-medium tracking-wider text-[#B77C82] uppercase">
                Privileges &amp; Packages
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#403044] dark:text-[#F7F2F0]">
                Configurable Spa Offers
              </h2>
              <div className="mt-6 space-y-4">
                {OFFERS.slice(0, 3).map((offer) => (
                  <div
                    key={offer.id}
                    className="rounded-xl border border-[#403044]/12 p-5 dark:border-[#F7F2F0]/12 dark:bg-[#2E2231]"
                  >
                    <p className="text-xs text-[#B77C82]">{offer.category}</p>
                    <h3 className="mt-1 font-display text-xl font-semibold text-[#403044] dark:text-[#F7F2F0]">
                      {offer.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#756B73] dark:text-[#CBBEC6]">
                      {offer.summary}
                    </p>
                  </div>
                ))}
              </div>
              <Link
                to="/offers/"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#403044] hover:text-[#B77C82] dark:text-[#F7F2F0]"
              >
                <span>View All Offers &amp; Terms</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Journal Highlights */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium tracking-wider text-[#B77C82] uppercase">
                Educational Journal
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#403044] sm:text-4xl dark:text-[#F7F2F0]">
                Guides to Choosing Your Massage
              </h2>
            </div>
            <Link
              to="/journal/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#403044] hover:text-[#B77C82] whitespace-nowrap shrink-0 dark:text-[#F7F2F0]"
            >
              <span>Read All 16 Guides</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {BLOG_POSTS.slice(0, 3).map((post) => (
              <article
                key={post.slug}
                className="flex flex-col justify-between rounded-xl border border-[#403044]/12 bg-[#FFFFFF] p-6 dark:border-[#F7F2F0]/12 dark:bg-[#2E2231]"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#756B73] dark:text-[#CBBEC6]">
                    <span>{post.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="mt-2.5 font-display text-xl font-semibold leading-snug text-[#403044] dark:text-[#F7F2F0]">
                    <Link to={`/journal/${post.slug}/`} className="hover:text-[#B77C82]">
                      {post.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#756B73] dark:text-[#CBBEC6]">
                    {post.excerpt}
                  </p>
                </div>
                <Link
                  to={`/journal/${post.slug}/`}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#403044] hover:text-[#B77C82] dark:text-[#F7F2F0]"
                >
                  <span>Read Article</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 13 & 14. Location & Directions + FAQs */}
      <section className="border-t border-[#403044]/10 bg-[#FFFFFF] py-16 sm:py-20 dark:border-[#F7F2F0]/10 dark:bg-[#1E1521]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Location Card */}
            <div className="lg:col-span-6">
              <p className="text-xs font-medium tracking-wider text-[#B77C82] uppercase">
                Visit Kapurbawdi Junction
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#403044] dark:text-[#F7F2F0]">
                Location &amp; Nearby Landmarks
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#756B73] dark:text-[#CBBEC6]">
                {BUSINESS_INFO.address.full}
              </p>

              <ul className="mt-5 space-y-2 text-sm text-[#302A30] dark:text-[#E7DCE3]">
                {BUSINESS_INFO.landmarks.map((lm) => (
                  <li key={lm} className="flex items-start gap-2">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B77C82]" aria-hidden="true" />
                    <span>{lm}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 overflow-hidden rounded-xl border border-[#403044]/12 dark:border-[#F7F2F0]/12">
                <iframe
                  title="The Royal Spa Thane Map Location at Lake City Kapurbawdi"
                  src={BUSINESS_INFO.googleMapsEmbedUrl}
                  loading="lazy"
                  className="h-64 w-full border-0"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            {/* FAQs Accordion */}
            <div className="lg:col-span-6">
              <p className="text-xs font-medium tracking-wider text-[#B77C82] uppercase">
                Frequently Asked Questions
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#403044] dark:text-[#F7F2F0]">
                Before Your First Visit
              </h2>

              <div className="mt-6 divide-y divide-[#403044]/12 border-y border-[#403044]/12 dark:divide-[#F7F2F0]/12 dark:border-[#F7F2F0]/12">
                {GENERAL_FAQS.map((faq) => {
                  const isOpen = openFaqId === faq.id;
                  return (
                    <div key={faq.id} className="py-4">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                        className="flex w-full items-center justify-between gap-4 text-left text-sm font-semibold text-[#403044] dark:text-[#F7F2F0]"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-[#B77C82] transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      {isOpen && (
                        <p className="mt-2.5 text-sm leading-relaxed text-[#756B73] dark:text-[#CBBEC6]">
                          {faq.answer}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 15 & 16. Final Booking CTA Band */}
          <div className="mt-16 rounded-2xl bg-[#403044] p-8 text-[#F7F2F0] sm:p-10 dark:bg-[#2E2231]">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="inline-flex items-center gap-1.5 text-xs font-medium tracking-wider text-[#B77C82] uppercase">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Appointments &amp; Enquiries</span>
                </p>
                <h2 className="mt-2 font-display text-3xl font-semibold text-[#FFFFFF] text-balance">
                  Reserve Your Private Suite in Kapurbawdi, Thane
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#E7DCE3]">
                  Call or message our reception desk to confirm slot timing, session length, and preferred therapist availability.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#B77C82] px-5 py-2.5 text-sm font-semibold text-[#231926] transition-colors hover:bg-[#CFA0A5] whitespace-nowrap"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span className="tabular-nums">{BUSINESS_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={BUSINESS_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#F7F2F0]/30 px-5 py-2.5 text-sm font-medium text-[#FFFFFF] transition-colors hover:bg-[#FFFFFF]/10 whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
                <Link
                  to="/booking/"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#FFFFFF] px-5 py-2.5 text-sm font-semibold text-[#403044] transition-colors hover:bg-[#F7F2F0] whitespace-nowrap"
                >
                  <span>Request Slot Online</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
