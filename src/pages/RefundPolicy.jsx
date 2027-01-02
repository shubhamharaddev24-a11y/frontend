import React from "react";
import { Link } from "react-router-dom";

const RefundPolicy = () => {
  return (
    <div className="min-h-screen bg-brandBg text-brandTextPrimary pt-28 sm:pt-32 pb-20 px-6">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="space-y-3 border-b border-brandBorder pb-6">
          <p className="text-[11px] font-mono font-semibold uppercase tracking-[0.24em] text-[#5E9400] dark:text-[#76B900]">
            Legal &amp; Compliance
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-normal">Refund &amp; Cancellation Policy</h1>
          <p className="text-xs sm:text-sm text-brandTextMuted">
            Last updated: January 2027 &bull; CoreGig (coregig.in)
          </p>
        </div>

        <div className="space-y-6 text-sm leading-relaxed text-brandTextMuted font-light">
          <section className="space-y-2">
            <h2 className="font-serif text-xl text-brandTextPrimary font-normal">1. Booking Cancellations</h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li><strong className="text-brandTextPrimary">7+ days before event / project start:</strong> Eligible for full refund or free rescheduling, minus any non-recoverable third-party print/material costs already incurred.</li>
              <li><strong className="text-brandTextPrimary">Within 7 days of event / shoot date:</strong> Advance booking amounts help reserve crew and dates and may be adjusted toward a future date or partially refunded depending on crew commitments.</li>
              <li><strong className="text-brandTextPrimary">Custom print, flex, design &amp; website work:</strong> Once artwork is approved or printing/development has begun, costs for completed milestones are non-refundable.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl text-brandTextPrimary font-normal">2. Duplicate or Failed Payments</h2>
            <p>
              If money is debited via Razorpay or UPI for a failed or duplicate transaction, please share your payment ID or UTR on{" "}
              <a href="mailto:coregig.business@gmail.com" className="text-[#5E9400] dark:text-[#76B900] underline">
                coregig.business@gmail.com
              </a>{" "}
              or WhatsApp <strong className="text-brandTextPrimary">+91 88303 31309</strong>. Verified failed/duplicate charges are refunded in full.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl text-brandTextPrimary font-normal">3. Refund Processing Timeline</h2>
            <p>
              Approved refunds are issued back to the <strong>original payment method</strong> (Razorpay source account / UPI / bank) within <strong>5–7 business days</strong>, subject to your bank&apos;s processing timeline.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl text-brandTextPrimary font-normal">4. Studio Cancellation</h2>
            <p>
              In the rare event CoreGig must cancel a confirmed booking due to unavoidable circumstances and cannot arrange an equivalent verified team, <strong>100% of paid amounts</strong> will be refunded promptly.
            </p>
          </section>
        </div>

        <div className="pt-6 border-t border-brandBorder flex flex-wrap gap-4 text-xs">
          <Link to="/privacy-policy" className="text-[#5E9400] dark:text-[#76B900] hover:underline">Privacy Policy</Link>
          <Link to="/terms" className="text-[#5E9400] dark:text-[#76B900] hover:underline">Terms &amp; Conditions</Link>
          <Link to="/contact" className="text-brandTextMuted hover:text-brandTextPrimary hover:underline">Contact Us</Link>
        </div>
      </div>
    </div>
  );
};

export default RefundPolicy;
