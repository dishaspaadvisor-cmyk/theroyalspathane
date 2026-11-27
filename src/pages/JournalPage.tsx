import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BLOG_POSTS } from '../data/blogPosts';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { ImageWithFallback } from '../components/ui/ImageWithFallback';
import { buildBreadcrumbSchema, buildDaySpaSchema, useSeo } from '../lib/seo';

export function JournalPage() {
  const categories = ['All', ...Array.from(new Set(BLOG_POSTS.map((p) => p.category)))];
  const [selectedCat, setSelectedCat] = useState('All');

  useSeo({
    title: 'Spa & Massage Wellness Journal | The Royal Spa Thane',
    description:
      'Original Indian English spa guides comparing Thai vs Balinese, Deep Tissue vs Swedish, Spa Hygiene, Reflexology, and Kapurbawdi visitor tips.',
    canonicalPath: '/journal/',
    schema: [
      buildDaySpaSchema(),
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Journal', path: '/journal/' },
      ]),
    ],
  });

  const visiblePosts =
    selectedCat === 'All'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((post) => post.category === selectedCat);

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Journal' }]} />

        <div className="max-w-3xl">
          <p className="text-xs font-medium tracking-wider text-[#B77C82] uppercase">
            Educational Guides · {BLOG_POSTS.length} Articles
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold text-[#403044] text-balance sm:text-5xl dark:text-[#F7F2F0]">
            The Royal Spa Wellness Journal
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#756B73] dark:text-[#D5C9D0]">
            Clear, honest guides written for Thane visitors—explaining bodywork traditions, hygiene markers, first-visit expectations, and how to choose the right treatment without hype.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCat(cat)}
              className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                selectedCat === cat
                  ? 'bg-[#403044] text-[#FFFFFF] dark:bg-[#B77C82] dark:text-[#231926]'
                  : 'border border-[#403044]/15 bg-[#FFFFFF] text-[#756B73] hover:text-[#403044] dark:border-[#F7F2F0]/15 dark:bg-[#2E2231] dark:text-[#CBBEC6]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visiblePosts.map((post) => (
            <article
              key={post.slug}
              className="group flex flex-col overflow-hidden rounded-xl border border-[#403044]/12 bg-[#FFFFFF] dark:border-[#F7F2F0]/12 dark:bg-[#2E2231]"
            >
              <Link to={`/journal/${post.slug}/`} className="block aspect-[4/3] overflow-hidden">
                <ImageWithFallback
                  src={post.image}
                  alt={post.imageAlt}
                  titleFallback={post.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </Link>
              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#756B73] dark:text-[#CBBEC6]">
                    <span>{post.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{post.publishedDate}</span>
                    <span aria-hidden="true">·</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h2 className="mt-2.5 font-display text-xl font-semibold leading-snug text-[#403044] dark:text-[#F7F2F0]">
                    <Link to={`/journal/${post.slug}/`} className="hover:text-[#B77C82]">
                      {post.title}
                    </Link>
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#756B73] dark:text-[#CBBEC6]">
                    {post.excerpt}
                  </p>
                </div>

                <Link
                  to={`/journal/${post.slug}/`}
                  className="mt-5 inline-flex items-center gap-1.5 border-t border-[#403044]/10 pt-4 text-xs font-semibold text-[#403044] hover:text-[#B77C82] dark:border-[#F7F2F0]/10 dark:text-[#F7F2F0]"
                >
                  <span>Read Full Guide</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
