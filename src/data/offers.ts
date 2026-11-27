export interface OfferEntry {
  id: string;
  category: 'First Visit Offers' | 'Massage Packages' | 'Seasonal Offers' | 'Signature Experiences';
  title: string;
  eligibility: string;
  summary: string;
  includedTreatments: string[];
  bookingNote: string;
  configuredStatus: 'Enquiry Open (Configurable at Reception)' | 'Pending Branch Schedule';
}

export const OFFERS: OfferEntry[] = [
  {
    id: 'first-visit-welcome',
    category: 'First Visit Offers',
    title: 'First-Visit Welcome Consultation & Courtesy',
    eligibility: 'New guests visiting The Royal Spa Thane at Lake City, Kapurbawdi for the first time.',
    summary:
      'First-time visitors receive an unhurried pre-treatment style consultation to match pressure and oil choices, plus priority scheduling courtesy confirmed directly by our reception desk.',
    includedTreatments: [
      'Traditional Thai Massage',
      'Classic Swedish Relaxation Massage',
      'Traditional Balinese Massage',
      'Deep Tissue Therapeutic Massage',
    ],
    bookingNote:
      'Privilege terms and seasonal welcome courtesies are configured at reception—never advertised with fabricated percentage discounts.',
    configuredStatus: 'Enquiry Open (Configurable at Reception)',
  },
  {
    id: 'weekday-professional-reset',
    category: 'Massage Packages',
    title: 'Working Professionals Weekday Reset Package',
    eligibility: 'Corporate and remote-working guests booking Monday through Thursday daytime slots.',
    summary:
      'Designed for Thane professionals managing screen fatigue and highway commutes—combine focused upper-body or lower-limb care across repeat visits with flexible slot coordination.',
    includedTreatments: [
      'Serenity Back Relaxation Massage',
      'Shoulder and Neck Relaxation Massage',
      'Head and Scalp Relaxation Massage',
      'Foot Reflexology Therapy',
    ],
    bookingNote:
      'Speak with our reception coordinator on +91 99305 59296 for multi-visit package structures tailored to your schedule.',
    configuredStatus: 'Enquiry Open (Configurable at Reception)',
  },
  {
    id: 'monsoon-warmth-ritual',
    category: 'Seasonal Offers',
    title: 'Seasonal Thermal & Botanical Recovery Pairing',
    eligibility: 'Available across seasonal wellness calendars by advance appointment.',
    summary:
      'Pairs warming volcanic basalt stones or botanical body polishing with soothing full-body oil relaxation to counter seasonal stiffness and indoor air-conditioning dryness.',
    includedTreatments: [
      'Hot Stone Massage',
      'French Aromatherapy Massage',
      'Balinese Massage and Body Scrub',
      'Luxury Body Polish Ritual',
    ],
    bookingNote:
      'Current seasonal availability is confirmed directly via WhatsApp or phone before arrival.',
    configuredStatus: 'Enquiry Open (Configurable at Reception)',
  },
  {
    id: 'signature-sanctuary-series',
    category: 'Signature Experiences',
    title: 'Couples & Four-Hand Signature Series',
    eligibility: 'Advance-reserved couples and two-therapist sanctuary appointments.',
    summary:
      'Curated hospitality reservations pairing private couples suites or synchronized two-therapist choreography for anniversaries, wedding prep, and milestone rest.',
    includedTreatments: [
      'Couples Spa Experience',
      'Luxury Four-Hand Massage',
      'Four-Hand Couples Signature Therapy',
      'Signature Full Body Relaxation Ritual',
    ],
    bookingNote:
      'Requires advance scheduling to coordinate dual therapists or our private couples suite.',
    configuredStatus: 'Enquiry Open (Configurable at Reception)',
  },
];
