'use client';

import { useState, useEffect } from 'react';

export default function Product() {
    const [isVisible, setIsVisible] = useState(false);
    const [hoveredCard, setHoveredCard] = useState(null);

    useEffect(() => {
        const timer = setTimeout(() => setIsVisible(true), 100);
        return () => clearTimeout(timer);
    }, []);

    const products = [
        {
            id: 1,
            title: 'Industrial Oils',
            description: 'High-performance hydraulic, gear, and turbine oils designed to reduce wear and tear in heavy machinery under extreme pressure.',
            image: '/assets/img1.png',
            category: 'Hydraulic Solutions'
        },
        {
            id: 2,
            title: 'Industrial Oils',
            description: 'High-performance hydraulic, gear, and turbine oils designed to reduce wear and tear in heavy machinery under extreme pressure.',
            image: '/assets/img2.png',
            category: 'Gear Systems'
        },
        {
            id: 3,
            title: 'Industrial Oils',
            description: 'High-performance hydraulic, gear, and turbine oils designed to reduce wear and tear in heavy machinery under extreme pressure.',
            image: '/assets/img3.png',
            category: 'Chemical Solutions'
        },
        {
            id: 4,
            title: 'Industrial Oils',
            description: 'High-performance hydraulic, gear, and turbine oils designed to reduce wear and tear in heavy machinery under extreme pressure.',
            image: '/assets/img1.png',
            category: 'Lubricants'
        },
        {
            id: 5,
            title: 'Industrial Oils',
            description: 'High-performance hydraulic, gear, and turbine oils designed to reduce wear and tear in heavy machinery under extreme pressure.',
            image: '/assets/img2.png',
            category: 'Turbine Oils'
        },
        {
            id: 6,
            title: 'Industrial Oils',
            description: 'High-performance hydraulic, gear, and turbine oils designed to reduce wear and tear in heavy machinery under extreme pressure.',
            image: '/assets/img3.png',
            category: 'Specialty Oils'
        }
    ];

    return (
        <section className="relative min-h-screen w-full overflow-hidden bg-zinc-950 py-20">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5">
                <div
                    className="h-full w-full"
                    style={{
                        backgroundImage: `
              repeating-linear-gradient(
                0deg,
                transparent,
                transparent 2px,
                rgba(234, 179, 8, 0.1) 2px,
                rgba(234, 179, 8, 0.1) 4px
              ),
              repeating-linear-gradient(
                90deg,
                transparent,
                transparent 2px,
                rgba(234, 179, 8, 0.1) 2px,
                rgba(234, 179, 8, 0.1) 4px
              )
            `,
                        backgroundSize: '80px 80px',
                    }}
                />
            </div>

            {/* Diagonal Accent Stripe */}
            <div className="absolute right-0 top-0 h-full w-1/3 opacity-10">
                <div className="h-full w-full bg-gradient-to-br from-yellow-500/20 via-transparent to-transparent"
                    style={{ transform: 'skewX(-15deg) translateX(50%)' }} />
            </div>

            <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-12">

                {/* Section Header */}
                <div
                    className="mb-16 text-center transition-all duration-1000"
                    style={{
                        opacity: isVisible ? 1 : 0,
                        transform: isVisible ? 'translateY(0)' : 'translateY(-30px)',
                    }}
                >

                    <h2 className="text-5xl font-bold tracking-tight text-white md:text-6xl lg:text-7xl">
                        Our{' '}
                        <span className="bg-gradient-to-r from-yellow-400 via-amber-400 to-yellow-500 bg-clip-text text-transparent">
                            Products
                        </span>
                    </h2>

                    <p className="mt-4 text-lg text-zinc-400">
                        Premium industrial solutions engineered for excellence
                    </p>
                </div>

                {/* Products Grid */}
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {products.map((product, index) => (
                        <div
                            key={product.id}
                            className="group relative transition-all duration-700"
                            style={{
                                opacity: isVisible ? 1 : 0,
                                transform: isVisible ? 'translateY(0) scale(1)' : 'translateY(50px) scale(0.9)',
                                transitionDelay: `${index * 100 + 200}ms`,
                            }}
                            onMouseEnter={() => setHoveredCard(product.id)}
                            onMouseLeave={() => setHoveredCard(null)}
                        >
                            {/* Card Glow Effect */}
                            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-yellow-500/20 to-amber-600/20 opacity-0 blur-xl transition-all duration-500 group-hover:opacity-100" />

                            {/* Main Card */}
                            <div className="relative overflow-hidden rounded-2xl border border-zinc-800/50 bg-gradient-to-br from-zinc-900 to-zinc-950 shadow-xl transition-all duration-500 group-hover:border-yellow-500/40 group-hover:shadow-2xl group-hover:shadow-yellow-500/20">

                                {/* Image Container */}
                                <div className="relative aspect-[4/3] overflow-hidden bg-zinc-900">
                                    {/* Category Badge */}
                                    <div className="absolute left-4 top-4 z-10">
                                        <div className="rounded-lg border border-yellow-500/30 bg-black/60 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-yellow-400 backdrop-blur-sm">
                                            {product.category}
                                        </div>
                                    </div>

                                    {/* Gradient Overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-60" />

                                    {/* Product Image Placeholder */}
                                    <div className="h-full w-full bg-gradient-to-br from-zinc-800 to-zinc-900 transition-transform duration-700 group-hover:scale-110">
                                        {/* You can replace this with actual images */}
                                        <div className="flex h-full items-center justify-center">
                                            <div className="text-center">
                                                <div className="mb-4 flex justify-center">
                                                    <img src={product.image} />
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Corner Accent */}
                                    <div className="absolute right-0 top-0 h-0 w-0 border-l-[60px] border-t-[60px] border-l-transparent border-t-yellow-500/20 transition-all duration-500 group-hover:border-t-yellow-500/40" />
                                </div>

                                {/* Content Container */}
                                <div className="relative p-6">
                                    {/* Decorative Line */}
                                    <div className="absolute left-0 top-0 h-1 w-0 bg-gradient-to-r from-yellow-400 to-amber-500 transition-all duration-500 group-hover:w-full" />

                                    {/* Title */}
                                    <h3 className="mb-3 text-2xl font-bold text-white transition-colors duration-300 group-hover:text-yellow-400">
                                        {product.title}
                                    </h3>

                                    {/* Description */}
                                    <p className="mb-6 line-clamp-3 text-sm leading-relaxed text-zinc-400">
                                        {product.description}
                                    </p>

                                    {/* View List Button */}
                                    <button className="group/btn relative w-full overflow-hidden rounded-lg bg-gradient-to-r from-yellow-400 to-amber-500 px-6 py-3 font-semibold text-zinc-950 shadow-lg shadow-yellow-500/20 transition-all duration-300 hover:shadow-xl hover:shadow-yellow-500/40">
                                        <span className="relative z-10 flex items-center justify-center gap-2">
                                            View List
                                            <svg
                                                className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                            >
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                            </svg>
                                        </span>

                                        {/* Animated shine effect */}
                                        <div
                                            className="absolute inset-0 -z-10 translate-x-[-100%] bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover/btn:translate-x-[100%]"
                                            style={{
                                                transform: hoveredCard === product.id ? 'translateX(100%)' : 'translateX(-100%)',
                                            }}
                                        />
                                    </button>

                                    {/* Bottom Decorative Dots */}
                                    <div className="mt-4 flex justify-center gap-1">
                                        <div className="h-1 w-1 rounded-full bg-yellow-400/60" />
                                        <div className="h-1 w-1 rounded-full bg-yellow-500/40" />
                                        <div className="h-1 w-1 rounded-full bg-yellow-600/20" />
                                    </div>
                                </div>

                                {/* Side Accent Line */}
                                <div className="absolute bottom-0 right-0 h-0 w-1 bg-gradient-to-t from-yellow-500 to-transparent transition-all duration-500 group-hover:h-full" />
                            </div>
                        </div>
                    ))}
                </div>

                {/* Bottom CTA Section */}
                <div
                    className="mt-16 text-center transition-all duration-1000 delay-700"
                    style={{
                        opacity: isVisible ? 1 : 0,
                        transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
                    }}
                >
                    <div className="mb-6 flex items-center justify-center gap-4">
                        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-yellow-500/30 to-yellow-500/30" />
                        <div className="flex gap-2">
                            <div className="h-2 w-2 animate-pulse rounded-full bg-yellow-400" />
                            <div className="h-2 w-2 animate-pulse rounded-full bg-yellow-500/70" style={{ animationDelay: '0.3s' }} />
                            <div className="h-2 w-2 animate-pulse rounded-full bg-yellow-600/40" style={{ animationDelay: '0.6s' }} />
                        </div>
                        <div className="h-px flex-1 bg-gradient-to-l from-transparent via-yellow-500/30 to-yellow-500/30" />
                    </div>

                    
                </div>
            </div>
        </section>
    );
}