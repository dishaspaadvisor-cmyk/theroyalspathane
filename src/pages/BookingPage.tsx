import { useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Phone, MessageCircle, CheckCircle2, AlertCircle } from 'lucide-react';
import { SERVICES, getServiceBySlug } from '../data/services';
import { BUSINESS_INFO } from '../data/businessInfo';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { buildBreadcrumbSchema, buildDaySpaSchema, useSeo } from '../lib/seo';

export function BookingPage() {
  const [searchParams] = useSearchParams();
  const initialSlug = searchParams.get('service') || '';
  const initialService = getServiceBySlug(initialSlug);

  const approvedServices = SERVICES.filter((s) => s.bookingEnabled);
  const [selectedSlug, setSelectedSlug] = useState(
    initialService && initialService.bookingEnabled
      ? initialService.slug
      : approvedServices[0]?.slug || 'thai-massage-thane'
  );
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [guestType, setGuestType] = useState('Individual (Men)');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredWindow, setPreferredWindow] = useState('Afternoon (12:00 PM – 4:00 PM)');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  useSeo({
    title: 'Book a Spa Appointment in Thane | The Royal Spa Kapurbawdi',
    description:
      'Request your spa or massage appointment at The Royal Spa Thane (3rd Floor, Lake City, Samata Nagar, Kapurbawdi). Call +91 99305 59296 or send via WhatsApp.',
    canonicalPath: '/booking/',
    schema: [
      buildDaySpaSchema(),
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Booking', path: '/booking/' },
      ]),
    ],
  });

  const selectedService = getServiceBySlug(selectedSlug);

  function handleBookingSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    if (!guestName.trim() || guestPhone.trim().length < 10) {
      setError('Please enter your full name and a valid 10-digit mobile number.');
      return;
    }
    if (!selectedService || !selectedService.bookingEnabled) {
      setError('Please select an Approved treatment for booking.');
      return;
    }
    setConfirmed(true);
  }

  const whatsappBookingHref = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Appointment Request — The Royal Spa Thane\nName: ${guestName}\nPhone: ${guestPhone}\nTreatment: ${
      selectedService?.name || selectedSlug
    }\nGuest Type: ${guestType}\nPreferred Date: ${preferredDate || 'Flexible'}\nTime Window: ${preferredWindow}\nNotes: ${notes || 'None'}`
  )}`;

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Book Appointment' }]} />

        <div className="max-w-3xl">
          <p className="text-xs font-medium tracking-wider text-[#B77C82] uppercase">
            Lake City · Samata Nagar · Kapurbawdi
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold text-[#403044] text-balance sm:text-5xl dark:text-[#F7F2F0]">
            Request a Spa Appointment
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#756B73] dark:text-[#D5C9D0]">
            Only verified Approved treatments appear below for appointment requests. Treatments awaiting facility verification (such as Jacuzzi or Moroccan Hammam) remain disabled until confirmed on-site.
          </p>
        </div>

        {initialService && !initialService.bookingEnabled && (
          <div className="mt-6 rounded-xl border border-[#B77C82] bg-[#FFFFFF] p-5 dark:bg-[#2E2231]">
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#B77C82]" />
              <div className="text-sm">
                <p className="font-semibold text-[#403044] dark:text-[#F7F2F0]">
                  {initialService.name} is currently Pending Confirmation
                </p>
                <p className="mt-1 text-[#756B73] dark:text-[#CBBEC6]">
                  {initialService.statusNote} Please choose one of our confirmed Approved treatments below.
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="rounded-xl border border-[#403044]/12 bg-[#FFFFFF] p-6 sm:p-8 lg:col-span-8 dark:border-[#F7F2F0]/12 dark:bg-[#2E2231]">
            {confirmed ? (
              <div className="space-y-5">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#403044] dark:text-[#B77C82]" />
                  <div>
                    <h2 className="font-display text-2xl font-semibold text-[#403044] dark:text-[#F7F2F0]">
                      Booking Request Prepared
                    </h2>
                    <p className="mt-1 text-sm text-[#756B73] dark:text-[#CBBEC6]">
                      Confirm your slot instantaneously with our Kapurbawdi reception desk via WhatsApp or phone:
                    </p>
                  </div>
                </div>

                <div className="rounded-lg border border-[#403044]/10 bg-[#F7F2F0] p-4 text-sm dark:border-[#F7F2F0]/10 dark:bg-[#231926]">
                  <p>
                    <strong>Treatment:</strong> {selectedService?.name}
                  </p>
                  <p className="mt-1">
                    <strong>Guest:</strong> {guestName} ({guestType})
                  </p>
                  <p className="mt-1">
                    <strong>Mobile:</strong> <span className="tabular-nums">{guestPhone}</span>
                  </p>
                  <p className="mt-1">
                    <strong>Preferred Timing:</strong> {preferredDate || 'Flexible'} · {preferredWindow}
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  <a
                    href={whatsappBookingHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#403044] px-5 py-2.5 text-sm font-medium text-[#FFFFFF] dark:bg-[#B77C82] dark:text-[#231926]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Send Request on WhatsApp</span>
                  </a>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#403044]/20 px-5 py-2.5 text-sm font-medium text-[#403044] dark:border-[#F7F2F0]/20 dark:text-[#F7F2F0]"
                  >
                    <Phone className="h-4 w-4 text-[#B77C82]" />
                    <span className="tabular-nums">Call {BUSINESS_INFO.phoneDisplay}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setConfirmed(false)}
                    className="rounded-md px-4 py-2 text-xs font-medium text-[#756B73] underline dark:text-[#CBBEC6]"
                  >
                    Modify Request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleBookingSubmit} className="space-y-5" noValidate>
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
                    htmlFor="booking-service"
                    className="block text-xs font-medium text-[#403044] dark:text-[#F7F2F0]"
                  >
                    Select Approved Treatment *
                  </label>
                  <select
                    id="booking-service"
                    value={selectedSlug}
                    onChange={(e) => setSelectedSlug(e.target.value)}
                    className="mt-1.5 w-full rounded-md border border-[#403044]/20 bg-[#F7F2F0] px-3.5 py-2.5 text-sm text-[#302A30] focus:border-[#B77C82] focus:outline-none dark:border-[#F7F2F0]/20 dark:bg-[#231926] dark:text-[#F7F2F0]"
                  >
                    {approvedServices.map((s) => (
                      <option key={s.slug} value={s.slug}>
                        {String(s.id).padStart(2, '0')}. {s.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-xs font-medium text-[#403044] dark:text-[#F7F2F0]"
                    >
                      Your Full Name *
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      required
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder="Full name"
                      className="mt-1.5 w-full rounded-md border border-[#403044]/20 bg-[#F7F2F0] px-3.5 py-2.5 text-sm text-[#302A30] focus:border-[#B77C82] focus:outline-none dark:border-[#F7F2F0]/20 dark:bg-[#231926] dark:text-[#F7F2F0]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="block text-xs font-medium text-[#403044] dark:text-[#F7F2F0]"
                    >
                      Mobile / WhatsApp Number *
                    </label>
                    <input
                      id="booking-phone"
                      type="tel"
                      required
                      value={guestPhone}
                      onChange={(e) => setGuestPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="mt-1.5 w-full rounded-md border border-[#403044]/20 bg-[#F7F2F0] px-3.5 py-2.5 text-sm text-[#302A30] focus:border-[#B77C82] focus:outline-none dark:border-[#F7F2F0]/20 dark:bg-[#231926] dark:text-[#F7F2F0]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="booking-guest-type"
                      className="block text-xs font-medium text-[#403044] dark:text-[#F7F2F0]"
                    >
                      Guest Category
                    </label>
                    <select
                      id="booking-guest-type"
                      value={guestType}
                      onChange={(e) => setGuestType(e.target.value)}
                      className="mt-1.5 w-full rounded-md border border-[#403044]/20 bg-[#F7F2F0] px-3.5 py-2.5 text-sm text-[#302A30] focus:border-[#B77C82] focus:outline-none dark:border-[#F7F2F0]/20 dark:bg-[#231926] dark:text-[#F7F2F0]"
                    >
                      <option>Individual (Men)</option>
                      <option>Individual (Women)</option>
                      <option>Couples Suite (2 Guests)</option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="booking-date"
                      className="block text-xs font-medium text-[#403044] dark:text-[#F7F2F0]"
                    >
                      Preferred Date
                    </label>
                    <input
                      id="booking-date"
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="mt-1.5 w-full rounded-md border border-[#403044]/20 bg-[#F7F2F0] px-3.5 py-2.5 text-sm text-[#302A30] focus:border-[#B77C82] focus:outline-none dark:border-[#F7F2F0]/20 dark:bg-[#231926] dark:text-[#F7F2F0]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="booking-window"
                      className="block text-xs font-medium text-[#403044] dark:text-[#F7F2F0]"
                    >
                      Preferred Window
                    </label>
                    <select
                      id="booking-window"
                      value={preferredWindow}
                      onChange={(e) => setPreferredWindow(e.target.value)}
                      className="mt-1.5 w-full rounded-md border border-[#403044]/20 bg-[#F7F2F0] px-3.5 py-2.5 text-sm text-[#302A30] focus:border-[#B77C82] focus:outline-none dark:border-[#F7F2F0]/20 dark:bg-[#231926] dark:text-[#F7F2F0]"
                    >
                      <option>Morning (10:30 AM – 12:00 PM)</option>
                      <option>Afternoon (12:00 PM – 4:00 PM)</option>
                      <option>Evening (4:00 PM – 8:30 PM)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-notes"
                    className="block text-xs font-medium text-[#403044] dark:text-[#F7F2F0]"
                  >
                    Pressure, Oil or Therapist Preference (Optional)
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g., firm pressure on upper back, unscented oil, or first-time visitor"
                    className="mt-1.5 w-full rounded-md border border-[#403044]/20 bg-[#F7F2F0] px-3.5 py-2.5 text-sm text-[#302A30] focus:border-[#B77C82] focus:outline-none dark:border-[#F7F2F0]/20 dark:bg-[#231926] dark:text-[#F7F2F0]"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#403044] px-5 py-3 text-sm font-medium text-[#FFFFFF] hover:bg-[#523E57] dark:bg-[#B77C82] dark:text-[#231926]"
                >
                  Prepare Appointment Request
                </button>
              </form>
            )}
          </div>

          <aside className="space-y-5 lg:col-span-4">
            <div className="rounded-xl border border-[#403044]/12 bg-[#FFFFFF] p-6 dark:border-[#F7F2F0]/12 dark:bg-[#2E2231]">
              <h2 className="font-display text-xl font-semibold text-[#403044] dark:text-[#F7F2F0]">
                Direct Reception Desk
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[#756B73] dark:text-[#CBBEC6]">
                {BUSINESS_INFO.address.full}
              </p>
              <a
                href={BUSINESS_INFO.phoneHref}
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-md border border-[#403044]/20 px-4 py-2.5 text-sm font-semibold tabular-nums text-[#403044] dark:border-[#F7F2F0]/20 dark:text-[#F7F2F0]"
              >
                <Phone className="h-4 w-4 text-[#B77C82]" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
              <p className="mt-4 text-xs text-[#756B73] dark:text-[#CBBEC6]">
                Review our{' '}
                <Link to="/terms-and-conditions/" className="underline">
                  Spa Conduct &amp; Booking Terms
                </Link>{' '}
                before arrival.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
