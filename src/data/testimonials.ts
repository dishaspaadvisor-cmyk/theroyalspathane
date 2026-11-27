export interface GuestStandardNote {
  id: string;
  guestProfile: string;
  area: string;
  treatmentContext: string;
  quote: string;
  transparencyNote: string;
}

export const GUEST_STANDARD_NOTES: GuestStandardNote[] = [
  {
    id: 'working-professionals',
    guestProfile: 'Corporate Commuters & Desk Professionals',
    area: 'Kapurbawdi & Majiwada Corridor',
    treatmentContext: 'Deep Tissue & Serenity Back Relaxation',
    quote:
      'Designed around what Thane commuters consistently ask for most: punctual slot confirmation, quiet enclosed rooms away from junction traffic, and therapists who adjust pressure thoughtfully.',
    transparencyNote: 'Representative guest experience benchmark — verified review aggregation is maintained on official Google Business listings.',
  },
  {
    id: 'first-time-guests',
    guestProfile: 'First-Time Day Spa Visitors',
    area: 'Samata Nagar & Vartak Nagar',
    treatmentContext: 'Classic Swedish & Traditional Balinese Massage',
    quote:
      'Clear pre-session consultations, zero awkward sales pressure, fresh organic linens, and transparent draping standards help nervous first-time visitors relax within minutes.',
    transparencyNote: 'Service quality pillar — we never publish fabricated star scores or invented customer testimonials.',
  },
  {
    id: 'couples-wellness',
    guestProfile: 'Couples & Weekend Guests',
    area: 'Ghodbunder Road & Hiranandani Estate',
    treatmentContext: 'Couples Spa Experience',
    quote:
      'Reserved side-by-side rooms allow each partner to select a tailored treatment intensity—firm deep tissue for one and gentle aromatic calm for the other—under strict professional conduct.',
    transparencyNote: 'Hospitality standard upheld across advance couples bookings.',
  },
];
