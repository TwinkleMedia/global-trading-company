'use client';

import { useState } from 'react';

export default function Footer() {
    const [currentYear] = useState(new Date().getFullYear());

    const navigationLinks = [
        { name: 'About Us', href: '#about' },
        { name: 'Products', href: '#products' },
        { name: 'Privacy Policy', href: '#privacy' },
        { name: 'Terms & Condition', href: '#terms' },
        { name: 'Contact', href: '#contact' }
    ];

    return (
        <footer className="relative overflow-hidden bg-black">
            {/* Background Video (Static Feel) */}
            <div className="absolute inset-0">
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="h-full w-full object-cover opacity-20"
                    poster="/assets/video-poster.jpg"
                >
                    <source src="/assets/background-video.mp4" type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-black/70" />
            </div>

            {/* Main Footer */}
            <div className="relative z-10">
                {/* Gold Section */}
                <div className="bg-[#F1B206]">
                    <div className="mx-auto max-w-7xl px-6 py-14 lg:px-12">
                        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                            {/* Left */}
                            <div className="lg:col-span-5">
                                <h2 className="mb-4 text-4xl font-bold text-white lg:text-5xl">
                                    Logo
                                </h2>

                                <p className="mb-6 leading-relaxed text-zinc-900">
                                    Axiom Industries Pvt Ltd is a leading manufacturer and supplier
                                    of high-performance engine oils, lubricants, and specialty
                                    chemical solutions. Based in Raigad, Maharashtra, we serve
                                    clients across India including Mumbai, Pune, and Nashik.
                                </p>

                                <p className="text-sm font-semibold text-zinc-800">
                                    © {currentYear} GTC Industries Pvt Ltd. All Rights Reserved.
                                </p>
                            </div>

                            {/* Right */}
                            <div className="lg:col-span-7 flex items-center">
                                <nav className="w-full">
                                    <ul className="flex flex-wrap gap-6 lg:justify-end lg:gap-8">
                                        {navigationLinks.map((link, index) => (
                                            <li key={index}>
                                                <a
                                                    href={link.href}
                                                    className="font-semibold text-zinc-900 hover:text-white transition-colors"
                                                >
                                                    {link.name}
                                                </a>
                                            </li>
                                        ))}
                                    </ul>
                                </nav>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Developer Credit */}
                <div className="border-t border-white/10 bg-[#211F1F]">
                    <div className="mx-auto max-w-7xl px-6 py-6 text-center">
                        <p className="flex flex-wrap items-center justify-center gap-2 text-sm text-zinc-400">
                            <span>Designed and Developed By</span>
                            <a
                                href="https://twinklemediahub.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 font-bold text-amber-400 hover:text-amber-300 transition-colors"
                            >
                                Twinkle Media Hub
                                <svg
                                    className="h-4 w-4"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                                    />
                                </svg>
                            </a>
                        </p>
                    </div>
                </div>
            </div>

            {/* Bottom Accent Line */}
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent" />
        </footer>
    );
}
