export interface GeneralFaq {
  id: string;
  question: string;
  answer: string;
}

export const GENERAL_FAQS: GeneralFaq[] = [
  {
    id: 'location-verified',
    question: 'Where is The Royal Spa Thane located?',
    answer:
      'Our verified sanctuary is located at 3rd Floor, Lake City, TA 04, Samata Nagar, Kapurbawdi Junction, Thane, Maharashtra 400601, India—conveniently near Lake City Mall and the Majiwada–Ghodbunder intersection.',
  },
  {
    id: 'legitimate-professional',
    question: 'What kind of spa services does The Royal Spa Thane provide?',
    answer:
      'We provide strictly legitimate, professional massage, body polish, and relaxation wellness experiences for men, women, and couples. We do not offer Ayurvedic/Panchakarma therapies, medical treatments, or any non-wellness services.',
  },
  {
    id: 'pending-confirmation',
    question: 'Why are some treatments in your 40-service catalogue marked Pending Confirmation?',
    answer:
      'We publish our complete 40-service reference catalogue transparently, while keeping treatments that rely on specialty facilities (such as Jacuzzi or Moroccan Hammam) or extra team rostering disabled for booking until operational availability at Lake City is formally verified.',
  },
  {
    id: 'pricing-inquiry',
    question: 'Why are prices not listed directly online?',
    answer:
      'To avoid misleading estimates across varied session lengths and multi-therapist pairings, confirmed tariff details and current offers are shared directly when you call or message +91 99305 59296.',
  },
  {
    id: 'first-visit',
    question: 'What should I bring or wear for my first spa visit in Thane?',
    answer:
      'Arrive comfortably dressed about 10 minutes before your slot. Clean disposable spa essentials, crisp cotton linens, towels, and dry Thai attire (where applicable) are provided freshly inside your private suite.',
  },
  {
    id: 'hygiene-privacy',
    question: 'How do you maintain hygiene and privacy between appointments?',
    answer:
      'Every treatment room is enclosed with a lockable door, sheets and towels are laundered and replaced freshly for each guest, massage tables and bolsters are disinfected between slots, and professional modesty draping is observed throughout every session.',
  },
];
