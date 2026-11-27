import { Link } from 'react-router-dom';
import {
  COMPETITOR_ANALYSIS,
  DOMAIN_MIGRATION_RULES,
  KEYWORD_URL_MAPPING,
} from '../data/seoArchitecture';
import { SERVICES } from '../data/services';
import { LOCATIONS } from '../data/locations';
import { BLOG_POSTS } from '../data/blogPosts';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { buildBreadcrumbSchema, useSeo } from '../lib/seo';

export function SeoArchitecturePage() {
  useSeo({
    title: 'SEO Strategy, Competitor Audit & Domain Migration | The Royal Spa Thane',
    description:
      'Technical SEO architecture, Thane spa competitor analysis, keyword-to-URL mapping, and 301 domain migration plan for theroyalspathane.in.',
    canonicalPath: '/seo-architecture/',
    schema: buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'SEO & Migration Audit', path: '/seo-architecture/' },
    ]),
  });

  const approvedCount = SERVICES.filter((s) => s.status === 'Approved').length;
  const pendingCount = SERVICES.filter((s) => s.status === 'Pending Confirmation').length;

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[{ label: 'Home', to: '/' }, { label: 'SEO & Domain Migration Architecture' }]}
        />

        <div className="max-w-3xl">
          <p className="text-xs font-medium tracking-wider text-[#B77C82] uppercase">
            Technical SEO, Research &amp; Governance Deliverable
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold text-[#403044] text-balance sm:text-5xl dark:text-[#F7F2F0]">
            Competitor Research, Keyword Mapping &amp; Migration Plan
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#756B73] dark:text-[#D5C9D0]">
            Comprehensive local SEO blueprint consolidating{' '}
            <span className="font-mono text-xs">theroyalspa.co.in</span> and{' '}
            <span className="font-mono text-xs">theroyalspa.in</span> into{' '}
            <span className="font-mono text-xs font-semibold">theroyalspathane.in</span> without invented search volumes or keyword difficulty metrics.
          </p>
        </div>

        {/* Inventory Summary */}
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div className="rounded-xl border border-[#403044]/12 bg-[#FFFFFF] p-5 dark:border-[#F7F2F0]/12 dark:bg-[#2E2231]">
            <p className="text-xs text-[#756B73] dark:text-[#CBBEC6]">Total Services</p>
            <p className="mt-1 font-display text-3xl font-semibold tabular-nums text-[#403044] dark:text-[#F7F2F0]">
              {SERVICES.length}
            </p>
            <p className="mt-1 text-xs text-[#756B73] dark:text-[#CBBEC6]">
              {approvedCount} Approved · {pendingCount} Pending
            </p>
          </div>
          <div className="rounded-xl border border-[#403044]/12 bg-[#FFFFFF] p-5 dark:border-[#F7F2F0]/12 dark:bg-[#2E2231]">
            <p className="text-xs text-[#756B73] dark:text-[#CBBEC6]">Location Pages</p>
            <p className="mt-1 font-display text-3xl font-semibold tabular-nums text-[#403044] dark:text-[#F7F2F0]">
              {LOCATIONS.length}
            </p>
            <p className="mt-1 text-xs text-[#756B73] dark:text-[#CBBEC6]">Single-branch honest model</p>
          </div>
          <div className="rounded-xl border border-[#403044]/12 bg-[#FFFFFF] p-5 dark:border-[#F7F2F0]/12 dark:bg-[#2E2231]">
            <p className="text-xs text-[#756B73] dark:text-[#CBBEC6]">Journal Guides</p>
            <p className="mt-1 font-display text-3xl font-semibold tabular-nums text-[#403044] dark:text-[#F7F2F0]">
              {BLOG_POSTS.length}
            </p>
            <p className="mt-1 text-xs text-[#756B73] dark:text-[#CBBEC6]">Informational cluster</p>
          </div>
          <div className="rounded-xl border border-[#403044]/12 bg-[#FFFFFF] p-5 dark:border-[#F7F2F0]/12 dark:bg-[#2E2231]">
            <p className="text-xs text-[#756B73] dark:text-[#CBBEC6]">Schema &amp; Sitemaps</p>
            <p className="mt-1 font-display text-3xl font-semibold text-[#403044] dark:text-[#F7F2F0]">
              Active
            </p>
            <p className="mt-1 text-xs text-[#756B73] dark:text-[#CBBEC6]">
              DaySpa, Service, FAQ, Article
            </p>
          </div>
        </div>

        {/* 1. Competitor Analysis Report */}
        <section className="mt-12">
          <h2 className="font-display text-3xl font-semibold text-[#403044] dark:text-[#F7F2F0]">
            1. Thane Spa Competitor Analysis Report
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
            {COMPETITOR_ANALYSIS.map((comp) => (
              <div
                key={comp.name}
                className="rounded-xl border border-[#403044]/12 bg-[#FFFFFF] p-6 dark:border-[#F7F2F0]/12 dark:bg-[#2E2231]"
              >
                <h3 className="font-display text-2xl font-semibold text-[#403044] dark:text-[#F7F2F0]">
                  {comp.name}
                </h3>
                <p className="mt-1 text-xs text-[#B77C82]">{comp.positioning}</p>
                <div className="mt-4 space-y-3 text-xs leading-relaxed">
                  <div>
                    <p className="font-semibold text-[#403044] dark:text-[#F7F2F0]">Strengths</p>
                    <ul className="mt-1 space-y-1 text-[#756B73] dark:text-[#CBBEC6]">
                      {comp.observedStrengths.map((s) => (
                        <li key={s}>· {s}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="font-semibold text-[#403044] dark:text-[#F7F2F0]">Gaps</p>
                    <ul className="mt-1 space-y-1 text-[#756B73] dark:text-[#CBBEC6]">
                      {comp.observedGaps.map((g) => (
                        <li key={g}>· {g}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="font-semibold text-[#403044] dark:text-[#F7F2F0]">
                      Our Differentiation
                    </p>
                    <p className="mt-1 text-[#302A30] dark:text-[#E7DCE3]">
                      {comp.royalSpaDifferentiation}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 2. Keyword-to-URL Mapping */}
        <section className="mt-14">
          <h2 className="font-display text-3xl font-semibold text-[#403044] dark:text-[#F7F2F0]">
            2. Keyword-to-URL Mapping (Zero Cannibalization)
          </h2>
          <div className="mt-5 overflow-x-auto rounded-xl border border-[#403044]/12 bg-[#FFFFFF] dark:border-[#F7F2F0]/12 dark:bg-[#2E2231]">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[#403044]/12 text-[#403044] dark:border-[#F7F2F0]/12 dark:text-[#F7F2F0]">
                  <th className="px-4 py-3 font-semibold">Target Keyword Cluster</th>
                  <th className="px-4 py-3 font-semibold">Search Intent</th>
                  <th className="px-4 py-3 font-semibold">Assigned URL</th>
                  <th className="px-4 py-3 font-semibold">Anti-Cannibalization Rule</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#403044]/10 text-[#756B73] dark:divide-[#F7F2F0]/10 dark:text-[#CBBEC6]">
                {KEYWORD_URL_MAPPING.map((row) => (
                  <tr key={row.keywordCluster}>
                    <td className="px-4 py-3 font-medium text-[#302A30] dark:text-[#F7F2F0]">
                      {row.keywordCluster}
                    </td>
                    <td className="px-4 py-3">{row.intent}</td>
                    <td className="px-4 py-3 font-mono text-[#403044] dark:text-[#B77C82]">
                      {row.assignedUrl}
                    </td>
                    <td className="px-4 py-3">{row.cannibalizationRule}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 3. Domain Migration 301 Plan */}
        <section className="mt-14">
          <h2 className="font-display text-3xl font-semibold text-[#403044] dark:text-[#F7F2F0]">
            3. Primary Domain Consolidation &amp; 301 Redirect Matrix
          </h2>
          <p className="mt-2 text-sm text-[#756B73] dark:text-[#CBBEC6]">
            Legacy domains (<span className="font-mono text-xs">theroyalspa.co.in</span> and{' '}
            <span className="font-mono text-xs">theroyalspa.in</span>) redirect 1-to-1 to equivalent paths on{' '}
            <span className="font-mono text-xs font-semibold">https://theroyalspathane.in/</span> rather than dumping all URLs onto the homepage.
          </p>
          <div className="mt-5 overflow-x-auto rounded-xl border border-[#403044]/12 bg-[#FFFFFF] dark:border-[#F7F2F0]/12 dark:bg-[#2E2231]">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[#403044]/12 text-[#403044] dark:border-[#F7F2F0]/12 dark:text-[#F7F2F0]">
                  <th className="px-4 py-3 font-semibold">Legacy Domain(s)</th>
                  <th className="px-4 py-3 font-semibold">Legacy Path Pattern</th>
                  <th className="px-4 py-3 font-semibold">Target Primary URL</th>
                  <th className="px-4 py-3 font-semibold">Rationale</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#403044]/10 text-[#756B73] dark:divide-[#F7F2F0]/10 dark:text-[#CBBEC6]">
                {DOMAIN_MIGRATION_RULES.map((rule, idx) => (
                  <tr key={idx}>
                    <td className="px-4 py-3 font-medium text-[#302A30] dark:text-[#F7F2F0]">
                      {rule.sourceDomain}
                    </td>
                    <td className="px-4 py-3 font-mono">{rule.legacyPattern}</td>
                    <td className="px-4 py-3 font-mono text-[#403044] dark:text-[#B77C82]">
                      {rule.targetUrl}
                    </td>
                    <td className="px-4 py-3">{rule.rationale}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 flex flex-wrap gap-3 text-xs">
            <a
              href="/sitemap.xml"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md border border-[#403044]/20 px-4 py-2 font-medium text-[#403044] dark:border-[#F7F2F0]/20 dark:text-[#F7F2F0]"
            >
              Inspect /sitemap.xml
            </a>
            <a
              href="/robots.txt"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md border border-[#403044]/20 px-4 py-2 font-medium text-[#403044] dark:border-[#F7F2F0]/20 dark:text-[#F7F2F0]"
            >
              Inspect /robots.txt
            </a>
            <Link
              to="/services/"
              className="rounded-md bg-[#403044] px-4 py-2 font-medium text-[#FFFFFF] dark:bg-[#B77C82] dark:text-[#231926]"
            >
              Verify All 40 Service Routes
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
