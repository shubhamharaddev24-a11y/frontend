import React from "react";
import { Link } from "react-router-dom";

const Terms = () => {
  return (
    <div className="min-h-screen bg-brandBg text-brandTextPrimary pt-28 sm:pt-32 pb-20 px-6">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="space-y-3 border-b border-brandBorder pb-6">
          <p className="text-[11px] font-mono font-semibold uppercase tracking-[0.24em] text-[#5E9400] dark:text-[#76B900]">
            Legal &amp; Compliance
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-normal">Terms &amp; Conditions</h1>
          <p className="text-xs sm:text-sm text-brandTextMuted">
            Last updated: January 2027 &bull; CoreGig (coregig.in)
          </p>
        </div>

        <div className="space-y-6 text-sm leading-relaxed text-brandTextMuted font-light">
          <section className="space-y-2">
            <h2 className="font-serif text-xl text-brandTextPrimary font-normal">1. Services Covered</h2>
            <p>
              <strong>CoreGig</strong> (coregig.in) connects customers and businesses with managed creative, printing, design, digital, and local professional services fulfilled by our in-house Saralgaon studio team (<strong>Shubham Photos Studio</strong> &amp; <strong>Vighnahartha Photo Studio</strong>) or approved creators.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl text-brandTextPrimary font-normal">2. Bookings &amp; Pricing</h2>
            <p>
              Submitting a booking creates a request subject to availability and confirmation. Final pricing, deliverables, advance percentage, and delivery timelines are displayed inside your CoreGig portal before payment is captured.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl text-brandTextPrimary font-normal">3. Payments &amp; Creator Payouts</h2>
            <p>
              Payments may be made securely online via Razorpay (UPI, cards, netbanking, wallets) or direct studio UPI transfer. Creator payouts for externally fulfilled orders are released only after the service is completed and full customer balance is verified.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl text-brandTextPrimary font-normal">4. Account Conduct</h2>
            <p>
              Users and creators agree to provide accurate contact details, respect client confidentiality, avoid unauthorized copying or misuse of portfolios, and not submit fraudulent payment references or spam enquiries.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl text-brandTextPrimary font-normal">5. Delivery &amp; Portfolio Rights</h2>
            <p>
              Delivery timelines depend on project scope (e.g., edited photos, 4K wedding films, print orders, or custom websites). Unless explicitly requested otherwise in writing, CoreGig may display completed non-confidential creative work in its portfolio to showcase studio quality.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl text-brandTextPrimary font-normal">6. Contact &amp; Jurisdiction</h2>
            <p>
              These terms are governed by the laws of India (Maharashtra jurisdiction). Questions:{" "}
              <a href="mailto:coregig.business@gmail.com" className="text-[#5E9400] dark:text-[#76B900] underline">
                coregig.business@gmail.com
              </a>{" "}
              | <strong className="text-brandTextPrimary">+91 88303 31309</strong>.
            </p>
          </section>
        </div>

        <div className="pt-6 border-t border-brandBorder flex flex-wrap gap-4 text-xs">
          <Link to="/privacy-policy" className="text-[#5E9400] dark:text-[#76B900] hover:underline">Privacy Policy</Link>
          <Link to="/refund-policy" className="text-[#5E9400] dark:text-[#76B900] hover:underline">Refund &amp; Cancellation Policy</Link>
          <Link to="/contact" className="text-brandTextMuted hover:text-brandTextPrimary hover:underline">Contact Us</Link>
        </div>
      </div>
    </div>
  );
};

export default Terms;
