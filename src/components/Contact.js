'use client';

import { useState, useRef, useEffect } from 'react';

export default function ContactAndFAQ() {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [expandedFAQ, setExpandedFAQ] = useState(null);
  const [focusedField, setFocusedField] = useState(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    const section = sectionRef.current;
    if (section) {
      section.addEventListener('mouseenter', handleMouseEnter);
      return () => section.removeEventListener('mouseenter', handleMouseEnter);
    }
  }, []);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Add your form submission logic here
  };

  const toggleFAQ = (index) => {
    setExpandedFAQ(expandedFAQ === index ? null : index);
  };

  const faqs = [
    {
      question: 'What types of industrial lubricants do you manufacture?',
      answer: 'We manufacture a comprehensive range of industrial lubricants including hydraulic oils, gear oils, compressor oils, cutting fluids, and specialized formulations for heavy machinery. All products meet international quality standards.'
    },
    {
      question: 'Do you offer custom lubricant formulations?',
      answer: 'Yes, our in-house R&D team can develop custom lubricant formulations tailored to your specific industrial requirements. We work closely with clients to ensure optimal performance for their unique applications.'
    },
    {
      question: 'What is your typical delivery timeframe?',
      answer: 'Standard orders are typically delivered within 5-7 business days. For bulk orders or custom formulations, delivery time may vary between 10-14 business days. Express delivery options are available upon request.'
    },
    {
      question: 'Are your products environmentally certified?',
      answer: 'Yes, all our products comply with international environmental standards including ISO 14001. We also offer bio-degradable and eco-friendly lubricant options that minimize environmental impact while maintaining superior performance.'
    }
  ];

  return (
    <section 
      ref={sectionRef}
      className="relative min-h-screen w-full overflow-hidden bg-zinc-900"
    >
      {/* Animated Gear Decorations */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-10">
        {/* Large Background Gear - Top Right */}
        <div 
          className="absolute -right-32 -top-32 h-96 w-96 transition-transform duration-[3000ms]"
          style={{
            transform: isVisible ? 'rotate(0deg)' : 'rotate(-180deg)'
          }}
        >
          <svg viewBox="0 0 100 100" className="h-full w-full text-zinc-700">
            <path d="M50,10 L54,18 L62,18 L64,26 L72,28 L76,36 L84,40 L84,48 L88,50 L84,52 L84,60 L76,64 L72,72 L64,74 L62,82 L54,82 L50,90 L46,82 L38,82 L36,74 L28,72 L24,64 L16,60 L16,52 L12,50 L16,48 L16,40 L24,36 L28,28 L36,26 L38,18 L46,18 Z M50,30 A20,20 0 1,1 50,70 A20,20 0 1,1 50,30" fill="currentColor"/>
          </svg>
        </div>

        {/* Medium Gear - Bottom Left */}
        <div 
          className="absolute -bottom-24 -left-24 h-64 w-64 transition-transform duration-[4000ms]"
          style={{
            transform: isVisible ? 'rotate(360deg)' : 'rotate(0deg)'
          }}
        >
          <svg viewBox="0 0 100 100" className="h-full w-full text-zinc-700">
            <path d="M50,10 L54,18 L62,18 L64,26 L72,28 L76,36 L84,40 L84,48 L88,50 L84,52 L84,60 L76,64 L72,72 L64,74 L62,82 L54,82 L50,90 L46,82 L38,82 L36,74 L28,72 L24,64 L16,60 L16,52 L12,50 L16,48 L16,40 L24,36 L28,28 L36,26 L38,18 L46,18 Z M50,30 A20,20 0 1,1 50,70 A20,20 0 1,1 50,30" fill="currentColor"/>
          </svg>
        </div>

        {/* Small Gear - Middle Right */}
        <div 
          className="absolute right-20 top-1/2 h-40 w-40 -translate-y-1/2 transition-transform duration-[2500ms]"
          style={{
            transform: isVisible ? 'translateY(-50%) rotate(-270deg)' : 'translateY(-50%) rotate(0deg)'
          }}
        >
          <svg viewBox="0 0 100 100" className="h-full w-full text-zinc-700">
            <path d="M50,10 L54,18 L62,18 L64,26 L72,28 L76,36 L84,40 L84,48 L88,50 L84,52 L84,60 L76,64 L72,72 L64,74 L62,82 L54,82 L50,90 L46,82 L38,82 L36,74 L28,72 L24,64 L16,60 L16,52 L12,50 L16,48 L16,40 L24,36 L28,28 L36,26 L38,18 L46,18 Z M50,30 A20,20 0 1,1 50,70 A20,20 0 1,1 50,30" fill="currentColor"/>
          </svg>
        </div>
      </div>

      {/* Subtle Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `linear-gradient(rgba(251, 191, 36, 0.5) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(251, 191, 36, 0.5) 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-20 lg:px-12">
        
        {/* Contact Section */}
        <div 
          className="mb-20 transition-all duration-1000"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(-30px)'
          }}
        >
          {/* Section Title */}
          <div className="mb-12 text-center">
            <h2 className="mb-3 font-display text-5xl font-bold text-white lg:text-6xl">
              Contact{' '}
              <span className="relative inline-block">
                <span className="relative z-10 text-amber-400">Us</span>
                <div className="absolute -bottom-1 left-0 right-0 h-3 bg-amber-400/30 blur-sm" />
              </span>
            </h2>
            <div className="mx-auto mt-2 h-1 w-32 bg-gradient-to-r from-transparent via-amber-400 to-transparent" />
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
            
            {/* Left Side - Contact Information */}
            <div 
              className="transition-all duration-1000 delay-200"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateX(0)' : 'translateX(-50px)'
              }}
            >
              <div className="rounded-2xl border border-zinc-800 bg-zinc-800/50 p-8 backdrop-blur-sm">
                <h3 className="mb-4 text-3xl font-bold text-white">
                  Get in Touch
                </h3>
                <p className="mb-8 leading-relaxed text-zinc-400">
                  Ready to optimize your industrial operations? Contact our sales team today for a quotation or technical consultation.
                </p>

                {/* Contact Details */}
                <div className="space-y-6">
                  {/* Address */}
                  <div className="group flex items-start gap-4">
                    <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-amber-500/10 text-amber-400 transition-all duration-300 group-hover:bg-amber-500 group-hover:text-white">
                      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <h4 className="mb-1 font-semibold text-white">Correspondence & Registered Address</h4>
                      <p className="text-sm text-zinc-400">
                        Lorem ipsum dolor sit amet consectetur. Sed quis feugiat augue proin quam interdum orci consequat cursus.
                      </p>
                    </div>
                  </div>

                  {/* Phone & Email */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {/* Phone */}
                    <div className="group flex items-center gap-3 rounded-lg border border-zinc-700 bg-zinc-900/50 p-4 transition-all duration-300 hover:border-amber-500">
                      <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-amber-500/10 text-amber-400 transition-all duration-300 group-hover:bg-amber-500 group-hover:text-white">
                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-xs text-zinc-500">Phone</p>
                        <p className="font-semibold text-white">1234546485</p>
                      </div>
                    </div>

                    {/* Email */}
                    <div className="group flex items-center gap-3 rounded-lg border border-zinc-700 bg-zinc-900/50 p-4 transition-all duration-300 hover:border-amber-500">
                      <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-amber-500/10 text-amber-400 transition-all duration-300 group-hover:bg-amber-500 group-hover:text-white">
                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-xs text-zinc-500">Mail</p>
                        <p className="font-semibold text-white">Mail@mail.com</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side - Contact Form */}
            <div 
              className="transition-all duration-1000 delay-400"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateX(0)' : 'translateX(50px)'
              }}
            >
              <form onSubmit={handleSubmit} className="rounded-2xl border border-zinc-800 bg-white p-8 shadow-2xl">
                <div className="space-y-5">
                  {/* Name Input */}
                  <div className="relative">
                    <label className="mb-2 block text-sm font-semibold text-zinc-700">
                      Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      onFocus={() => setFocusedField('name')}
                      onBlur={() => setFocusedField(null)}
                      className="w-full rounded-lg border-2 border-zinc-200 bg-zinc-50 px-4 py-3 text-zinc-900 outline-none transition-all duration-300 focus:border-amber-400 focus:bg-white focus:shadow-lg focus:shadow-amber-500/10"
                      placeholder="Enter your name"
                    />
                    {focusedField === 'name' && (
                      <div className="absolute -bottom-1 left-0 h-0.5 w-full bg-gradient-to-r from-amber-400 to-yellow-500" />
                    )}
                  </div>

                  {/* Email Input */}
                  <div className="relative">
                    <label className="mb-2 block text-sm font-semibold text-zinc-700">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      onFocus={() => setFocusedField('email')}
                      onBlur={() => setFocusedField(null)}
                      className="w-full rounded-lg border-2 border-zinc-200 bg-zinc-50 px-4 py-3 text-zinc-900 outline-none transition-all duration-300 focus:border-amber-400 focus:bg-white focus:shadow-lg focus:shadow-amber-500/10"
                      placeholder="Enter your email"
                    />
                    {focusedField === 'email' && (
                      <div className="absolute -bottom-1 left-0 h-0.5 w-full bg-gradient-to-r from-amber-400 to-yellow-500" />
                    )}
                  </div>

                  {/* Phone Input */}
                  <div className="relative">
                    <label className="mb-2 block text-sm font-semibold text-zinc-700">
                      Phone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      onFocus={() => setFocusedField('phone')}
                      onBlur={() => setFocusedField(null)}
                      className="w-full rounded-lg border-2 border-zinc-200 bg-zinc-50 px-4 py-3 text-zinc-900 outline-none transition-all duration-300 focus:border-amber-400 focus:bg-white focus:shadow-lg focus:shadow-amber-500/10"
                      placeholder="Enter your phone number"
                    />
                    {focusedField === 'phone' && (
                      <div className="absolute -bottom-1 left-0 h-0.5 w-full bg-gradient-to-r from-amber-400 to-yellow-500" />
                    )}
                  </div>

                  {/* Message Textarea */}
                  <div className="relative">
                    <label className="mb-2 block text-sm font-semibold text-zinc-700">
                      Message
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      onFocus={() => setFocusedField('message')}
                      onBlur={() => setFocusedField(null)}
                      rows="4"
                      className="w-full resize-none rounded-lg border-2 border-zinc-200 bg-zinc-50 px-4 py-3 text-zinc-900 outline-none transition-all duration-300 focus:border-amber-400 focus:bg-white focus:shadow-lg focus:shadow-amber-500/10"
                      placeholder="Tell us about your requirements..."
                    />
                    {focusedField === 'message' && (
                      <div className="absolute -bottom-1 left-0 h-0.5 w-full bg-gradient-to-r from-amber-400 to-yellow-500" />
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="group relative w-full overflow-hidden rounded-lg bg-gradient-to-r from-amber-500 to-yellow-500 px-6 py-4 font-bold text-zinc-900 shadow-lg shadow-amber-500/30 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl hover:shadow-amber-500/50"
                  >
                    <span className="relative z-10 flex items-center justify-center gap-2">
                      Send Enquiry
                      <svg className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </span>
                    <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div 
          className="transition-all duration-1000 delay-600"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(50px)'
          }}
        >
          {/* FAQ Title */}
          <div className="mb-12 text-center">
            <h2 className="mb-3 font-display text-5xl font-bold text-white lg:text-6xl">
              <span className="relative inline-block">
                <span className="relative z-10 text-amber-400">FAQ</span>
                <div className="absolute -bottom-1 left-0 right-0 h-3 bg-amber-400/30 blur-sm" />
              </span>
            </h2>
            <div className="mx-auto mt-2 h-1 w-32 bg-gradient-to-r from-transparent via-amber-400 to-transparent" />
          </div>

          {/* FAQ Accordion */}
          <div className="mx-auto max-w-4xl">
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="group overflow-hidden rounded-xl border border-zinc-800 bg-zinc-800/30 backdrop-blur-sm transition-all duration-300 hover:border-amber-500/50"
                  style={{
                    transitionDelay: `${index * 100}ms`
                  }}
                >
                  {/* Question */}
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="flex w-full items-center justify-between gap-4 p-6 text-left transition-colors duration-300"
                  >
                    <div className="flex items-center gap-4">
                      {/* Yellow Indicator */}
                      <div className={`h-10 w-1 rounded-full bg-gradient-to-b from-amber-400 to-yellow-500 transition-all duration-300 ${expandedFAQ === index ? 'h-full' : 'h-10'}`} />
                      
                      {/* Question Icon */}
                      <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-amber-500/10 text-amber-400 transition-all duration-300 group-hover:bg-amber-500 group-hover:text-white">
                        <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                          <circle cx="10" cy="10" r="3" />
                        </svg>
                      </div>
                      
                      <h3 className="flex-1 text-lg font-semibold text-white transition-colors duration-300 group-hover:text-amber-400">
                        {faq.question}
                      </h3>
                    </div>

                    {/* Expand/Collapse Icon */}
                    <div className={`flex-shrink-0 transition-transform duration-300 ${expandedFAQ === index ? 'rotate-180' : ''}`}>
                      <svg className="h-6 w-6 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </button>

                  {/* Answer */}
                  <div 
                    className={`overflow-hidden transition-all duration-500 ${
                      expandedFAQ === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <div className="border-t border-zinc-700/50 bg-zinc-900/50 px-6 py-5">
                      <p className="pl-14 leading-relaxed text-zinc-300">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Border Accent */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent" />
    </section>
  );
}