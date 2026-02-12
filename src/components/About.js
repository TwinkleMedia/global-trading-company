'use client';

import { useState, useEffect, useRef } from 'react';

export default function About() {
  const [isVisible, setIsVisible] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const sectionRef = useRef(null);

  // Remove the automatic visibility trigger
  // useEffect(() => {
  //   const timer = setTimeout(() => setIsVisible(true), 100);
  //   return () => clearTimeout(timer);
  // }, []);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        setMousePosition({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        });
      }
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    const section = sectionRef.current;
    if (section) {
      section.addEventListener('mousemove', handleMouseMove);
      section.addEventListener('mouseenter', handleMouseEnter);
      return () => {
        section.removeEventListener('mousemove', handleMouseMove);
        section.removeEventListener('mouseenter', handleMouseEnter);
      };
    }
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="relative min-h-screen w-full overflow-hidden bg-zinc-950"
    >
      {/* Dynamic Background Gradient following mouse */}
      <div 
        className="pointer-events-none absolute inset-0 opacity-30 transition-opacity duration-700"
        style={{
          background: `radial-gradient(800px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(234, 179, 8, 0.15), transparent 40%)`,
        }}
      />

      {/* Animated Yellow Racing Stripes */}
      <div className="absolute inset-0 overflow-hidden">
        <div 
          className="absolute h-full w-full transition-transform duration-1000"
          style={{
            transform: isVisible ? 'translateX(0)' : 'translateX(-100%)',
          }}
        >
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="absolute h-full bg-gradient-to-br from-yellow-400 via-yellow-500 to-amber-600"
              style={{
                width: '120px',
                left: `${i * 25}%`,
                transform: 'skewX(-15deg)',
                opacity: 0.15 - i * 0.02,
                transitionDelay: `${i * 100}ms`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Grid Pattern Overlay */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `
            linear-gradient(rgba(234, 179, 8, 0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(234, 179, 8, 0.3) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
        }}
      />

      <div className="relative z-10 mx-auto grid min-h-screen max-w-7xl grid-cols-1 items-center gap-8 px-6 py-20 lg:grid-cols-2 lg:gap-16 lg:px-12">
        
        {/* Left Side - Motorcycle Image */}
        <div 
          className="relative transition-all duration-1000 delay-200"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateX(0) scale(1)' : 'translateX(-100px) scale(0.9)',
          }}
        >
          {/* Image Container with 3D Effect */}
          <div className="group relative">
            {/* Glowing Background Effect */}
            <div className="absolute -inset-4 " />
            
            {/* Main Image Container */}
            <div className="relative overflow-hidden  transition-all duration-500 ">
                <img
                  src="/assets/bike.png"
                  alt="Motorcycle"
                  className="w-full transition-transform duration-700 group-hover:scale-105"
                />
            </div>

            {/* Corner Accents */}
            <div className="absolute -left-3 -top-3 h-12 w-12 border-l-4 border-t-4 border-yellow-400 transition-all duration-500 group-hover:h-16 group-hover:w-16" />
            <div className="absolute -bottom-3 -right-3 h-12 w-12 border-b-4 border-r-4 border-yellow-400 transition-all duration-500 group-hover:h-16 group-hover:w-16" />

            {/* Speed Lines Effect */}
            <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
              {[...Array(3)].map((_, i) => (
                <div
                  key={i}
                  className="absolute left-0 h-0.5 w-full bg-gradient-to-r from-transparent via-yellow-400 to-transparent"
                  style={{
                    top: `${30 + i * 20}%`,
                    animation: `slide-right ${1 + i * 0.2}s ease-out infinite`,
                    animationDelay: `${i * 0.3}s`,
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Right Side - Content Card */}
        <div 
          className="relative transition-all duration-1000 delay-400"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateX(0)' : 'translateX(100px)',
          }}
        >
          {/* Content Container */}
          <div className="group relative">
            {/* Background Glow */}
            <div className="absolute -inset-6 rounded-3xl bg-gradient-to-br from-yellow-500/10 via-transparent to-amber-500/10 blur-2xl" />
            
            {/* Main Content Card */}
            <div className="relative overflow-hidden rounded-2xl border border-zinc-800/50 bg-gradient-to-br from-zinc-900/95 via-zinc-900/90 to-zinc-950/95 p-8 shadow-2xl backdrop-blur-sm transition-all duration-500 hover:border-yellow-500/30 lg:p-12">
              
              {/* Decorative Top Bar */}
              <div className="mb-6 flex items-center gap-4">
                <div className="h-1 w-16 bg-gradient-to-r from-yellow-400 to-amber-500" />
                <div className="h-1 w-8 bg-yellow-500/50" />
                <div className="h-1 w-4 bg-yellow-500/30" />
              </div>

              {/* Title */}
              <h2 className="mb-6 font-display text-5xl font-bold tracking-tight lg:text-6xl">
                <span className="bg-gradient-to-r from-yellow-400 via-amber-400 to-yellow-500 bg-clip-text text-transparent">
                  About us
                </span>
              </h2>

              {/* Content Text */}
              <div className="space-y-4 text-zinc-300">
                <p className="text-lg leading-relaxed">
                  Lorem ipsum dolor sit amet consectetur. Sed quis feugiat augue proin quam interdum orci consequat cursus. Tristique euismod mauris sit tortor consequat.
                </p>
                
                <p className="text-lg leading-relaxed">
                  Egestas cras rhoncus sit facilisis. Purus justo non amet turpis bibendum et quam maecenas. Eros eu aliquam imperdiet molestie. Consequat turpis eu pellentesque arcu.
                </p>
              </div>

              {/* Call to Action Button */}
              <div className="mt-8">
                <button className="group/btn relative overflow-hidden rounded-lg bg-gradient-to-r from-yellow-400 to-amber-500 px-8 py-4 font-semibold text-zinc-950 shadow-lg shadow-yellow-500/30 transition-all duration-300 hover:shadow-xl hover:shadow-yellow-500/50">
                  <span className="relative z-10 flex items-center gap-2">
                    Learn More
                    <svg 
                      className="h-5 w-5 transition-transform duration-300 group-hover/btn:translate-x-1" 
                      fill="none" 
                      viewBox="0 0 24 24" 
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </span>
                  <div className="absolute inset-0 -z-10 bg-gradient-to-r from-amber-500 to-yellow-400 opacity-0 transition-opacity duration-300 group-hover/btn:opacity-100" />
                </button>
              </div>

              {/* Decorative Bottom Elements */}
              <div className="mt-8 flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-yellow-400 animate-pulse" />
                <div className="h-2 w-2 rounded-full bg-yellow-500/70 animate-pulse" style={{ animationDelay: '0.2s' }} />
                <div className="h-2 w-2 rounded-full bg-yellow-600/40 animate-pulse" style={{ animationDelay: '0.4s' }} />
                <div className="ml-2 h-px flex-1 bg-gradient-to-r from-yellow-500/50 to-transparent" />
              </div>

              {/* Corner Detail */}
              <div className="absolute right-0 top-0 h-32 w-32 opacity-10">
                <div className="absolute right-0 top-0 h-full w-full border-r-4 border-t-4 border-yellow-400" 
                     style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 0)' }} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Animated CSS Keyframes */}
      <style jsx>{`
        @keyframes slide-right {
          0% {
            transform: translateX(-100%);
            opacity: 0;
          }
          50% {
            opacity: 1;
          }
          100% {
            transform: translateX(200%);
            opacity: 0;
          }
        }
      `}</style>
    </section>
  );
}