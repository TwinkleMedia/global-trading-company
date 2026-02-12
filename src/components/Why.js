'use client';

import { useState, useEffect, useRef } from 'react';

export default function Why() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setIsVisible(true),
      { threshold: 0.2 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const features = [
    { title: 'In-House Manufacturing', desc: 'Complete control over quality and production timelines' },
    { title: 'Certified Quality', desc: 'Industry-standard certifications with rigorous testing' },
    { title: 'On-Time Delivery', desc: 'Reliable logistics with fast turnaround' },
    { title: 'Expert Support', desc: '24/7 technical assistance from specialists' },
    { title: 'Industry Experience', desc: '25+ years serving the automotive sector' }
  ];

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-zinc-950 text-zinc-100"
    >
      {/* Background glow */}
      <div className="absolute inset-0">
        <div className="absolute left-[-20%] top-[-20%] h-[500px] w-[500px] rounded-full bg-amber-500/10 blur-[120px]" />
        <div className="absolute right-[-20%] bottom-[-20%] h-[500px] w-[500px] rounded-full bg-yellow-400/10 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 pb-10">
        {/* Header */}
        <div className={`mb-20 text-center transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <h2 className="text-5xl font-bold lg:text-6xl">
            Why Choose <span className="text-amber-500">Us</span>
          </h2>
          <p className="mt-4 text-zinc-400 max-w-xl mx-auto">
            Precision-engineered lubricants backed by decades of expertise
          </p>
        </div>

        <div className="grid gap-16 lg:grid-cols-2 items-center">
          {/* Image */}
          <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
            <div className="relative mx-auto max-w-md">
              <div className="absolute inset-0 rounded-3xl bg-amber-500/20 blur-2xl" />
              <img
                src="/assets/engineOil.webp"
                alt="Premium Engine Oil"
                className="relative rounded-3xl border border-zinc-800 bg-zinc-900 p-6"
              />
            </div>
          </div>

          {/* Features */}
          <div className="space-y-4">
            {features.map((f, i) => (
              <div
                key={i}
                className={`group rounded-xl border border-zinc-800 bg-zinc-900/70 p-6 transition-all duration-300 hover:border-amber-500 hover:bg-zinc-900 ${
                  isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-6'
                }`}
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <h3 className="text-lg font-semibold text-zinc-100 group-hover:text-amber-400">
                  {f.title}
                </h3>
                <p className="mt-1 text-sm text-zinc-400">
                  {f.desc}
                </p>
              </div>
            ))}

            {/* CTA */}
            <button className="mt-8 w-full rounded-xl bg-amber-500 py-4 text-lg font-bold text-black transition hover:bg-amber-400">
              Get Quote →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
