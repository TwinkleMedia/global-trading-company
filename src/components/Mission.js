'use client';

import { useState } from 'react';

export default function Mission() {
    const [activeTab, setActiveTab] = useState('mission');

    const tabs = [
        {
            id: 'mission',
            label: 'Mission',
            content: 'To deliver high-quality, in-house manufactured lubricants and chemical solutions that enhance industrial productivity while adhering to global quality benchmarks.',
        },
        {
            id: 'vision',
            label: 'Vision',
            content: 'To become the leading provider of innovative industrial solutions, recognized globally for excellence, sustainability, and unwavering commitment to customer success.',
        },
        {
            id: 'value',
            label: 'Value',
            content: 'Integrity, innovation, and customer satisfaction drive everything we do. We believe in sustainable practices, continuous improvement, and building long-term partnerships based on trust and quality.',
        },
    ];

    return (
        <div className="relative min-h-screen w-full overflow-hidden bg-[#211F1F]">
            {/* Animated background pattern */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC40Ij48cGF0aCBkPSJNMzYgMzRjMC0yLjIxIDEuNzktNCA0LTRzNCAxLjc5IDQgNC0xLjc5IDQtNCA0LTQtMS43OS00LTR6bTAtMjBjMC0yLjIxIDEuNzktNCA0LTRzNCAxLjc5IDQgNC0xLjc5IDQtNCA0LTQtMS43OS00LTR6bS0yMCAwYzAtMi4yMSAxLjc5LTQgNC00czQgMS43OSA0IDQtMS43OSA0LTQgNC00LTEuNzktNC00em0wIDIwYzAtMi4yMSAxLjc5LTQgNC00czQgMS43OSA0IDQtMS43OSA0LTQgNC00LTEuNzktNC00eiIvPjwvZz48L2c+PC9zdmc+')] animate-[slide_20s_linear_infinite]"></div>
            </div>

            {/* Industrial imagery overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/60"></div>

            {/* Main content */}
            <div className="relative z-10 flex min-h-screen items-center justify-center px-4 py-2">
                <div className="w-full max-w-6xl">
                    {/* Header section with enhanced typography */}
                    <div className="mb-12 text-center">
                        <div className="mb-4 inline-block">
                            <div className="flex items-center gap-3">
                                <div className="h-1 w-12 bg-gradient-to-r from-transparent via-amber-500 to-amber-500"></div>
                                <span className="text-sm font-semibold uppercase tracking-widest text-amber-500">
                                    Our Commitment
                                </span>
                                <div className="h-1 w-12 bg-gradient-to-l from-transparent via-amber-500 to-amber-500"></div>
                            </div>
                        </div>
                        <h1 className="bg-gradient-to-r from-white via-slate-200 to-slate-300 bg-clip-text text-4xl font-bold text-transparent md:text-5xl lg:text-6xl">
                            Industrial Excellence
                        </h1>
                    </div>

                    {/* Tab navigation */}
                    <div className="mb-8 flex flex-wrap justify-center gap-4">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`group relative overflow-hidden px-8 py-4 text-lg font-semibold uppercase tracking-wider transition-all duration-300 ${activeTab === tab.id
                                        ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-black shadow-2xl shadow-amber-500/50'
                                        : 'bg-white/10 text-white backdrop-blur-sm hover:bg-white/20'
                                    }`}
                            >
                                <span className="relative z-10">{tab.label}</span>
                                {activeTab === tab.id && (
                                    <div className="absolute inset-0 -z-0 animate-pulse bg-gradient-to-r from-amber-400 to-yellow-400 opacity-30"></div>
                                )}
                                {activeTab !== tab.id && (
                                    <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-white/0 via-white/20 to-white/0 transition-transform duration-500 group-hover:translate-x-full"></div>
                                )}
                            </button>
                        ))}
                    </div>

                    {/* Content area with smooth transitions */}
                    <div className="relative min-h-[280px] overflow-hidden rounded-2xl bg-[#211F1F] p-8 shadow-2xl backdrop-blur-xl md:p-12">
                        {/* Decorative corner elements */}
                        <div className="absolute left-0 top-0 h-20 w-20 border-l-4 border-t-4 border-amber-500/50"></div>
                        <div className="absolute bottom-0 right-0 h-20 w-20 border-b-4 border-r-4 border-amber-500/50"></div>

                        {tabs.map((tab) => (
                            <div
                                key={tab.id}
                                className={`transition-all duration-500 ${activeTab === tab.id
                                        ? 'opacity-100'
                                        : 'pointer-events-none absolute opacity-0'
                                    }`}
                            >
                                <div className="mb-4 flex items-center gap-3">
                                    <div className="h-1 w-16 bg-gradient-to-r from-amber-500 to-transparent"></div>
                                    <h2 className="text-2xl font-bold uppercase tracking-wide text-amber-500 md:text-3xl">
                                        {tab.label}
                                    </h2>
                                </div>
                                <p className="leading-relaxed text-slate-200 md:text-lg lg:text-xl">
                                    {tab.content}
                                </p>
                            </div>
                        ))}

                        {/* Animated progress indicator */}
                        <div className="mt-8 flex justify-center gap-2">
                            {tabs.map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`h-2 rounded-full transition-all duration-300 ${activeTab === tab.id
                                            ? 'w-12 bg-gradient-to-r from-amber-500 to-amber-600'
                                            : 'w-2 bg-white/30 hover:bg-white/50'
                                        }`}
                                    aria-label={`Go to ${tab.label}`}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <style jsx>{`
        @keyframes slide {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(60px);
          }
        }
      `}</style>
        </div>
    );
}