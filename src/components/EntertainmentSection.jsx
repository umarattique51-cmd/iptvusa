import React from 'react';
import { 
    FaFilm, FaFootballBall, FaLock, FaStar
} from 'react-icons/fa';

const EntertainmentSection = () => {
    return (
        <section className="py-20 bg-transparent overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-violet-500/10 blur-[80px] rounded-full pointer-events-none"></div>
            
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-4xl sm:text-5xl font-black text-white mb-6">
                        The Ultimate <span className="text-transparent bg-clip-text gradient-yellow-pink">IPTV Streaming</span> Experience
                    </h2>
                </div>

                <div className="grid lg:grid-cols-2 gap-12">
                    <div className="bg-slate-900/50 backdrop-blur-md p-8 sm:p-10 rounded-3xl border border-white/5 hover:border-white/10 transition-colors shadow-2xl">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-14 h-14 rounded-2xl bg-rose-500/10 flex items-center justify-center text-2xl text-rose-500">
                                <FaFilm />
                            </div>
                            <h3 className="text-2xl font-bold text-white">Massive Entertainment Library</h3>
                        </div>
                        <p className="text-slate-400 leading-relaxed">
                            Access an extensive collection of live channels, blockbuster movies, trending TV shows, and regularly updated on-demand content—all in one place.
                        </p>
                    </div>

                    <div className="bg-slate-900/50 backdrop-blur-md p-8 sm:p-10 rounded-3xl border border-white/5 hover:border-white/10 transition-colors shadow-2xl">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-14 h-14 rounded-2xl bg-green-500/10 flex items-center justify-center text-2xl text-green-500">
                                <FaFootballBall />
                            </div>
                            <h3 className="text-2xl font-bold text-white">Premium Sports & PPV Events</h3>
                        </div>
                        <p className="text-slate-400 leading-relaxed">
                            Never miss live football, UFC, boxing, NBA, NFL, Formula 1, and other major sporting events with high-quality streaming.
                        </p>
                    </div>

                    <div className="bg-slate-900/50 backdrop-blur-md p-8 sm:p-10 rounded-3xl border border-white/5 hover:border-white/10 transition-colors shadow-2xl">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-14 h-14 rounded-2xl bg-blue-500/10 flex items-center justify-center text-2xl text-blue-500">
                                <FaLock />
                            </div>
                            <h3 className="text-2xl font-bold text-white">Safe & Instant Activation</h3>
                        </div>
                        <p className="text-slate-400 leading-relaxed">
                            Choose your preferred subscription plan, complete a secure checkout, and receive instant activation so you can start watching immediately.
                        </p>
                    </div>

                    <div className="bg-slate-900/50 backdrop-blur-md p-8 sm:p-10 rounded-3xl border border-white/5 hover:border-white/10 transition-colors shadow-2xl">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-14 h-14 rounded-2xl bg-yellow-500/10 flex items-center justify-center text-2xl text-yellow-500">
                                <FaStar />
                            </div>
                            <h3 className="text-2xl font-bold text-white">Affordable Premium IPTV</h3>
                        </div>
                        <p className="text-slate-400 leading-relaxed">
                            Get premium entertainment without expensive cable bills. Flexible subscription plans make it easy to enjoy the content you love at the best value.
                        </p>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default EntertainmentSection;
