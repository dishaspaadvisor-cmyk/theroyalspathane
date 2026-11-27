export interface CompetitorEntry {
  name: string;
  positioning: string;
  observedStrengths: string[];
  observedGaps: string[];
  royalSpaDifferentiation: string;
}

export interface KeywordMapEntry {
  keywordCluster: string;
  intent: 'Transactional / Local' | 'Service Commercial' | 'Informational';
  assignedUrl: string;
  pageType: string;
  cannibalizationRule: string;
}

export interface DomainMigrationRule {
  sourceDomain: string;
  legacyPattern: string;
  targetUrl: string;
  status: string;
  rationale: string;
}

export const COMPETITOR_ANALYSIS: CompetitorEntry[] = [
  {
    name: 'Supreme Spa Thane',
    positioning: 'Local commercial day-spa targeting broad Thane West massage searches.',
    observedStrengths: [
      'Direct phone-first call-to-action visibility for quick enquiries.',
      'Presence across local directory citations in Thane.',
    ],
    observedGaps: [
      'Thin service detail pages with short generic paragraphs and limited educational depth.',
      'Minimal technical schema (BreadcrumbList, FAQPage, DaySpa JSON-LD) and weak local landmark guides.',
    ],
    royalSpaDifferentiation:
      'The Royal Spa Thane delivers deep 24-section treatment guides across 40 structured entries, full Schema.org markup, and dedicated Lake City / Kapurbawdi / Samata Nagar local landing pages.',
  },
  {
    name: 'Mallorca Luxury Spa',
    positioning: 'Upscale boutique spa positioning aimed at leisure and couples clientele.',
    observedStrengths: [
      'Stronger luxury branding aesthetics and lifestyle photography emphasis.',
    ],
    observedGaps: [
      'Often relies on heavy client-side scripts or generic brochure layouts without granular FAQ coverage or transparent facility validation.',
    ],
    royalSpaDifferentiation:
      'Distinctive Royal Botanical Elegance visual system (Plum, Dusty Rose, Soft Pearl) paired with lightweight performance, dark/light theme support, and strict Approved vs Pending Confirmation transparency.',
  },
  {
    name: 'Spa Empire',
    positioning: 'Multi-treatment urban massage brand competing across high-intent Thane keywords.',
    observedStrengths: [
      'Broad treatment naming covering Thai, Balinese, Deep Tissue, and Scrub combinations.',
    ],
    observedGaps: [
      'Frequent duplicate copy blocks across neighbouring city/area pages and limited distinction between dry vs oil treatments.',
    ],
    royalSpaDifferentiation:
      '100% unique copy per treatment and location page—zero boilerplate duplication and honest single-branch disclosure at Lake City, TA 04.',
  },
  {
    name: 'Kyraa Spa',
    positioning: 'Thane wellness & body therapy outlet targeting corporate and residential areas.',
    observedStrengths: [
      'Accessible service menu and WhatsApp enquiry flows.',
    ],
    observedGaps: [
      'Lack of structured educational journal hubs answering informational comparison queries (Thai vs Balinese, Deep Tissue vs Swedish).',
    ],
    royalSpaDifferentiation:
      '16 dedicated long-form educational journal guides internally linking readers cleanly into matching service pages without cannibalizing commercial URLs.',
  },
  {
    name: 'Luxur Thai Spa',
    positioning: 'Thai-focused bodywork specialist emphasizing traditional massage keywords.',
    observedStrengths: [
      'Clear niche focus around Thai bodywork intent.',
    ],
    observedGaps: [
      'Narrower coverage of targeted desk-worker relief, couples rituals, and body exfoliation education.',
    ],
    royalSpaDifferentiation:
      'Full 5-category taxonomy (40 services) spanning Traditional Thai, Targeted Desk Relief, Multi-Hand Rituals, Body Scrubs, and Couples Experiences.',
  },
];

