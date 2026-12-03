import React, { useState, useEffect } from 'react';
import { LEASE_END_OPTIONS } from './QuickQuoteForm';
import PageHero from './PageHero';
import { useLocation } from 'react-router-dom';
import { submitLead } from '../lib/submitForm';
import FormError from './FormError';
import { Mail, Phone, MapPin, Send, Clock, MessageSquare, Printer, ArrowRight } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    service: '',
    message: '',
    lease_end: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [hasError, setHasError] = useState(false);
  const location = useLocation();

  // Pre-select the service when arriving from a "Get Quote" button, e.g. /contact?service=equipment-lease
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const service = params.get('service');
    const plan = params.get('plan');
    const model = params.get('model');
    const note = params.get('note');
    if (service || plan || model || note) {
      setFormData(prev => ({
        ...prev,
        ...(service ? { service } : {}),
        ...(plan && !prev.message ? { message: `I'm interested in the ${plan} maintenance plan.` } : {}),
        ...(model && !prev.message ? { message: `I'm interested in the Kyocera ${model}.` } : {}),
        ...(note && !prev.message ? { message: note } : {}),
      }));
    }
  }, [location.search]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const botField = (e.currentTarget.elements.namedItem('bot-field') as HTMLInputElement | null)?.value;
    setIsSubmitting(true);
    setHasError(false);
    const ok = await submitLead({ ...formData, source: 'Contact page', 'bot-field': botField });
    setIsSubmitting(false);
    if (ok) setIsSubmitted(true); else setHasError(true);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      company: '',
      phone: '',
      service: '',
      message: '',
      lease_end: ''
    });
    setIsSubmitted(false);
  };

  return (
    <>
      <PageHero
        eyebrow="Mon–Fri, 8 AM – 5 PM · Saskatoon"
        title="Contact Vonex Business Solutions"
        subtitle="Call, email or send the form below. We reply within one business day."
        ctaLabel="Send Us a Message"
        ctaHref="#quote-form"
      />

    <>

      {/* ── PAGE CONTENT ─────────────────────────────────────────────────── */}
      <div>
        <section id="contact" className="py-16 md:py-20 bg-gray-50">
          <div className="container-custom">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">

              {/* LEFT — CONTACT INFO */}
              <div>
                <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-8">How to Reach Us</h2>

                <div className="space-y-6 lg:space-y-8">
                  <div className="flex items-start space-x-4">
                    <div className="p-3 lg:p-4 bg-primary-100 rounded-xl shadow-md">
                      <Phone className="h-5 w-5 lg:h-6 lg:w-6 text-primary-600" />
                    </div>
                    <div>
                      <h2 className="font-bold text-gray-900 text-lg">Service & Support Line</h2>
                      <a
                        href="tel:306-881-0341"
                        className="text-xl lg:text-2xl font-bold text-primary-600 mb-1 block hover:text-primary-700 transition-colors duration-200"
                      >
                        (306) 881-0341
                      </a>
                      <p className="text-gray-600">Mon–Fri, 8:00 AM – 5:00 PM</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="p-3 lg:p-4 bg-primary-100 rounded-xl shadow-md">
                      <Mail className="h-5 w-5 lg:h-6 lg:w-6 text-primary-600" />
                    </div>
                    <div>
                      <h2 className="font-bold text-gray-900 text-lg">Email Support</h2>
                      <a
                        href="mailto:info@vonex.ca"
                        className="text-primary-600 font-semibold text-lg mb-1 block hover:text-primary-700 transition-colors duration-200"
                      >
                        info@vonex.ca
                      </a>
                      <a
                        href="mailto:sales@vonex.ca"
                        className="text-primary-600 font-semibold text-lg block hover:text-primary-700 transition-colors duration-200"
                      >
                        sales@vonex.ca
                      </a>
                      <p className="text-gray-600 mt-1">We reply within one business day</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="p-3 lg:p-4 bg-primary-100 rounded-xl shadow-md">
                      <MapPin className="h-5 w-5 lg:h-6 lg:w-6 text-primary-600" />
                    </div>
                    <div>
                      <h2 className="font-bold text-gray-900 text-lg">Saskatoon Head Office</h2>
                      <p className="text-gray-700 font-medium">Unit 400 – 111 2nd Avenue South<br />Saskatoon, SK S7K 1K6</p>
                      <p className="text-gray-600">Serving Saskatoon, Regina and area</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="p-3 lg:p-4 bg-primary-100 rounded-xl shadow-md">
                      <Clock className="h-5 w-5 lg:h-6 lg:w-6 text-primary-600" />
                    </div>
                    <div>
                      <h2 className="font-bold text-gray-900 text-lg">Business Hours</h2>
                      <div className="text-gray-700">
                        <div>Mon–Fri: 8:00 AM – 5:00 PM</div>
                        <div>Sat–Sun: Closed</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 lg:mt-12 p-6 bg-white rounded-xl border shadow-md">
                  <h3 className="font-bold text-gray-900 mb-4 flex items-center text-lg">
                    <Printer className="h-5 w-5 lg:h-6 lg:w-6 mr-3 text-primary-600" />
                    Free On-Site Assessment
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-6">
                    We'll look at the printers and copiers you have now, what you're spending on them,
                    and tell you honestly whether a different setup would save you money.
                  </p>
                  <a href="#quote-form" onClick={() => setFormData(prev => ({ ...prev, service: 'consultation' }))} className="btn-primary w-full">
                    Request Free Assessment
                    <ArrowRight className="h-5 w-5 ml-2" />
                  </a>
                </div>

                <div className="mt-6 lg:mt-8">
                  <iframe
                    src="https://maps.google.com/maps?q=111%202nd%20Ave%20S%2C%20Saskatoon%2C%20SK%20S7K%201K6&z=16&output=embed"
                    width="100%"
                    height="250"
                    style={{ border: 0, borderRadius: '12px' }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Vonex Business Solutions Location - 111 2nd Avenue South, Unit 400, Saskatoon, SK S7K 1K6"
                    className="shadow-lg"
                  ></iframe>
                </div>
              </div>

              {/* RIGHT — CONTACT FORM */}
              <div id="quote-form" className="bg-white rounded-2xl lg:rounded-3xl p-8 lg:p-12 shadow-2xl scroll-mt-32">
                {isSubmitted ? (
                  <div className="text-center py-8 lg:py-12">
                    <div className="inline-flex items-center justify-center w-16 h-16 lg:w-20 lg:h-20 bg-green-100 rounded-full mb-6">
                      <MessageSquare className="h-8 w-8 lg:h-10 lg:w-10 text-green-600" />
                    </div>
                    <h3 className="text-xl lg:text-2xl font-bold text-gray-900 mb-4">Thanks — we got your message</h3>
                    <p className="text-gray-600 mb-6 lg:mb-8 leading-relaxed">
                      We'll get back to you within one business day. If it's urgent, call (306) 881-0341.
                    </p>
                    <button onClick={resetForm} className="btn-primary">
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <>
                    <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-8">Get Your Free Quote</h2>

                    <form name="quote-request" onSubmit={handleSubmit} className="space-y-4 lg:space-y-6">
                      <p className="hidden"><label>Leave this empty: <input name="bot-field" tabIndex={-1} autoComplete="off" /></label></p>
                      <div className="grid md:grid-cols-2 gap-4 lg:gap-6">
                        <div>
                          <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2 lg:mb-3">
                            Full Name *
                          </label>
                          <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
                            placeholder="Your full name"
                            autoComplete="name"
                          />
                        </div>
                        <div>
                          <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2 lg:mb-3">
                            Email Address *
                          </label>
                          <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
                            placeholder="your@email.com"
                            autoComplete="email"
                          />
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-4 lg:gap-6">
                        <div>
                          <label htmlFor="company" className="block text-sm font-semibold text-gray-700 mb-2 lg:mb-3">
                            Company Name
                          </label>
                          <input
                            type="text"
                            id="company"
                            name="company"
                            value={formData.company}
                            onChange={handleChange}
                            
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
                            placeholder="Your company name"
                            autoComplete="organization"
                          />
                        </div>
                        <div>
                          <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2 lg:mb-3">
                            Phone Number *
                          </label>
                          <input
                            type="tel"
                            id="phone"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
                            placeholder="(306) 555-0123"
                            autoComplete="tel"
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="service" className="block text-sm font-semibold text-gray-700 mb-2 lg:mb-3">
                          Service Needed
                        </label>
                        <select
                          id="service"
                          name="service"
                          value={formData.service}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
                        >
                          <option value="">Select a service...</option>
                          <option value="managed-print">Managed Print Services</option>
                          <option value="equipment-lease">Equipment Leasing (Kyocera / HP)</option>
                          <option value="printer-sales">Printer Sales</option>
                          <option value="priority-repairs">Priority Repairs</option>
                          <option value="used-equipment">Used / Refurbished Copier</option>
                          <option value="rentals">Printer Rentals</option>
                          <option value="it-services">IT Managed Services</option>
                          <option value="supplies">Ink & Toner</option>
                          <option value="maintenance-contract">Maintenance Contract</option>
                          <option value="consultation">Free Assessment</option>
                          <option value="switch-provider">Switch From My Current Provider</option>
                        </select>
                      </div>

                      <div>
                        <label htmlFor="lease_end" className="block text-sm font-semibold text-gray-700 mb-2 lg:mb-3">
                          When does your current lease or service contract end? <span className="font-normal text-gray-500">(optional)</span>
                        </label>
                        <select
                          id="lease_end"
                          name="lease_end"
                          value={formData.lease_end}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
                        >
                          <option value="">Choose one</option>
                          {LEASE_END_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
                        </select>
                      </div>

                      <div>
                        <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2 lg:mb-3">
                          Tell us about your printing needs
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          rows={4}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 resize-none"
                          placeholder="How many printers do you have? What brands? Any current issues or specific requirements?"
                        ></textarea>
                      </div>

                      {hasError && <FormError />}

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full btn-primary text-lg lg:text-xl py-4 lg:py-5 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isSubmitting ? (
                          <div className="flex items-center justify-center space-x-3">
                            <div className="animate-spin rounded-full h-5 w-5 lg:h-6 lg:w-6 border-b-2 border-white"></div>
                            <span>Sending…</span>
                          </div>
                        ) : (
                          <div className="flex items-center justify-center space-x-3">
                            <span>Send Message</span>
                            <Send className="h-5 w-5 lg:h-6 lg:w-6" />
                          </div>
                        )}
                      </button>

                      <p className="text-xs lg:text-sm text-gray-500 text-center">
                        Prefer to talk? Call (306) 881-0341, Mon–Fri 8–5.
                      </p>
                    </form>
                  </>
                )}
              </div>

            </div>
          </div>
        </section>
      </div>
    </>
    </>
  );
}