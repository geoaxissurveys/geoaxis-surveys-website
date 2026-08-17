import React, { useState } from "react";
import { Phone, Mail, MapPin, CheckCircle2, Send, MessageSquare, Loader2 } from "lucide-react";

export default function Contact() {
  const [clientName, setClientName] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [serviceRequired, setServiceRequired] = useState("total-station");
  const [clientMessage, setClientMessage] = useState("");
  const [validationError, setValidationError] = useState("");
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionError, setSubmissionError] = useState("");

  const handleSubmitConsultation = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError("");
    setSubmissionError("");

    if (!clientName.trim() || !clientPhone.trim() || !serviceRequired || !clientMessage.trim()) {
      setValidationError("Please fill out Name, Mobile Number, Service, and Site Requirements.");
      return;
    }

    // Indian mobile number validation: optional +91 or 91, followed by 10 digits starting with 6-9
    const phoneRegex = /^(?:\+?91[\-\s]?)?[6789]\d{9}$/;
    if (!phoneRegex.test(clientPhone.trim().replace(/\s+/g, ''))) {
      setValidationError("Please enter a valid Indian mobile number.");
      return;
    }

    // Valid email format if provided
    if (clientEmail.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(clientEmail.trim())) {
        setValidationError("Please enter a valid email address format.");
        return;
      }
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: clientName.trim(),
          phone: clientPhone.trim(),
          email: clientEmail.trim(),
          service: serviceRequired,
          message: clientMessage.trim()
        })
      });

      if (!response.ok) {
        throw new Error("Failed to send request");
      }

      setFormSubmitted(true);
      // Clear the form fields after successful submission as requested
      setClientName("");
      setClientPhone("");
      setClientEmail("");
      setServiceRequired("total-station");
      setClientMessage("");
    } catch (err) {
      setSubmissionError("Unable to send your request. Please try again or contact us directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetForm = () => {
    setFormSubmitted(false);
    setValidationError("");
    setSubmissionError("");
  };

  return (
    <section id="contact" className="py-32 relative bg-[#111111] overflow-hidden border-t border-white/5">
      {/* Immersive background graphic of corporate high rise with precise surveyor alignment feel */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2000"
          alt="Commercial property alignment"
          className="w-full h-full object-cover object-center scale-100 opacity-20 filter brightness-[0.25]"
        />
        <div className="absolute inset-0 bg-[#111111]/85" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#111111] via-transparent to-[#111111]" />
        <div className="absolute inset-0 fine-grid opacity-15 pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        
        {/* Header Title Grid in luxury layout */}
        <div className="grid lg:grid-cols-12 gap-8 mb-20 items-start">
          <div className="lg:col-span-6">
            <span className="font-sans text-xs text-[#E53935] tracking-widest uppercase font-bold block mb-2">
              Get In Touch
            </span>
            <h2 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight">
              Request a Consultation
            </h2>
            <div className="h-[2px] w-16 bg-[#E53935] mt-5" />
          </div>
          <div className="lg:col-span-6 lg:pt-6">
            <p className="text-zinc-400 text-sm sm:text-base leading-relaxed font-normal">
              Connect with India's trusted land alignment specialists. Let our experienced engineering personnel review your property blueprint, topographic contour requirements, or Total Station on-site alignment goals today.
            </p>
          </div>
        </div>

        {/* Contact Info Channels Grid using the dark glass panels */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          
          {/* Channel 1: Phone Hotline */}
          <div className="bg-white/[0.02] backdrop-blur-md p-6 rounded-2xl border border-white/10 flex flex-col justify-between hover:border-[#E53935]/40 hover:bg-white/[0.04] transition-all duration-400 shadow-xl">
            <div className="flex flex-col gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#E53935]/10 text-[#E53935] flex items-center justify-center border border-[#E53935]/25">
                <Phone className="w-5 h-5 shrink-0" />
              </div>
              <div>
                <h3 className="font-sans text-[11px] font-extrabold text-zinc-500 tracking-wider uppercase leading-none">
                  Field Telephony Support
                </h3>
                <a
                  href="tel:+918105025743"
                  className="text-xl font-sans font-bold text-white block mt-3 hover:text-[#E53935] transition-colors"
                >
                  +91 8105025743
                </a>
                <span className="text-[11px] text-zinc-405 font-sans mt-1 block font-normal">
                  Available Mon-Sat: 08:30 AM to 06:30 PM
                </span>
              </div>
            </div>
            <a
              href="tel:+918105025743"
              className="mt-8 w-full text-center py-3 text-xs font-sans tracking-widest text-white bg-[#E53935] hover:bg-[#c62828] transition-all font-bold uppercase rounded-lg shadow-md inline-block cursor-pointer"
            >
              Call Field Coordinator
            </a>
          </div>

          {/* Channel 2: WhatsApp Chat Channel */}
          <div className="bg-white/[0.02] backdrop-blur-md p-6 rounded-2xl border border-white/10 flex flex-col justify-between hover:border-emerald-500/40 hover:bg-white/[0.04] transition-all duration-400 shadow-xl">
            <div className="flex flex-col gap-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-505/10 text-emerald-400 flex items-center justify-center border border-emerald-500/25 bg-emerald-500/10">
                <MessageSquare className="w-5 h-5 shrink-0" />
              </div>
              <div>
                <h3 className="font-sans text-[11px] font-extrabold text-[#111111]/30 dark:text-zinc-500 tracking-wider uppercase leading-none">
                  Instant Support Chat
                </h3>
                <a
                  href="https://wa.me/918105025743?text=Hi%20GeoAxis%20Surveys,%20I'm%20interested%20in%20arranging%20a%20professional%2520survey."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xl font-sans font-bold text-white block mt-3 hover:text-emerald-450 transition-colors"
                >
                  WhatsApp Direct
                </a>
                <span className="text-[11px] text-zinc-405 font-sans mt-1 block font-normal">
                  Message on WhatsApp for quick, real-time responses.
                </span>
              </div>
            </div>
            <a
              href="https://wa.me/918105025743?text=Hi%20GeoAxis%20Surveys,%20I'm%20interested%20in%20arranging%20a%20professional%2520survey."
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 w-full text-center py-3 text-xs font-sans tracking-widest text-[#FFFFFF] bg-emerald-500 hover:bg-emerald-600 transition-all font-bold uppercase rounded-lg shadow-md inline-block cursor-pointer"
            >
              Chat on WhatsApp
            </a>
          </div>

          {/* Channel 3: Email Pipe */}
          <div className="bg-white/[0.02] backdrop-blur-md p-6 rounded-2xl border border-white/10 flex flex-col justify-between hover:border-[#E53935]/40 hover:bg-white/[0.04] transition-all duration-400 shadow-xl">
            <div className="flex flex-col gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#E53935]/10 text-[#E53935] flex items-center justify-center border border-[#E53935]/25">
                <Mail className="w-5 h-5 shrink-0" />
              </div>
              <div>
                <h3 className="font-sans text-[11px] font-extrabold text-zinc-500 tracking-wider uppercase leading-none">
                  Procurement Email Pipeline
                </h3>
                <a
                  href="mailto:surveysgeoaxis@gmail.com"
                  className="text-white text-base font-sans font-bold block mt-3 break-all hover:text-[#E53935] transition-colors"
                >
                  surveysgeoaxis@gmail.com
                </a>
                <span className="text-[11px] text-zinc-405 font-sans mt-1 block font-normal">
                  Official RFP request tenders, coordinates, and lists.
                </span>
              </div>
            </div>
            <a
              href="mailto:surveysgeoaxis@gmail.com"
              className="mt-8 w-full text-center py-3 text-xs font-sans tracking-widest text-[#FFFFFF] bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 transition-all uppercase font-bold rounded-lg inline-block"
            >
              Send Direct Email
            </a>
          </div>
        </div>

        {/* Dual Layout: Contact Form & Google Maps embedded */}
        <div id="request-consultation-section" className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Glassmorphic contact form card section */}
          <div className="lg:col-span-7 bg-white/[0.02] border border-white/10 rounded-3xl p-6 sm:p-10 relative overflow-hidden shadow-2xl backdrop-blur-md">
            {!formSubmitted ? (
              <form onSubmit={handleSubmitConsultation} className="flex flex-col gap-6">
                <div>
                  <h3 className="font-sans font-extrabold text-2xl text-white">
                    Submit Project Request
                  </h3>
                  <p className="text-sm text-zinc-400 mt-1 font-normal">
                    Describe your site metrics and layout constraints. A senior surveyor will address the inquiry.
                  </p>
                </div>

                {validationError && (
                  <div className="p-3.5 bg-red-900/20 border border-red-500/40 text-red-200 rounded-xl font-sans text-xs font-bold shadow-inner animate-shake">
                    {validationError}
                  </div>
                )}
                {submissionError && (
                  <div className="p-3.5 bg-red-900/20 border border-red-500/40 text-red-200 rounded-xl font-sans text-xs font-bold shadow-inner animate-shake">
                    {submissionError}
                  </div>
                )}

                <div className="grid sm:grid-cols-2 gap-6">
                  {/* Client Name Input */}
                  <div className="flex flex-col gap-2">
                    <label className="font-sans text-[11px] font-extrabold text-zinc-400 uppercase tracking-wider">
                      Name / Professional Title
                    </label>
                    <input
                      required
                      type="text"
                      id="client-name"
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder="e.g. Architect Suresh Kumar"
                      className="bg-black/40 border border-white/10 text-white font-sans text-xs px-4 py-3.5 rounded-xl focus:border-[#E53935] focus:outline-none focus:ring-1 focus:ring-[#E53935] transition-all shadow-inner disabled:opacity-50"
                      disabled={isSubmitting}
                    />
                  </div>

                  {/* Mobile Number Input */}
                  <div className="flex flex-col gap-2">
                    <label className="font-sans text-[11px] font-extrabold text-zinc-400 uppercase tracking-wider">
                      Mobile Number (+91)
                    </label>
                    <input
                      required
                      type="tel"
                      id="client-phone"
                      value={clientPhone}
                      onChange={(e) => setClientPhone(e.target.value)}
                      placeholder="e.g. +91 81050 25743"
                      className="bg-black/40 border border-white/10 text-white font-sans text-xs px-4 py-3.5 rounded-xl focus:border-[#E53935] focus:outline-none focus:ring-1 focus:ring-[#E53935] transition-all shadow-inner disabled:opacity-50"
                      disabled={isSubmitting}
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  {/* Email Support */}
                  <div className="flex flex-col gap-2">
                    <label className="font-sans text-[11px] font-extrabold text-zinc-400 uppercase tracking-wider">
                      Corporate Email Address
                    </label>
                    <input
                      type="email"
                      id="client-email"
                      value={clientEmail}
                      onChange={(e) => setClientEmail(e.target.value)}
                      placeholder="e.g. projects@clientfirm.com"
                      className="bg-black/40 border border-white/10 text-white font-sans text-xs px-4 py-3.5 rounded-xl focus:border-[#E53935] focus:outline-none focus:ring-1 focus:ring-[#E53935] transition-all shadow-inner disabled:opacity-50"
                      disabled={isSubmitting}
                    />
                  </div>

                  {/* Services dropdown option */}
                  <div className="flex flex-col gap-2">
                    <label className="font-sans text-[11px] font-extrabold text-zinc-400 uppercase tracking-wider">
                      Survey Service Required
                    </label>
                    <select
                      id="service-required"
                      value={serviceRequired}
                      onChange={(e) => setServiceRequired(e.target.value)}
                      className="bg-black/40 border border-white/10 text-white font-sans text-xs px-4 py-3.5 rounded-xl focus:border-[#E53935] focus:outline-none focus:ring-1 focus:ring-[#E53935] transition-all shadow-sm cursor-pointer disabled:opacity-50"
                      disabled={isSubmitting}
                    >
                      <option value="total-station" className="bg-[#111111]">Total Station Coordinate Survey</option>
                      <option value="layout-marking" className="bg-[#111111]">On-Site Column Layout Marking</option>
                      <option value="boundary-survey" className="bg-[#111111]">Boundary Demarcation &amp; Verification</option>
                      <option value="topographic-survey" className="bg-[#111111]">Topographic Terrain Elevation Map</option>
                      <option value="contour-survey" className="bg-[#111111]">Slope Contours &amp; cut-fill calculations</option>
                      <option value="level-survey" className="bg-[#111111]">RL Benchmark Leveling Survey</option>
                      <option value="as-built-survey" className="bg-[#111111]">As-Built Post-Audit Analysis</option>
                      <option value="construction-support" className="bg-[#111111]">Continuous On-Site Engineering Support</option>
                      <option value="autocad-drafting" className="bg-[#111111]">AutoCAD Drafting &amp; Drawing Output</option>
                    </select>
                  </div>
                </div>

                {/* Message input area */}
                <div className="flex flex-col gap-2">
                  <label className="font-sans text-[11px] font-extrabold text-zinc-400 uppercase tracking-wider">
                    Detailed Consultation Requirements / Site Scope
                  </label>
                  <textarea
                    required
                    id="message"
                    rows={4}
                    value={clientMessage}
                    onChange={(e) => setClientMessage(e.target.value)}
                    placeholder="e.g. We require precise column marking and center point offset staking for an upcoming multi-story residential building layout..."
                    className="bg-black/40 border border-white/10 text-white font-sans text-xs px-4 py-3.5 rounded-xl focus:border-[#E53935] focus:outline-none focus:ring-1 focus:ring-[#E53935] transition-all shadow-inner resize-y min-h-[100px] disabled:opacity-50"
                    disabled={isSubmitting}
                  />
                </div>

                {/* Submit button only */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full text-center py-4.5 text-xs font-sans tracking-widest text-[#FFFFFF] bg-[#E53935] hover:bg-[#c62828] transition-all font-bold uppercase rounded-xl shadow-lg mt-2 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Sending Request...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Request Consultation &amp; Dispatch Field Engineer
                    </>
                  )}
                </button>
              </form>
            ) : (
              /* Success dispatch screen */
              <div className="flex flex-col gap-6 items-center text-center justify-center py-10 animate-in fade-in duration-500">
                <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center border border-emerald-500/20">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="font-sans font-extrabold text-2xl text-white">
                    Request received successfully.
                  </h3>
                  <p className="text-zinc-400 text-sm mt-2 max-w-md mx-auto font-normal">
                    Our survey team will contact you shortly.
                  </p>
                </div>

                <button
                  onClick={handleResetForm}
                  className="px-6 py-3 text-xs font-sans tracking-widest text-[#FFFFFF] border border-white/10 bg-white/5 hover:bg-white/10 transition-colors uppercase font-bold rounded-xl mt-4 cursor-pointer"
                >
                  Submit Another Request
                </button>
              </div>
            )}
          </div>

          {/* Luxury Google Maps Embed Section */}
          <div className="lg:col-span-5 h-full min-h-[460px] flex flex-col gap-6 relative">
            <div className="bg-white/[0.02] border border-white/10 rounded-3xl overflow-hidden h-full min-h-[380px] shadow-2xl relative">
              <iframe
                title="GeoAxis Surveys Karnataka Area Operations Locator"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.8406180211116!2d77.58721467590807!3d13.0333202139401!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae179730a8427f%3A0x7fe32bdfccc5b4d7!2sHebbal%2C%20Bengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1716300000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                className="absolute inset-0 grayscale contrast-[1.1] filter invert-[0.9] opacity-[0.8] border-0"
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/10 flex items-center gap-1.5 shadow-lg">
                <MapPin className="w-3.5 h-3.5 text-[#E53935]" />
                <span className="text-[10px] font-sans font-bold uppercase text-white tracking-widest">
                  Hebbal Office, Bengaluru
                </span>
              </div>
            </div>

            <div className="bg-white/[0.02] border border-white/10 p-5 rounded-3xl flex flex-col gap-1.5 backdrop-blur-md">
              <h4 className="font-sans text-xs font-bold text-[#E53935] uppercase tracking-widest">
                Verification Note
              </h4>
              <p className="text-[11px] text-zinc-400 leading-relaxed font-normal">
                Our central operational crew covers entire regions including Hebbal, Chikkamagaluru, Harohalli, Bengaluru, and neighboring areas. On-site dispatch available upon coordinate authorization.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
