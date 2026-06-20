import React from 'react';
import { 
    FaBolt, FaShieldAlt, FaRocket, FaTv, FaMobileAlt, FaHeadset
} from 'react-icons/fa';

const FeaturesSection = () => {
    return (
        <section id="features" className="py-16 sm:py-24 bg-transparent text-slate-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16 relative">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-fuchsia-500/10 blur-[100px] rounded-full pointer-events-none"></div>
                    <h2 className="text-4xl sm:text-5xl font-black text-white mb-6 tracking-tight relative z-10">
                        Why Choose Our <span className="text-transparent bg-clip-text gradient-mulberry-pink">IPTV USA</span> Service?
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
                    <div className="bg-slate-900/50 backdrop-blur-md border border-white/5 p-8 rounded-3xl hover:border-white/10 transition-colors shadow-2xl">
                        <div className="w-14 h-14 bg-emerald-500/10 text-emerald-400 rounded-2xl flex items-center justify-center text-2xl mb-6 shadow-[0_0_20px_rgba(16,185,129,0.15)]">
                            <FaBolt />
                        </div>
                        <h4 className="text-xl font-bold text-white mb-3">Instant Setup</h4>
                        <p className="text-slate-400 leading-relaxed text-sm">
                            Start streaming in just a few minutes with a quick and hassle-free installation process. No technical expertise required.
                        </p>
                    </div>

                    <div className="bg-slate-900/50 backdrop-blur-md border border-white/5 p-8 rounded-3xl hover:border-white/10 transition-colors shadow-2xl">
                        <div className="w-14 h-14 bg-pink-500/10 text-pink-400 rounded-2xl flex items-center justify-center text-2xl mb-6 shadow-[0_0_20px_rgba(236,72,153,0.15)]">
                            <FaShieldAlt />
                        </div>
                        <h4 className="text-xl font-bold text-white mb-3">Secure & Private Streaming</h4>
                        <p className="text-slate-400 leading-relaxed text-sm">
                            Enjoy a safe viewing experience with advanced privacy protection, helping you stream confidently on your favorite devices.
                        </p>
                    </div>

                    <div className="bg-slate-900/50 backdrop-blur-md border border-white/5 p-8 rounded-3xl hover:border-white/10 transition-colors shadow-2xl">
                        <div className="w-14 h-14 bg-sky-500/10 text-sky-400 rounded-2xl flex items-center justify-center text-2xl mb-6 shadow-[0_0_20px_rgba(14,165,233,0.15)]">
                            <FaRocket />
                        </div>
                        <h4 className="text-xl font-bold text-white mb-3">High-Speed & Stable Servers</h4>
                        <p className="text-slate-400 leading-relaxed text-sm">
                            Powered by premium servers with 99.9% uptime, delivering smooth, buffer-free streaming in HD, Full HD, and 4K quality.
                        </p>
                    </div>

                    <div className="bg-slate-900/50 backdrop-blur-md border border-white/5 p-8 rounded-3xl hover:border-white/10 transition-colors shadow-2xl">
                        <div className="w-14 h-14 bg-purple-500/10 text-purple-400 rounded-2xl flex items-center justify-center text-2xl mb-6 shadow-[0_0_20px_rgba(168,85,247,0.15)]">
                            <FaTv />
                        </div>
                        <h4 className="text-xl font-bold text-white mb-3">35,000+ Live Channels & 140,000+ VOD</h4>
                        <p className="text-slate-400 leading-relaxed text-sm">
                            Watch premium sports, live TV, movies, TV series, PPV events, and international entertainment from the USA, Canada, UK, Europe, and beyond.
                        </p>
                    </div>

                    <div className="bg-slate-900/50 backdrop-blur-md border border-white/5 p-8 rounded-3xl hover:border-white/10 transition-colors shadow-2xl">
                        <div className="w-14 h-14 bg-orange-500/10 text-orange-400 rounded-2xl flex items-center justify-center text-2xl mb-6 shadow-[0_0_20px_rgba(249,115,22,0.15)]">
                            <FaMobileAlt />
                        </div>
                        <h4 className="text-xl font-bold text-white mb-3">Compatible with All Devices</h4>
                        <p className="text-slate-400 leading-relaxed text-sm">
                            Works seamlessly on Smart TVs, Firestick, Android TV, MAG Box, smartphones, tablets, Windows, Mac, and more.
                        </p>
                    </div>

                    <div className="bg-slate-900/50 backdrop-blur-md border border-white/5 p-8 rounded-3xl hover:border-white/10 transition-colors shadow-2xl">
                        <div className="w-14 h-14 bg-rose-500/10 text-rose-400 rounded-2xl flex items-center justify-center text-2xl mb-6 shadow-[0_0_20px_rgba(244,63,94,0.15)]">
                            <FaHeadset />
                        </div>
                        <h4 className="text-xl font-bold text-white mb-3">24/7 Customer Support</h4>
                        <p className="text-slate-400 leading-relaxed text-sm">
                            Our dedicated support team is available around the clock to assist with setup, troubleshooting, and subscription-related questions.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FeaturesSection;
