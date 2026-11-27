export interface ServiceCategory {
  id: 'A' | 'B' | 'C' | 'D' | 'E';
  slug: string;
  name: string;
  shortName: string;
  description: string;
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'A',
    slug: 'traditional-and-international-massage',
    name: 'Category A – Traditional and International Massage',
    shortName: 'Traditional & International',
    description:
      'Time-honoured global bodywork traditions from Thailand, Bali, Sweden, Hawaii, and France, adapted for calm recovery and structured muscular release.',
  },
  {
    id: 'B',
    slug: 'targeted-and-relaxation-massage',
    name: 'Category B – Targeted and Relaxation Massage',
    shortName: 'Targeted & Relaxation',
    description:
      'Focused bodywork tailored for working professionals, athletes, and guests seeking relief across the back, neck, shoulders, scalp, legs, and feet.',
  },
  {
    id: 'C',
    slug: 'four-hand-and-six-hand-experiences',
    name: 'Category C – Four-Hand and Six-Hand Experiences',
    shortName: 'Four-Hand & Six-Hand',
    description:
      'Synchronized multi-therapist sessions crafted for deep rhythmic immersion. Specialty facility combinations are marked transparently when awaiting confirmation.',
  },
  {
    id: 'D',
    slug: 'body-scrub-and-spa-rituals',
    name: 'Category D – Body Scrub and Spa Rituals',
    shortName: 'Body Scrub & Rituals',
    description:
      'Botanical exfoliation, mineral polish, and layered massage rituals combining dry or oil bodywork with gentle skin-smoothing treatments.',
  },
  {
    id: 'E',
    slug: 'premium-spa-experiences',
    name: 'Category E – Premium Spa Experiences',
    shortName: 'Premium Experiences',
    description:
      'Extended signature and couples experiences. Treatments involving specialty thermal or bath facilities remain in Pending Confirmation until verified on-site.',
  },
];
