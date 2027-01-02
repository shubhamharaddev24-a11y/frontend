import React from "react";
import { Link } from "react-router-dom";

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-brandBg text-brandTextPrimary pt-28 sm:pt-32 pb-20 px-6">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="space-y-3 border-b border-brandBorder pb-6">
          <p className="text-[11px] font-mono font-semibold uppercase tracking-[0.24em] text-[#5E9400] dark:text-[#76B900]">
            Legal &amp; Compliance
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-normal">Privacy Policy</h1>
          <p className="text-xs sm:text-sm text-brandTextMuted">
            Last updated: January 2027 &bull; CoreGig (coregig.in)
          </p>
        </div>

        <div className="space-y-6 text-sm leading-relaxed text-brandTextMuted font-light">
          <section className="space-y-2">
            <h2 className="font-serif text-xl text-brandTextPrimary font-normal">1. Information We Collect</h2>
            <p>
              When you enquire, register, book a service, or join as a creator on <strong>CoreGig</strong> (operated alongside partner studios <strong>Shubham Photos Studio</strong> and <strong>Vighnahartha Photo Studio</strong> in Saralgaon, Murbad), we may collect your name, email address, phone/WhatsApp number, event date and location, service preferences, portfolio/skill details, and creator payout details (UPI/bank details solely for settling completed work).
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl text-brandTextPrimary font-normal">2. Payments &amp; Financial Security</h2>
            <p>
              Online payments are processed securely through <strong>Razorpay</strong> (PCI-DSS compliant). CoreGig never stores your credit/debit card numbers, CVV, UPI PIN, or netbanking passwords on our servers. Only payment reference IDs, amounts, and verification statuses are recorded to manage your booking ledger.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl text-brandTextPrimary font-normal">3. How We Use Your Data</h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>To review, confirm, and deliver your booked photography, film, design, printing, interior, or web services.</li>
              <li>To send booking confirmations, status updates, invoices, and support replies.</li>
              <li>To keep customer contact details masked from public creator listings until an order is confirmed and assigned.</li>
              <li>To settle payouts accurately to verified creators and prevent fraud.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl text-brandTextPrimary font-normal">4. Data Sharing &amp; Storage</h2>
            <p>
              We do not sell your personal information. Data is shared strictly as needed to fulfill your order (for example, with the assigned verified creator or payment processor Razorpay) or when required by Indian law.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl text-brandTextPrimary font-normal">5. Contact &amp; Data Requests</h2>
            <p>
              To request updates or deletion of your account data, contact us at{" "}
              <a href="mailto:coregig.business@gmail.com" className="text-[#5E9400] dark:text-[#76B900] underline">
                coregig.business@gmail.com
              </a>{" "}
              or call/WhatsApp <strong className="text-brandTextPrimary">+91 88303 31309</strong>. Address: Main Bazaar Road, Near Bus Stand, Opposite Saralgaon Police Chowki, Saralgaon, Murbad, Maharashtra 421401.
            </p>
          </section>
        </div>

        <div className="pt-6 border-t border-brandBorder flex flex-wrap gap-4 text-xs">
          <Link to="/terms" className="text-[#5E9400] dark:text-[#76B900] hover:underline">Terms &amp; Conditions</Link>
          <Link to="/refund-policy" className="text-[#5E9400] dark:text-[#76B900] hover:underline">Refund &amp; Cancellation Policy</Link>
          <Link to="/contact" className="text-brandTextMuted hover:text-brandTextPrimary hover:underline">Contact Us</Link>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
