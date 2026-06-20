import React, { useEffect } from 'react';
import SEO from './SEO';

const DMCAPolicy = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <section className="py-20 bg-slate-950 min-h-screen">
            <SEO
                title="DMCA Policy"
                url="https://iptvuk.sbs/dmca-policy"
            />
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-slate-900 rounded-3xl p-8 sm:p-12 shadow-2xl border border-white/5 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-64 h-64 bg-primary-orange/5 blur-[80px] rounded-full"></div>
                    
                    <h1 className="text-3xl sm:text-5xl font-black text-white mb-10 text-left uppercase tracking-tighter relative z-10">
                        Copyright & <span className="text-primary-orange">DMCA Policy</span>
                    </h1>

                    <div className="prose prose-lg max-w-none text-slate-300 space-y-8 relative z-10">
                        <p className="text-lg leading-relaxed">
                            We respect intellectual property rights and comply with applicable copyright laws.
                        </p>

                        <div className="bg-slate-950/40 p-6 rounded-2xl border border-white/5 hover:border-white/10 transition-colors">
                            <h2 className="text-2xl font-bold text-white mb-4">Reporting Copyright Issues</h2>
                            <p className="leading-relaxed mb-4">
                                If you believe any content accessible through our website infringes your copyright, you may submit a formal DMCA notice including:
                            </p>
                            <ul className="list-disc pl-6 space-y-2 text-slate-400">
                                <li>Your full contact details</li>
                                <li>Description of the copyrighted work</li>
                                <li>Exact URL of the allegedly infringing content</li>
                                <li>A statement confirming good faith belief of unauthorized use</li>
                                <li>A declaration of accuracy under penalty of perjury</li>
                                <li>Your physical or electronic signature</li>
                            </ul>
                        </div>

                        <div className="bg-slate-950/40 p-6 rounded-2xl border border-white/5 hover:border-white/10 transition-colors">
                            <h2 className="text-2xl font-bold text-white mb-4">Review Process</h2>
                            <p className="leading-relaxed">
                                All valid requests are reviewed carefully. If the claim is legitimate, appropriate action will be taken within a reasonable timeframe.
                            </p>
                        </div>

                        <div className="bg-slate-950/40 p-6 rounded-2xl border border-white/5 hover:border-white/10 transition-colors">
                            <h2 className="text-2xl font-bold text-white mb-4">Counter Notification</h2>
                            <p className="leading-relaxed">
                                If content is removed in error, users may submit a counter-notification including proof and relevant details.
                            </p>
                        </div>

                        <div className="bg-slate-950/40 p-6 rounded-2xl border border-white/5 hover:border-white/10 transition-colors">
                            <h2 className="text-2xl font-bold text-white mb-4">Repeat Violations</h2>
                            <p className="leading-relaxed">
                                Accounts or access may be restricted in cases of repeated violations.
                            </p>
                        </div>

                        <div className="bg-slate-950/40 p-6 rounded-2xl border border-red-500/20 shadow-lg shadow-red-500/5 transition-colors">
                            <h2 className="text-2xl font-bold text-red-500 mb-4 flex items-center gap-3">
                                Fraudulent Claims
                            </h2>
                            <p className="leading-relaxed">
                                Submitting false copyright claims may result in legal consequences under applicable law.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default DMCAPolicy;
