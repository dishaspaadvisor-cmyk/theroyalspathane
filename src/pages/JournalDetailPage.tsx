import { Link, useParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { getBlogPostBySlug } from '../data/blogPosts';
import { getServiceBySlug } from '../data/services';
import { BUSINESS_INFO } from '../data/businessInfo';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { ImageWithFallback } from '../components/ui/ImageWithFallback';
import { ServiceCard } from '../components/services/ServiceCard';
import { buildAbsoluteUrl, buildBreadcrumbSchema, useSeo } from '../lib/seo';

export function JournalDetailPage() {
  const { slug = '' } = useParams();
  const post = getBlogPostBySlug(slug);

  useSeo(
    post
      ? {
          title: post.seoTitle,
          description: post.seoDescription,
          canonicalPath: `/journal/${post.slug}/`,
          ogType: 'article',
          schema: [
            buildBreadcrumbSchema([
              { name: 'Home', path: '/' },
              { name: 'Journal', path: '/journal/' },
              { name: post.title, path: `/journal/${post.slug}/` },
            ]),
            {
              '@context': 'https://schema.org',
              '@type': 'Article',
              headline: post.title,
              description: post.seoDescription,
              mainEntityOfPage: buildAbsoluteUrl(`/journal/${post.slug}/`),
              publisher: {
                '@type': 'Organization',
                name: BUSINESS_INFO.fullBrandName,
                url: BUSINESS_INFO.primaryDomain,
              },
            },
          ],
        }
      : {
          title: 'Article Not Found | The Royal Spa Thane Journal',
          description: 'Read educational massage and spa guides from The Royal Spa Thane.',
          canonicalPath: '/journal/',
        }
  );

  if (!post) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center">
        <h1 className="font-display text-4xl font-semibold text-[#403044] dark:text-[#F7F2F0]">
          Article Not Found
        </h1>
        <Link
          to="/journal/"
          className="mt-6 inline-flex rounded-md bg-[#403044] px-5 py-2.5 text-sm font-medium text-[#FFFFFF]"
        >
          Back to Wellness Journal
        </Link>
      </div>
    );
  }

  const relatedServices = post.relatedServiceSlugs
    .map((s) => getServiceBySlug(s))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <article className="py-10 sm:py-14">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Journal', to: '/journal/' },
            { label: post.title },
          ]}
        />

        <div className="flex flex-wrap items-center gap-2 text-xs text-[#756B73] dark:text-[#CBBEC6]">
          <span className="font-semibold text-[#B77C82]">{post.category}</span>
          <span aria-hidden="true">·</span>
          <span>{post.publishedDate}</span>
          <span aria-hidden="true">·</span>
          <span>{post.readTime}</span>
        </div>

        <h1 className="mt-3 font-display text-3xl leading-[1.14] font-semibold text-[#403044] text-balance sm:text-5xl dark:text-[#F7F2F0]">
          {post.title}
        </h1>

        <p className="mt-4 text-lg leading-relaxed text-[#756B73] dark:text-[#D5C9D0]">
          {post.excerpt}
        </p>

        <div className="mt-8 overflow-hidden rounded-2xl border border-[#403044]/12 dark:border-[#F7F2F0]/12">
          <ImageWithFallback
            src={post.image}
            alt={post.imageAlt}
            loading="eager"
            className="aspect-[16/9] w-full object-cover"
          />
        </div>

        <div className="mt-10 space-y-8">
          {post.sections.map((section, idx) => (
            <section key={idx} className="space-y-3">
              <h2 className="font-display text-2xl font-semibold text-[#403044] sm:text-3xl dark:text-[#F7F2F0]">
                {section.heading}
              </h2>
              {section.paragraphs.map((p, pIdx) => (
                <p
                  key={pIdx}
                  className="text-base leading-relaxed text-[#302A30] dark:text-[#E7DCE3]"
                >
                  {p}
                </p>
              ))}
            </section>
          ))}
        </div>

        {/* Helpful CTA */}
        <div className="mt-12 rounded-xl border border-[#403044]/12 bg-[#FFFFFF] p-6 sm:p-8 dark:border-[#F7F2F0]/12 dark:bg-[#2E2231]">
          <h2 className="font-display text-2xl font-semibold text-[#403044] dark:text-[#F7F2F0]">
            Ready to Plan Your Visit in Kapurbawdi, Thane?
          </h2>
          <p className="mt-2 text-sm text-[#756B73] dark:text-[#CBBEC6]">
            Visit us at {BUSINESS_INFO.address.full} or request an appointment slot online.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              to="/booking/"
              className="inline-flex items-center gap-2 rounded-md bg-[#403044] px-5 py-2.5 text-sm font-medium text-[#FFFFFF] dark:bg-[#B77C82] dark:text-[#231926]"
            >
              <span>Request Appointment</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/services/"
              className="inline-flex items-center rounded-md border border-[#403044]/20 px-5 py-2.5 text-sm font-medium text-[#403044] dark:border-[#F7F2F0]/20 dark:text-[#F7F2F0]"
            >
              Browse All 40 Treatments
            </Link>
          </div>
        </div>

        {/* Related Services */}
        {relatedServices.length > 0 && (
          <section className="mt-12 border-t border-[#403044]/12 pt-10 dark:border-[#F7F2F0]/12">
            <h2 className="font-display text-2xl font-semibold text-[#403044] dark:text-[#F7F2F0]">
              Related Treatments Mentioned in This Guide
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
              {relatedServices.map((svc) => (
                <ServiceCard key={svc.id} service={svc} compact />
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
