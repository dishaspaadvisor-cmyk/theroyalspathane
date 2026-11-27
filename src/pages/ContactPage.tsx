import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageCircle, MapPin, CheckCircle2, Clock } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessInfo';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { buildBreadcrumbSchema, buildDaySpaSchema, useSeo } from '../lib/seo';

export function ContactPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('General Treatment Enquiry');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useSeo({
    title: 'Contact & Directions | The Royal Spa Thane at Kapurbawdi',
    description:
      'Call +91 99305 59296 or visit The Royal Spa Thane at 3rd Floor, Lake City, TA 04, Samata Nagar, Kapurbawdi Junction, Thane 400601.',
    canonicalPath: '/contact/',
    schema: [
      buildDaySpaSchema(),
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Contact', path: '/contact/' },
      ]),
    ],
  });

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    if (!name.trim() || phone.trim().length < 10) {
      setError('Please enter your full name and a valid 10-digit mobile number.');
      return;
    }
    setSubmitted(true);
  }

  const whatsappMessageUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hello The Royal Spa Thane, I am ${name || 'a guest'} (${phone || 'phone pending'}). Enquiry: ${topic}. ${message}`
  )}`;

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Contact' }]} />

        <div className="max-w-3xl">
          <p className="text-xs font-medium tracking-wider text-[#B77C82] uppercase">
            Kapurbawdi Junction · Lake City TA 04
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold text-[#403044] text-balance sm:text-5xl dark:text-[#F7F2F0]">
            Contact The Royal Spa Thane
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#756B73] dark:text-[#D5C9D0]">
            Reach our reception desk directly by phone or WhatsApp for confirmed slot timings, directions to Lake City TA 04, or package details.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Official Business Contact Details & Map */}
          <div className="space-y-6 lg:col-span-6">
            <div className="rounded-xl border border-[#403044]/12 bg-[#FFFFFF] p-6 sm:p-7 dark:border-[#F7F2F0]/12 dark:bg-[#2E2231]">
              <h2 className="font-display text-2xl font-semibold text-[#403044] dark:text-[#F7F2F0]">
                The Royal Spa Thane
              </h2>

              <div className="mt-5 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B77C82]" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#403044] dark:text-[#F7F2F0]">Address</p>
                    <p className="mt-0.5 text-[#756B73] dark:text-[#CBBEC6]">
                      {BUSINESS_INFO.address.full}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#B77C82]" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#403044] dark:text-[#F7F2F0]">
                      Official Phone
                    </p>
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="mt-0.5 inline-block font-semibold tabular-nums text-[#403044] hover:text-[#B77C82] dark:text-[#F7F2F0]"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#B77C82]" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#403044] dark:text-[#F7F2F0]">WhatsApp</p>
                    <a
                      href={BUSINESS_INFO.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 inline-block font-medium text-[#403044] underline-offset-4 hover:underline dark:text-[#F7F2F0]"
                    >
                      Message Reception on WhatsApp →
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#B77C82]" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#403044] dark:text-[#F7F2F0]">
                      Hours &amp; Email Notice
                    </p>
                    <p className="mt-0.5 text-[#756B73] dark:text-[#CBBEC6]">
                      {BUSINESS_INFO.hoursNotice}. Official email enquiries are shared upon verification at reception.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 border-t border-[#403044]/10 pt-5 dark:border-[#F7F2F0]/10">
                <p className="text-xs font-semibold text-[#403044] dark:text-[#F7F2F0]">
                  Nearby Landmarks
                </p>
                <ul className="mt-2 space-y-1 text-xs text-[#756B73] dark:text-[#CBBEC6]">
                  {BUSINESS_INFO.landmarks.map((l) => (
                    <li key={l}>· {l}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="overflow-hidden rounded-xl border border-[#403044]/12 dark:border-[#F7F2F0]/12">
              <iframe
                title="Google Map for The Royal Spa Thane at Lake City Kapurbawdi"
                src={BUSINESS_INFO.googleMapsEmbedUrl}
                loading="lazy"
                className="h-72 w-full border-0"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Contact Enquiry Form */}
          <div className="lg:col-span-6">
            <div className="rounded-xl border border-[#403044]/12 bg-[#FFFFFF] p-6 sm:p-8 dark:border-[#F7F2F0]/12 dark:bg-[#2E2231]">
              <h2 className="font-display text-2xl font-semibold text-[#403044] dark:text-[#F7F2F0]">
                Send an Enquiry
              </h2>
              <p className="mt-1.5 text-sm text-[#756B73] dark:text-[#CBBEC6]">
                Prefer to book a specific treatment time?{' '}
                <Link
                  to="/booking/"
                  className="font-semibold text-[#403044] underline underline-offset-4 dark:text-[#F7F2F0]"
                >
                  Use our Appointment Request form
                </Link>
                .
              </p>

              {submitted ? (
                <div className="mt-6 rounded-xl border border-[#403044]/15 bg-[#F7F2F0] p-6 dark:border-[#F7F2F0]/15 dark:bg-[#231926]">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#403044] dark:text-[#B77C82]" />
                    <div>
                      <h3 className="font-display text-xl font-semibold text-[#403044] dark:text-[#F7F2F0]">
                        Enquiry Prepared
                      </h3>
                      <p className="mt-1.5 text-sm text-[#756B73] dark:text-[#CBBEC6]">
                        Thank you, {name}. To get the fastest confirmation from our reception desk, send this prepared message directly via WhatsApp or call {BUSINESS_INFO.phoneDisplay}.
                      </p>
                      <div className="mt-4 flex flex-wrap gap-3">
                        <a
                          href={whatsappMessageUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-md bg-[#403044] px-4 py-2 text-xs font-medium text-[#FFFFFF] dark:bg-[#B77C82] dark:text-[#231926]"
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          <span>Send via WhatsApp</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => setSubmitted(false)}
                          className="rounded-md border border-[#403044]/20 px-4 py-2 text-xs font-medium text-[#403044] dark:border-[#F7F2F0]/20 dark:text-[#F7F2F0]"
                        >
                          Edit Enquiry
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                  {error && (
                    <p
                      role="alert"
                      className="rounded-md border border-[#B77C82] bg-[#B77C82]/10 px-4 py-2.5 text-xs font-medium text-[#403044] dark:text-[#F7F2F0]"
                    >
                      {error}
                    </p>
                  )}

                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-[#403044] dark:text-[#F7F2F0]"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="mt-1.5 w-full rounded-md border border-[#403044]/20 bg-[#F7F2F0] px-3.5 py-2.5 text-sm text-[#302A30] focus:border-[#B77C82] focus:outline-none dark:border-[#F7F2F0]/20 dark:bg-[#231926] dark:text-[#F7F2F0]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-medium text-[#403044] dark:text-[#F7F2F0]"
                    >
                      Mobile / WhatsApp Number *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="mt-1.5 w-full rounded-md border border-[#403044]/20 bg-[#F7F2F0] px-3.5 py-2.5 text-sm text-[#302A30] focus:border-[#B77C82] focus:outline-none dark:border-[#F7F2F0]/20 dark:bg-[#231926] dark:text-[#F7F2F0]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="block text-xs font-medium text-[#403044] dark:text-[#F7F2F0]"
                    >
                      Enquiry Subject
                    </label>
                    <select
                      id="contact-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="mt-1.5 w-full rounded-md border border-[#403044]/20 bg-[#F7F2F0] px-3.5 py-2.5 text-sm text-[#302A30] focus:border-[#B77C82] focus:outline-none dark:border-[#F7F2F0]/20 dark:bg-[#231926] dark:text-[#F7F2F0]"
                    >
                      <option>General Treatment Enquiry</option>
                      <option>Couples Spa Enquiry</option>
                      <option>First-Visit &amp; Package Privileges</option>
                      <option>Directions to Lake City TA 04</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-[#403044] dark:text-[#F7F2F0]"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share preferred treatment, timing, or questions..."
                      className="mt-1.5 w-full rounded-md border border-[#403044]/20 bg-[#F7F2F0] px-3.5 py-2.5 text-sm text-[#302A30] focus:border-[#B77C82] focus:outline-none dark:border-[#F7F2F0]/20 dark:bg-[#231926] dark:text-[#F7F2F0]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#403044] px-5 py-3 text-sm font-medium text-[#FFFFFF] transition-colors hover:bg-[#523E57] dark:bg-[#B77C82] dark:text-[#231926]"
                  >
                    Prepare Enquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