export const KEYWORD_URL_MAPPING: KeywordMapEntry[] = [
  {
    keywordCluster: 'Spa in Thane, Best Spa in Thane, Massage Centre in Thane',
    intent: 'Transactional / Local',
    assignedUrl: '/',
    pageType: 'Homepage',
    cannibalizationRule: 'Primary brand & city-level head terms stay anchored on Homepage; corridor pages target Thane West & specific junctions.',
  },
  {
    keywordCluster: 'Spa in Kapurbawdi, Massage Centre in Kapurbawdi',
    intent: 'Transactional / Local',
    assignedUrl: '/locations/kapurbawdi/',
    pageType: 'Location Page',
    cannibalizationRule: 'Kapurbawdi page focuses on Kapurbawdi Junction & TA 04; Samata Nagar & Lake City Mall intent is segmented below.',
  },
  {
    keywordCluster: 'Massage Near Samata Nagar, Spa Near Lake City Mall',
    intent: 'Transactional / Local',
    assignedUrl: '/locations/samata-nagar/',
    pageType: 'Location Page',
    cannibalizationRule: 'Dedicated Samata Nagar & Lake City Mall landing page plus supporting informational journal guide.',
  },
  {
    keywordCluster: 'Thai Massage in Thane',
    intent: 'Service Commercial',
    assignedUrl: '/services/thai-massage-thane/',
    pageType: 'Service Detail',
    cannibalizationRule: 'Commercial booking intent targets /services/thai-massage-thane/; educational queries go to /journal/what-is-thai-massage-complete-guide/.',
  },
  {
    keywordCluster: 'Balinese Massage in Thane',
    intent: 'Service Commercial',
    assignedUrl: '/services/balinese-massage-thane/',
    pageType: 'Service Detail',
    cannibalizationRule: 'Commercial intent on service page; comparison queries ("Thai vs Balinese") on dedicated journal URL.',
  },
  {
    keywordCluster: 'Deep Tissue Massage in Thane',
    intent: 'Service Commercial',
    assignedUrl: '/services/deep-tissue-massage-thane/',
    pageType: 'Service Detail',
    cannibalizationRule: 'Commercial intent separated cleanly from Deep Muscle Recovery Therapy and Sports Massage.',
  },
  {
    keywordCluster: 'Swedish Massage in Thane',
    intent: 'Service Commercial',
    assignedUrl: '/services/swedish-massage-thane/',
    pageType: 'Service Detail',
    cannibalizationRule: 'Distinct from Full Body Oil Massage via classical 5-stroke European relaxation positioning.',
  },
  {
    keywordCluster: 'Full Body Massage in Thane',
    intent: 'Service Commercial',
    assignedUrl: '/services/full-body-massage-thane/',
    pageType: 'Service Detail',
    cannibalizationRule: 'Anchors core full-body oil intent while Aromatic, Dry, and Signature variants serve distinct modifiers.',
  },
  {
    keywordCluster: 'Four Hand Massage in Thane & Six Hand Massage in Thane',
    intent: 'Service Commercial',
    assignedUrl: '/services/four-hand-massage-thane/ & /services/six-hand-massage-thane/',
    pageType: 'Service Detail',
    cannibalizationRule: 'Transparently separates active Four-Hand booking from Pending Confirmation Six-Hand catalogue page.',
  },
  {
    keywordCluster: 'Spa for Men in Thane, Professional Massage for Men',
    intent: 'Informational',
    assignedUrl: '/journal/how-to-choose-professional-spa-for-men-and-first-timers/',
    pageType: 'Journal Guide',
    cannibalizationRule: 'Captures men-focused safety/etiquette queries and funnels smoothly to Deep Tissue, Sports, and Thai service pages.',
  },
  {
    keywordCluster: 'Thai vs Balinese, Deep Tissue vs Swedish, What Is Thai/Four-Hand/Aromatherapy',
    intent: 'Informational',
    assignedUrl: '/journal/[topic-slug]/',
    pageType: 'Journal Guides (16 URLs)',
    cannibalizationRule: 'Purely educational "what is" and "vs" queries never compete against commercial /services/ slugs.',
  },
];

export const DOMAIN_MIGRATION_RULES: DomainMigrationRule[] = [
  {
    sourceDomain: 'theroyalspa.co.in & theroyalspa.in',
    legacyPattern: '/',
    targetUrl: 'https://theroyalspathane.in/',
    status: '301 Permanent Redirect',
    rationale: 'Consolidate legacy root domain equity directly into the primary Thane domain.',
  },
  {
    sourceDomain: 'theroyalspa.co.in & theroyalspa.in',
    legacyPattern: '/services/ & /treatments/',
    targetUrl: 'https://theroyalspathane.in/services/',
    status: '301 Permanent Redirect',
    rationale: 'Preserve category index authority rather than dumping URLs onto the homepage.',
  },
  {
    sourceDomain: 'theroyalspa.co.in & theroyalspa.in',
    legacyPattern: '/thai-massage, /balinese-massage, /deep-tissue-massage, /swedish-massage',
    targetUrl: 'https://theroyalspathane.in/services/[matching-slug]-thane/',
    status: '301 Permanent Redirect (1-to-1 Slug Map)',
    rationale: 'Map every legacy treatment path to its exact equivalent Thane service URL to retain backlink relevance.',
  },
  {
    sourceDomain: 'theroyalspa.co.in & theroyalspa.in',
    legacyPattern: '/about-us, /contact-us, /offers, /gallery, /blog',
    targetUrl: 'https://theroyalspathane.in/[about|contact|offers|gallery|journal]/',
    status: '301 Permanent Redirect',
    rationale: 'Preserve informational, media, and local trust signals cleanly.',
  },
];
