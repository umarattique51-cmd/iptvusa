import React, { useEffect } from 'react';
import SEO from './SEO';

const TermsOfService = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <section className="py-20 bg-slate-950 min-h-screen">
            <SEO
                title="Terms of Service"
                url="https://iptvuk.sbs/terms-of-service"
            />
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-slate-900 rounded-3xl p-8 sm:p-12 shadow-2xl border border-white/5 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-primary-orange/5 blur-[80px] rounded-full"></div>
                    
                    <h1 className="text-3xl sm:text-5xl font-black text-white mb-10 text-left uppercase tracking-tighter relative z-10">
                        Terms & <span className="text-primary-orange">Conditions</span>
                    </h1>

                    <div className="prose prose-lg max-w-none text-slate-300 space-y-8 relative z-10">
                        <p className="text-lg leading-relaxed">
                            By accessing or using this website, you agree to follow these terms. If you do not agree, you should discontinue use of the service.
                        </p>

                        <div className="bg-slate-950/40 p-6 rounded-2xl border border-white/5 hover:border-white/10 transition-colors">
                            <h2 className="text-2xl font-bold text-white mb-4">Account & Order Processing</h2>
                            <p className="leading-relaxed">
                                Accounts are activated after payment verification and fraud screening. Users must provide a valid and active email address for communication purposes. False or incorrect information may result in account suspension.
                            </p>
                        </div>

                        <div className="bg-slate-950/40 p-6 rounded-2xl border border-white/5 hover:border-white/10 transition-colors">
                            <h2 className="text-2xl font-bold text-white mb-4">Communication Responsibility</h2>
                            <p className="leading-relaxed">
                                Users are responsible for maintaining an active and accessible email address. All official communication will be sent to the registered email.
                            </p>
                        </div>

                        <div className="bg-slate-950/40 p-6 rounded-2xl border border-white/5 hover:border-white/10 transition-colors">
                            <h2 className="text-2xl font-bold text-white mb-4">Transfers & Service Setup</h2>
                            <p className="leading-relaxed">
                                Assistance may be provided for service setup or migration; however, transfer success is not guaranteed due to differences between systems or platforms.
                            </p>
                        </div>

                        <div className="bg-slate-950/40 p-6 rounded-2xl border border-white/5 hover:border-white/10 transition-colors">
                            <h2 className="text-2xl font-bold text-white mb-4">Refund Policy</h2>
                            <p className="leading-relaxed">
                                Refunds may be available within a limited time period depending on the subscription type. Requests must be submitted through official support channels and will be processed after review.
                            </p>
                        </div>

                        <div className="bg-slate-950/40 p-6 rounded-2xl border border-white/5 hover:border-white/10 transition-colors">
                            <h2 className="text-2xl font-bold text-white mb-4">Service Limitations</h2>
                            <p className="leading-relaxed">
                                Service availability may vary based on device compatibility, network conditions, and third-party infrastructure.
                            </p>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
};

export default TermsOfService;
