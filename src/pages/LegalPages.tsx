import { BUSINESS_INFO } from '../data/businessInfo';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { buildBreadcrumbSchema, useSeo } from '../lib/seo';

export function PrivacyPolicyPage() {
  useSeo({
    title: 'Privacy Policy | The Royal Spa Thane',
    description:
      'Privacy and guest enquiry confidentiality policy for The Royal Spa Thane at Lake City, Kapurbawdi.',
    canonicalPath: '/privacy-policy/',
    schema: buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Privacy Policy', path: '/privacy-policy/' },
    ]),
  });

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Privacy Policy' }]} />
        <h1 className="font-display text-4xl font-semibold text-[#403044] dark:text-[#F7F2F0]">
          Privacy Policy
        </h1>
        <div className="mt-6 space-y-5 text-sm leading-relaxed text-[#302A30] dark:text-[#E7DCE3]">
          <p>
            The Royal Spa Thane ({BUSINESS_INFO.primaryDomain}) respects guest privacy both inside our Lake City sanctuary and across online enquiries.
          </p>
          <h2 className="font-display text-2xl font-semibold text-[#403044] dark:text-[#F7F2F0]">
            1. Information Shared During Enquiries
          </h2>
          <p>
            Details entered in our booking or contact forms—such as your name, mobile number, preferred treatment, and comfort notes—are used solely to prepare your WhatsApp or phone appointment request with our reception desk at {BUSINESS_INFO.phoneDisplay}.
          </p>
          <h2 className="font-display text-2xl font-semibold text-[#403044] dark:text-[#F7F2F0]">
            2. Theme &amp; Browser Preferences
          </h2>
          <p>
            Your Light, Dark, or System appearance selection is stored locally in your browser via standard localStorage so your viewing comfort persists between pages.
          </p>
          <h2 className="font-display text-2xl font-semibold text-[#403044] dark:text-[#F7F2F0]">
            3. Confidentiality of Guest Visits
          </h2>
          <p>
            We never publish guest names, phone numbers, or fabricated reviews online. Questions regarding privacy may be addressed to our reception desk at {BUSINESS_INFO.address.full}.
          </p>
        </div>
      </div>
    </div>
  );
}

export function TermsConditionsPage() {
  useSeo({
    title: 'Terms, Conditions & Spa Conduct | The Royal Spa Thane',
    description:
      'Review professional conduct boundaries, booking etiquette, and non-medical wellness disclosures for The Royal Spa Thane.',
    canonicalPath: '/terms-and-conditions/',
    schema: buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Terms & Conditions', path: '/terms-and-conditions/' },
    ]),
  });

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Terms & Conditions' }]} />
        <h1 className="font-display text-4xl font-semibold text-[#403044] dark:text-[#F7F2F0]">
          Terms, Conditions &amp; Professional Conduct
        </h1>
        <div className="mt-6 space-y-5 text-sm leading-relaxed text-[#302A30] dark:text-[#E7DCE3]">
          <h2 className="font-display text-2xl font-semibold text-[#403044] dark:text-[#F7F2F0]">
            1. Strictly Legitimate Professional Spa Services
          </h2>
          <p>
            The Royal Spa Thane provides strictly legitimate, non-medical, non-Ayurvedic spa, massage, and body-polish wellness services for men, women, and couples. Any inappropriate behaviour or request outside professional boundaries results in immediate session termination without refund.
          </p>
          <h2 className="font-display text-2xl font-semibold text-[#403044] dark:text-[#F7F2F0]">
            2. Non-Medical Wellness Scope
          </h2>
          <p>
            Our treatments are designed for relaxation, stress decompression, and general muscular comfort. They do not constitute physiotherapy, medical diagnosis, or cures for medical illnesses. Guests with acute injuries, fever, infectious skin conditions, or cardiovascular contraindications must consult a qualified doctor prior to visiting.
          </p>
          <h2 className="font-display text-2xl font-semibold text-[#403044] dark:text-[#F7F2F0]">
            3. Pending Confirmation Catalogue Entries
          </h2>
          <p>
            Treatments marked Pending Confirmation (including Jacuzzi, Moroccan Hammam, Six-Hand, and unverified specialty combinations) remain disabled for booking until branch equipment and rostering are formally verified.
          </p>
          <h2 className="font-display text-2xl font-semibold text-[#403044] dark:text-[#F7F2F0]">
            4. Arrivals &amp; Confirmed Slot Etiquette
          </h2>
          <p>
            Please confirm availability via {BUSINESS_INFO.phoneDisplay} prior to visiting {BUSINESS_INFO.address.full} and arrive 10 minutes early for your intake consultation.
          </p>
        </div>
      </div>
    </div>
  );
}
