import React, { useEffect } from 'react';
import SEO from './SEO';

const PrivacyPolicy = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <section className="py-20 bg-slate-950 min-h-screen">
            <SEO
                title="Privacy Policy"
                url="https://iptvuk.sbs/privacy-policy"
            />
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-slate-900 rounded-3xl p-8 sm:p-12 shadow-2xl border border-white/5 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-primary-orange/5 blur-[80px] rounded-full"></div>
                    
                    <h1 className="text-3xl sm:text-5xl font-black text-white mb-10 text-left uppercase tracking-tighter relative z-10">
                        Privacy <span className="text-primary-orange">Policy</span>
                    </h1>

                    <div className="prose prose-lg max-w-none text-slate-300 space-y-8 relative z-10">
                        <p className="text-lg leading-relaxed">
                            We are committed to protecting your privacy and ensuring a safe browsing experience for all users. This policy explains how information is collected, used, and protected when you visit our website.
                        </p>

                        <div className="bg-slate-950/40 p-6 rounded-2xl border border-white/5 hover:border-white/10 transition-colors">
                            <h2 className="text-2xl font-bold text-white mb-4">Information We Collect</h2>
                            <p className="leading-relaxed">
                                We may collect non-personal data such as IP address, browser type, device information, ISP, time of visit, and pages viewed. This data is used for analytics, improving performance, and understanding user behavior.
                            </p>
                        </div>

                        <div className="bg-slate-950/40 p-6 rounded-2xl border border-white/5 hover:border-white/10 transition-colors">
                            <h2 className="text-2xl font-bold text-white mb-4">Cookies & Tracking Technologies</h2>
                            <p className="leading-relaxed">
                                Cookies are used to enhance your experience by remembering preferences such as language and region. We may also use tracking tools to analyze traffic and improve site functionality. Users can disable cookies in their browser settings, but some features may not work properly.
                            </p>
                        </div>

                        <div className="bg-slate-950/40 p-6 rounded-2xl border border-white/5 hover:border-white/10 transition-colors">
                            <h2 className="text-2xl font-bold text-white mb-4">Third-Party Services</h2>
                            <p className="leading-relaxed">
                                We may use third-party tools like analytics and advertising services. These providers may use cookies to understand user behavior. We are not responsible for their independent privacy practices.
                            </p>
                        </div>

                        <div className="bg-slate-950/40 p-6 rounded-2xl border border-white/5 hover:border-white/10 transition-colors">
                            <h2 className="text-2xl font-bold text-white mb-4">Data Protection for Minors</h2>
                            <p className="leading-relaxed">
                                We do not knowingly collect personal data from individuals under 13 years of age. If such data is identified, it will be removed promptly upon request.
                            </p>
                        </div>

                        <div className="bg-slate-950/40 p-6 rounded-2xl border border-white/5 hover:border-white/10 transition-colors">
                            <h2 className="text-2xl font-bold text-white mb-4">Policy Scope</h2>
                            <p className="leading-relaxed">
                                This policy applies only to online activity on our website and does not cover offline data collection.
                            </p>
                        </div>

                        <div className="bg-slate-950/40 p-6 rounded-2xl border border-white/5 hover:border-white/10 transition-colors">
                            <h2 className="text-2xl font-bold text-white mb-4">Consent</h2>
                            <p className="leading-relaxed">
                                By using this website, you agree to this privacy policy and its terms.
                            </p>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
};

export default PrivacyPolicy;
