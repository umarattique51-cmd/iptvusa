import React, { useState } from 'react';
import { FaChevronDown, FaChevronUp } from 'react-icons/fa';

const FAQSection = () => {
    const [openIndex, setOpenIndex] = useState(null);

    const toggleAccordion = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    const faqs = [
        {
            question: "What is IPTV and how does it work?",
            answer: "IPTV is a digital streaming service that delivers live TV channels, movies, and series over the internet instead of traditional cable or satellite. You simply connect your device, log in, and start streaming."
        },
        {
            question: "How do I subscribe to the IPTV service?",
            answer: "You can choose a subscription plan on the website, complete the secure checkout, and receive your login details via email or WhatsApp."
        },
        {
            question: "What channels are included?",
            answer: "The service includes a wide range of international channels such as sports, news, entertainment, kids, lifestyle, and more from the USA, UK, Canada, and other regions."
        },
        {
            question: "Does the subscription include movies and TV shows?",
            answer: "Yes, you get access to a large VOD library featuring movies, TV series, documentaries, and regularly updated content."
        },
        {
            question: "Which devices are supported?",
            answer: "The service works on Smart TVs, Firestick, Android TV, iOS, Android phones, tablets, PCs, Mac, and other compatible streaming devices."
        },
        {
            question: "How do I set up IPTV on my device?",
            answer: "After subscribing, you will receive step-by-step instructions. Installation is quick and usually takes only a few minutes."
        },
        {
            question: "Can I use the subscription on multiple devices?",
            answer: "Yes, depending on your plan, you may use the service on more than one device. Check your subscription details for limits."
        },
        {
            question: "What should I do if streaming buffers or freezes?",
            answer: "If buffering occurs, check your internet connection or restart your app/device. Our support team can also help optimize your setup."
        },
        {
            question: "Do you offer refunds?",
            answer: "Refunds may be available within a limited period depending on usage and eligibility conditions. Please contact support for assistance."
        },
        {
            question: "When will I receive my login details?",
            answer: "Login credentials are typically sent shortly after successful payment and verification."
        },
        {
            question: "Does the service include an EPG (TV Guide)?",
            answer: "Yes, an Electronic Program Guide (EPG) is included to help you easily browse and schedule live TV content."
        },
        {
            question: "Do I need a VPN?",
            answer: "A VPN is optional. However, it may improve privacy and streaming stability depending on your internet provider."
        },
        {
            question: "How can I contact support?",
            answer: "You can reach customer support anytime through email or WhatsApp for quick assistance."
        }
    ];

    return (
        <section id="faq" className="py-16 sm:py-24 bg-slate-900 relative overflow-hidden">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-3xl sm:text-5xl font-black text-white mb-6">
                        Frequently Asked <span className="text-primary-orange">Questions</span>
                    </h2>
                    <p className="text-lg text-slate-400">
                        Got a question? We've got answers. If you don't see your question here, contact our 24/7 support.
                    </p>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className={`rounded-2xl border transition-all duration-300 ${openIndex === index ? 'bg-slate-950 border-primary-orange/30 shadow-2xl shadow-primary-orange/5' : 'bg-slate-950/40 border-white/5 hover:border-white/10'}`}
                        >
                            <button
                                onClick={() => toggleAccordion(index)}
                                className="group w-full flex justify-between items-center p-6 text-left focus:outline-none cursor-pointer"
                            >
                                <span className="text-lg font-bold text-white transition-colors group-hover:text-primary-orange pr-8">
                                    {faq.question}
                                </span>

                                <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 ${openIndex === index ? 'bg-primary-orange text-slate-950' : 'bg-white/5 text-slate-400 group-hover:bg-white/10'}`}>
                                    {openIndex === index ? <FaChevronUp /> : <FaChevronDown />}
                                </div>
                            </button>

                            <div
                                className={`transition-all duration-500 ease-in-out overflow-hidden ${openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
                            >
                                <div className="p-6 pt-0 text-slate-400 leading-relaxed border-t border-white/5 mt-2">
                                    {faq.answer}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQSection;
