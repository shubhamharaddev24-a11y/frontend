import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion as Motion, useReducedMotion } from "framer-motion";
import { Phone, MapPin, Clock, MessageSquare, ArrowRight, CalendarCheck2 } from "lucide-react";
import { leadService } from "../services";
import toast from "../utils/toast";
import EnvelopeCard from "../components/EnvelopeCard";

const MESSAGE_TOPICS = [
  "General Question",
  "Callback Request",
  "Creator / Studio Partnership",
  "Support & Feedback"
];

const Contact = () => {
  const navigate = useNavigate();
  const reduceMotion = useReducedMotion();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    subject: "General Question",
    message: ""
  });
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);

  const handleOpenBookingPortal = () => {
    if (localStorage.getItem("token") && localStorage.getItem("user")) {
      navigate("/dashboard?mode=client");
    } else {
      navigate("/login?redirect=%2Fdashboard%3Fmode%3Dclient");
    }
  };

  const handleSubmitMessage = async (e) => {
    e.preventDefault();
    setError("");

    const cleanName = form.name.trim();
    const cleanPhone = form.phone.trim();
    const cleanEmail = form.email.trim();
    const cleanSubject = form.subject.trim() || "General Question";
    const cleanMessage = form.message.trim();

    if (cleanName.length < 2) {
      const msg = "Please enter your full name (at least 2 characters).";
      setError(msg);
      toast.error(msg);
      return;
    }

    const digitCount = cleanPhone.replace(/\D/g, "").length;
    if (digitCount < 10) {
      const msg = "Please provide a valid 10-digit mobile number.";
      setError(msg);
      toast.error(msg);
      return;
    }

    if (!cleanMessage) {
      const msg = "Please write a brief message before sending.";
      setError(msg);
      toast.error(msg);
      return;
    }

    setIsSubmitting(true);
    try {
      await leadService.createLead({
        name: cleanName,
        phone: cleanPhone,
        email: cleanEmail || undefined,
        subject: cleanSubject,
        service: cleanSubject,
        message: cleanMessage,
        source: "website",
        status: "new"
      });

      setSubmittedData({
        name: cleanName,
        phone: cleanPhone,
        subject: cleanSubject,
        message: cleanMessage
      });
      setForm({
        name: "",
        phone: "",
        email: "",
        subject: "General Question",
        message: ""
      });
      toast.success("Message sent to CREAONNECT Studio Desk.");
    } catch (err) {
      const errMsg =
        err.response?.data?.message ||
        "Unable to send message right now. Please call or WhatsApp us directly.";
      setError(errMsg);
      toast.error(errMsg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const whatsappDirectUrl =
    "https://wa.me/918830331309?text=Hi%20CREAONNECT%20Studio%2C%20I%20would%20like%20to%20get%20in%20touch.";

  const whatsappSuccessUrl = submittedData
    ? `https://wa.me/918830331309?text=${encodeURIComponent(
        `Hi CREAONNECT Studio,\nName: ${submittedData.name}\nMobile: ${submittedData.phone}\nTopic: ${submittedData.subject}\nMessage: ${submittedData.message}`
      )}`
    : whatsappDirectUrl;

  return (
    <div className="bg-brandBg text-brandTextPrimary min-h-screen pb-20 pt-28 sm:pt-32 px-5 sm:px-10">
      <section className="mx-auto max-w-5xl space-y-10 sm:space-y-12">
        {/* Header */}
        <Motion.div
          className="text-center max-w-2xl mx-auto space-y-3"
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-[11px] font-mono font-semibold uppercase tracking-[0.25em] text-[#5E9400] dark:text-[#76B900]">
            CONTACT CREAONNECT
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-brandTextPrimary font-normal leading-tight">
            Get in Touch With Our Studio Team
          </h1>
          <p className="text-sm sm:text-base text-brandTextMuted font-light leading-relaxed">
            Visit our studio desk in Murbad, reach us directly by phone or WhatsApp, or drop us a quick general message.
          </p>
        </Motion.div>

        {/* Main 2-Column Content */}
        <Motion.div
          className="grid gap-8 md:grid-cols-12 items-start"
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Left Column: Direct Studio Contact Details + Client Portal Shortcut */}
          <div className="md:col-span-5 space-y-5">
            <div className="space-y-5 rounded-2xl border border-brandBorder bg-brandSurface p-6 sm:p-7 text-sm text-brandTextMuted font-light shadow-sm">
              <h2 className="font-serif text-2xl font-normal text-brandTextPrimary">
                Studio &amp; Office Details
              </h2>

              <div className="flex items-start gap-3">
                <div className="h-9 w-9 rounded-lg bg-[#76B900]/12 border border-[#76B900]/25 text-[#5E9400] dark:text-[#76B900] flex items-center justify-center shrink-0 mt-0.5">
                  <Phone size={16} />
                </div>
                <div>
                  <p className="text-[10.5px] font-mono font-semibold uppercase tracking-[0.2em] text-[#5E9400] dark:text-[#76B900]">
                    Direct Call / WhatsApp
                  </p>
                  <a
                    href="tel:8830331309"
                    className="mt-1 inline-block text-sm font-semibold text-brandTextPrimary hover:text-[#76B900] transition-colors !no-underline"
                  >
                    +91 88303 31309
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="h-9 w-9 rounded-lg bg-[#76B900]/12 border border-[#76B900]/25 text-[#5E9400] dark:text-[#76B900] flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin size={16} />
                </div>
                <div>
                  <p className="text-[10.5px] font-mono font-semibold uppercase tracking-[0.2em] text-[#5E9400] dark:text-[#76B900]">
                    Studio Address
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-brandTextMuted">
                    <strong>Shubham Photos Studio</strong> &amp; <strong>Vighnahartha Photo Studio</strong> &mdash; Main bazaar road near bus stand, opposite Saralgaon Police Chowki, Murbad.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="h-9 w-9 rounded-lg bg-[#76B900]/12 border border-[#76B900]/25 text-[#5E9400] dark:text-[#76B900] flex items-center justify-center shrink-0 mt-0.5">
                  <Clock size={16} />
                </div>
                <div>
                  <p className="text-[10.5px] font-mono font-semibold uppercase tracking-[0.2em] text-[#5E9400] dark:text-[#76B900]">
                    Working Hours
                  </p>
                  <p className="mt-1 text-sm text-brandTextMuted">
                    Open Daily:{" "}
                    <span className="text-brandTextPrimary font-medium">9:00 AM &ndash; 8:00 PM</span>
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="tel:8830331309"
                  className="flex-1 text-center py-3 bg-[#76B900] hover:bg-[#68A500] !text-black text-xs font-extrabold uppercase tracking-[0.16em] transition-colors rounded-xl !no-underline"
                >
                  Call Direct
                </a>
                <a
                  href={whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center py-3 border border-brandBorder !text-brandTextPrimary text-xs font-bold uppercase tracking-[0.16em] transition-colors hover:border-[#76B900] hover:!text-[#76B900] rounded-xl !no-underline"
                >
                  WhatsApp
                </a>
              </div>
            </div>

            {/* Clean Pointer to Booking Dashboard for Shoot/Service Orders */}
            <div className="rounded-2xl border border-[#76B900]/30 bg-[#76B900]/[0.06] p-5 space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-[0.16em] text-[#5E9400] dark:text-[#76B900]">
                <CalendarCheck2 size={15} />
                <span>Looking to Book a Shoot?</span>
              </div>
              <p className="text-xs text-brandTextMuted leading-relaxed">
                For wedding cinematography, pre-wedding shoots, design prints, or web commissions with transparent pricing, book inside our Client Portal.
              </p>
              <button
                type="button"
                onClick={handleOpenBookingPortal}
                className="inline-flex items-center gap-2 text-xs font-bold text-brandTextPrimary hover:text-[#76B900] transition-colors cursor-pointer"
              >
                <span>Open Client Booking Portal</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>

          {/* Right Column: Clean Normal Contact Message Form */}
          <div className="md:col-span-7 rounded-2xl border border-brandBorder bg-brandSurface p-6 sm:p-8 text-sm text-brandTextMuted shadow-sm">
            {submittedData ? (
              <div className="flex flex-col items-center justify-center text-center gap-5 py-4 w-full">
                <div className="space-y-1">
                  <h2 className="font-serif text-2xl text-brandTextPrimary">
                    Message Received!
                  </h2>
                  <p className="text-xs text-brandTextMuted">
                    Thanks for writing to us. Our studio team will reach back shortly.
                  </p>
                </div>

                <EnvelopeCard
                  title="Thank You!"
                  subtitle={`Hi ${submittedData.name}, we received your message (${submittedData.subject}).`}
                  body={`Contact: ${submittedData.phone}`}
                  signature="CREAONNECT"
                  useLogoSeal={true}
                />

                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <a
                    href={whatsappSuccessUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#76B900] hover:bg-[#68A500] !text-black text-xs font-bold uppercase tracking-wider !no-underline"
                  >
                    <MessageSquare size={14} />
                    <span>Also Chat on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmittedData(null)}
                    className="px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-brandTextMuted hover:text-brandTextPrimary underline cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <div className="w-full space-y-5">
                <div>
                  <h2 className="font-serif text-2xl font-normal text-brandTextPrimary">
                    Send Us a Message
                  </h2>
                  <p className="mt-1 text-xs text-brandTextMuted font-light">
                    Questions, feedback, creator onboarding inquiries, or callback requests.
                  </p>
                </div>

                <form className="space-y-4" onSubmit={handleSubmitMessage}>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="contact-name" className="text-[11px] font-semibold uppercase tracking-wider text-brandTextMuted">
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        placeholder="e.g. Rohan Deshmukh"
                        className="p-3 border border-brandBorder bg-brandSurfaceSoft text-brandTextPrimary outline-none focus:border-[#76B900] rounded-xl transition-colors text-sm"
                        value={form.name}
                        onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="contact-phone" className="text-[11px] font-semibold uppercase tracking-wider text-brandTextMuted">
                        Mobile Number *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        className="p-3 border border-brandBorder bg-brandSurfaceSoft text-brandTextPrimary outline-none focus:border-[#76B900] rounded-xl transition-colors text-sm"
                        value={form.phone}
                        onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="contact-email" className="text-[11px] font-semibold uppercase tracking-wider text-brandTextMuted">
                      Email Address (Optional)
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      placeholder="you@example.com"
                      className="p-3 border border-brandBorder bg-brandSurfaceSoft text-brandTextPrimary outline-none focus:border-[#76B900] rounded-xl transition-colors text-sm"
                      value={form.email}
                      onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="contact-subject" className="text-[11px] font-semibold uppercase tracking-wider text-brandTextMuted">
                      Topic
                    </label>
                    <div className="flex flex-wrap gap-1.5">
                      {MESSAGE_TOPICS.map((topic) => {
                        const active = form.subject === topic;
                        return (
                          <button
                            key={topic}
                            type="button"
                            onClick={() => setForm((f) => ({ ...f, subject: topic }))}
                            className={`px-3 py-1.5 rounded-full text-[11px] font-medium transition-colors cursor-pointer ${
                              active
                                ? "bg-[#76B900] text-black font-bold"
                                : "border border-brandBorder bg-brandSurfaceSoft text-brandTextMuted hover:text-brandTextPrimary"
                            }`}
                          >
                            {topic}
                          </button>
                        );
                      })}
                    </div>
                    <input
                      id="contact-subject"
                      type="text"
                      placeholder="Or enter a custom subject..."
                      className="p-3 border border-brandBorder bg-brandSurfaceSoft text-brandTextPrimary outline-none focus:border-[#76B900] rounded-xl transition-colors text-sm"
                      value={form.subject}
                      onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="contact-message" className="text-[11px] font-semibold uppercase tracking-wider text-brandTextMuted">
                      Your Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      className="p-3 border border-brandBorder bg-brandSurfaceSoft text-brandTextPrimary outline-none focus:border-[#76B900] rounded-xl transition-colors text-sm"
                      value={form.message}
                      onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                      placeholder="How can our studio team help you?"
                    />
                  </div>

                  {error && (
                    <p className="text-xs font-medium text-red-500">{error}</p>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 bg-[#76B900] hover:bg-[#68A500] text-black font-extrabold text-xs uppercase tracking-[0.18em] rounded-xl shadow-md transition-all active:scale-[0.99] disabled:opacity-50 inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>{isSubmitting ? "Sending Message..." : "Send Message"}</span>
                    <ArrowRight size={14} />
                  </button>
                </form>
              </div>
            )}
          </div>
        </Motion.div>

        {/* Studio Location Map */}
        <div className="overflow-hidden border border-brandBorder bg-brandSurface rounded-2xl shadow-sm">
          <iframe
            title="CREAONNECT Studio Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d231.69221193805333!2d73.49234646000684!3d19.28593803191094!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bdd6354ef9e4943%3A0xcf202aae594562d2!2sShubham%20photos%20studio%20%26%20printing%20press!5e1!3m2!1sen!2sin!4v1771245383413!5m2!1sen!2sin"
            className="h-64 w-full border-0 md:h-80"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </div>
  );
};

export default Contact;
