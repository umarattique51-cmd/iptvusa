import React, { useEffect } from 'react';
import SEO from './SEO';

const RefundPolicy = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <section className="py-20 bg-slate-950 min-h-screen">
            <SEO
                title="Refund Policy"
                url="https://iptvuk.sbs/refund-policy"
            />
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-slate-900 rounded-3xl p-8 sm:p-12 shadow-2xl border border-white/5 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-primary-orange/5 blur-[80px] rounded-full"></div>
                    
                    <h1 className="text-3xl sm:text-5xl font-black text-white mb-10 text-left uppercase tracking-tighter relative z-10">
                        Refund <span className="text-primary-orange">Policy</span>
                    </h1>

                    <div className="prose prose-lg max-w-none text-slate-300 space-y-8 relative z-10">
                        <p className="text-lg leading-relaxed">
                            We aim to provide a fair and transparent refund process for eligible users.
                        </p>

                        <div className="bg-slate-950/40 p-6 rounded-2xl border border-white/5 hover:border-white/10 transition-colors">
                            <h2 className="text-2xl font-bold text-white mb-4">Eligibility</h2>
                            <p className="leading-relaxed">
                                Refund requests must be made within 7 days of purchase. Requests outside this period may not be accepted.
                            </p>
                        </div>

                        <div className="bg-slate-950/40 p-6 rounded-2xl border border-white/5 hover:border-white/10 transition-colors">
                            <h2 className="text-2xl font-bold text-white mb-4">How to Request a Refund</h2>
                            <p className="leading-relaxed">
                                Customers can request a refund by contacting support through the official communication channel.
                            </p>
                        </div>

                        <div className="bg-slate-950/40 p-6 rounded-2xl border border-white/5 hover:border-white/10 transition-colors">
                            <h2 className="text-2xl font-bold text-white mb-4">Processing Time</h2>
                            <p className="leading-relaxed">
                                Once a request is received, it is reviewed promptly. Approved refunds are usually processed within a short time frame, depending on the payment method.
                            </p>
                        </div>

                        <div className="bg-slate-950/40 p-6 rounded-2xl border border-primary-orange/20 shadow-lg shadow-primary-orange/5 transition-colors">
                            <h2 className="text-2xl font-bold text-primary-orange mb-4 flex items-center gap-3">
                                Important Note
                            </h2>
                            <p className="leading-relaxed">
                                Refund approval depends on service usage, compliance with terms, and eligibility conditions.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default RefundPolicy;
