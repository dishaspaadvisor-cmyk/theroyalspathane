export type ServiceStatus = 'Approved' | 'Pending Confirmation' | 'Not Available';

export type ServiceAudience = 'Men' | 'Women' | 'Couples' | 'Working Professionals';

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceItem {
  id: number;
  slug: string;
  name: string;
  h1: string;
  categoryId: 'A' | 'B' | 'C' | 'D' | 'E';
  status: ServiceStatus;
  bookingEnabled: boolean;
  statusNote: string;
  primaryKeyword: string;
  seoTitle: string;
  seoDescription: string;
  image: string;
  imageAlt: string;
  audience: ServiceAudience[];
  shortSummary: string;
  introduction: string;
  whatIsIt: string;
  originAndHistory: string;
  techniques: string[];
  processSteps: string[];
  expectations: string;
  suitableFor: string[];
  relaxationBenefits: string[];
  limitations: string;
  precautions: string[];
  preparation: string;
  aftercare: string;
  hygieneNote: string;
  privacyNote: string;
  facilitiesInvolved: string;
  durationVerification: string;
  faqs: ServiceFaq[];
  relatedSlugs: string[];
}
