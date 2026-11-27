import { IMAGE_ASSETS } from './businessInfo';

export type GalleryCategory =
  | 'All'
  | 'Spa Interior'
  | 'Massage Rooms'
  | 'Treatment Rooms'
  | 'Reception'
  | 'Relaxation Areas'
  | 'Products and Oils';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  image: string;
  alt: string;
  caption: string;
  assetNote: string;
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Spa Interior',
  'Massage Rooms',
  'Treatment Rooms',
  'Reception',
  'Relaxation Areas',
  'Products and Oils',
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'suite-sanctuary',
    title: 'Signature Private Massage Suite',
    category: 'Massage Rooms',
    image: IMAGE_ASSETS.heroSanctuary,
    alt: 'Calm travertine and royal plum spa massage room with fresh pearl cotton linens',
    caption:
      'Quiet enclosed private treatment room styled with warm travertine surfaces, soft pearl cotton linens, and botanical florals.',
    assetNote: 'Illustrative design photography representing The Royal Botanical Elegance suite aesthetic.',
  },
  {
    id: 'reception-lounge',
    title: 'Botanical Tea Bar & Reception Lounge',
    category: 'Reception',
    image: IMAGE_ASSETS.receptionLounge,
    alt: 'Spa reception tea bar and royal plum velvet relaxation chairs',
    caption:
      'Unhurried welcome lounge where guests pause prior to consultation and settle out of Kapurbawdi traffic.',
    assetNote: 'Illustrative interior concept asset — on-site branch layout at Lake City TA 04 may vary.',
  },
  {
    id: 'couples-suite',
    title: 'Dual-Table Couples Sanctuary',
    category: 'Treatment Rooms',
    image: IMAGE_ASSETS.couplesSuite,
    alt: 'Side-by-side couples spa massage tables with warm sconce lighting',
    caption:
      'Enclosed couples room featuring dual ergonomic massage tables, soft wall sconces, and quiet acoustic privacy.',
    assetNote: 'Illustrative hospitality interior photography.',
  },
  {
    id: 'relaxation-foot',
    title: 'Botanical Foot Soak & Reflexology Corner',
    category: 'Relaxation Areas',
    image: IMAGE_ASSETS.reflexologyBotanicals,
    alt: 'Stone foot soak basin filled with rose petals and folded linen towels',
    caption:
      'Warm rose-petal foot soak preparation and calm reflexology seating designed for lower-limb decompression.',
    assetNote: 'Illustrative wellness treatment imagery.',
  },
  {
    id: 'oils-botanicals',
    title: 'Botanical Oils, Compresses & Fresh Linens',
    category: 'Products and Oils',
    image: IMAGE_ASSETS.traditionalMassage,
    alt: 'Amber glass massage oil bottle, warm herbal compress poultice, and folded organic towels',
    caption:
      'Small-batch botanical carrier oils, steamed compresses, and freshly laundered cotton towels prepared individually per session.',
    assetNote: 'Illustrative treatment preparation photography.',
  },
  {
    id: 'basalt-stones',
    title: 'Volcanic Basalt Stones & Aromatic Blends',
    category: 'Products and Oils',
    image: IMAGE_ASSETS.hotStoneRitual,
    alt: 'Smooth dark volcanic basalt stones arranged beside rose botanical oil vials',
    caption:
      'Sanitized volcanic basalt stones and diluted floral essential oil vessels prepared for thermal and aromatic rituals.',
    assetNote: 'Illustrative treatment preparation photography.',
  },
  {
    id: 'scrub-vessels',
    title: 'Mineral Salt & Cocoa Polish Vessels',
    category: 'Spa Interior',
    image: IMAGE_ASSETS.bodyScrubHammam,
    alt: 'Mineral salt exfoliation bowl and woven towels on warm travertine counter',
    caption:
      'Single-portion mineral polish bowls and natural waffle-weave towels arranged cleanly for body scrub sessions.',
    assetNote: 'Illustrative treatment preparation photography.',
  },
];

export const FACILITY_DISCLOSURE_NOTES = [
  {
    facility: 'Jacuzzi & Hydrotherapy Suite',
    status: 'Pending Confirmation',
    note: 'No Jacuzzi photographs are displayed as active on-site amenities because hydrotherapy suite availability at Kapurbawdi is awaiting management verification.',
  },
  {
    facility: 'Moroccan Hammam Steam Chamber',
    status: 'Pending Confirmation',
    note: 'No Hammam room photography is presented as active until steam chamber installation and operation are verified on-site.',
  },
];
