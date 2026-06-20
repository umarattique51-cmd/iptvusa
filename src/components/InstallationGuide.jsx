import React from 'react';
import SEO from './SEO';
import { 
    FaWhatsapp, 
    FaKey, 
    FaDesktop, 
    FaTv, 
    FaFire, 
    FaAndroid, 
    FaApple, 
    FaWindows, 
    FaBox, 
    FaPlayCircle, 
    FaQuestionCircle 
} from 'react-icons/fa';

const InstallationGuide = () => {
    return (
        <div className="bg-slate-950 min-h-screen pb-20">
            <SEO
                title="Installation Guide"
                description="Step-by-step installation guides for all devices."
                url="https://iptvuk.sbs/installation-guide"
            />
            {/* Header Area */}
            <div className="bg-slate-900 py-16 sm:py-24 text-center border-b border-white/5 relative overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-primary-orange/5 blur-[100px] rounded-full"></div>

                <div className="max-w-7xl mx-auto px-4 relative z-10">
                    <h1 className="text-4xl sm:text-6xl font-black text-white mb-6 uppercase tracking-tighter">
                        IPTV <span className="text-primary-orange">Installation Guide</span>
                    </h1>
                    <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
                        (Step-by-Step for All Devices)
                    </p>
                </div>
            </div>

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 text-slate-300">
                <p className="mb-12 text-lg text-center">
                    Setting up your IPTV service is quick and easy. Follow the simple steps below based on your device and start streaming in minutes.
                </p>

                <div className="space-y-12">
                    {/* Step 1 */}
                    <div className="bg-slate-900 p-8 rounded-2xl border border-white/5 shadow-2xl hover:border-white/10 transition-colors">
                        <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                            <FaKey className="text-primary-orange" /> Step 1: Get Your IPTV Login Details
                        </h2>
                        <p className="mb-4">After subscribing, you will receive your:</p>
                        <ul className="list-disc list-inside space-y-2 mb-4 text-slate-400 pl-4">
                            <li>Username</li>
                            <li>Password</li>
                            <li>Server URL (or M3U link)</li>
                        </ul>
                        <p className="text-sm font-medium text-primary-orange">Keep these details safe for login.</p>
                    </div>

                    {/* Step 2 */}
                    <div className="bg-slate-900 p-8 rounded-2xl border border-white/5 shadow-2xl">
                        <h2 className="text-2xl font-bold text-white mb-8 flex items-center gap-3 border-b border-white/10 pb-4">
                            <FaDesktop className="text-primary-orange" /> Step 2: Choose Your Device
                        </h2>

                        <div className="space-y-8">
                            <div className="p-6 bg-slate-950/50 rounded-xl border border-white/5 hover:border-white/10 transition-colors">
                                <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-3">
                                    <FaTv className="text-primary-orange" /> Smart TV (Samsung / LG / Android TV)
                                </h3>
                                <ul className="list-decimal list-inside space-y-2 text-slate-400 pl-4">
                                    <li>Open the App Store on your Smart TV</li>
                                    <li>Install an IPTV player (e.g., IPTV Smarters / TiviMate)</li>
                                    <li>Open the app and select “Login with Xtream Codes API”</li>
                                    <li>Enter your login details</li>
                                    <li>Click “Login” and start watching</li>
                                </ul>
                            </div>

                            <div className="p-6 bg-slate-950/50 rounded-xl border border-white/5 hover:border-white/10 transition-colors">
                                <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-3">
                                    <FaFire className="text-primary-orange" /> Amazon Firestick / Fire TV
                                </h3>
                                <ul className="list-decimal list-inside space-y-2 text-slate-400 pl-4">
                                    <li>Go to “Search” and install Downloader App</li>
                                    <li>Enable “Apps from Unknown Sources” in settings</li>
                                    <li>Install IPTV Smarters or similar IPTV app</li>
                                    <li>Enter your login details</li>
                                    <li>Start streaming instantly</li>
                                </ul>
                            </div>

                            <div className="p-6 bg-slate-950/50 rounded-xl border border-white/5 hover:border-white/10 transition-colors">
                                <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-3">
                                    <FaAndroid className="text-primary-orange" /> Android Phone / Tablet
                                </h3>
                                <ul className="list-decimal list-inside space-y-2 text-slate-400 pl-4">
                                    <li>Open Google Play Store</li>
                                    <li>Download an IPTV player app</li>
                                    <li>Open the app and enter your IPTV credentials</li>
                                    <li>Enjoy live TV, movies, and sports</li>
                                </ul>
                            </div>

                            <div className="p-6 bg-slate-950/50 rounded-xl border border-white/5 hover:border-white/10 transition-colors">
                                <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-3">
                                    <FaApple className="text-primary-orange" /> iPhone / iPad (iOS)
                                </h3>
                                <ul className="list-decimal list-inside space-y-2 text-slate-400 pl-4">
                                    <li>Open Apple App Store</li>
                                    <li>Install an IPTV player app</li>
                                    <li>Open the app and add your login details</li>
                                    <li>Start streaming content</li>
                                </ul>
                            </div>

                            <div className="p-6 bg-slate-950/50 rounded-xl border border-white/5 hover:border-white/10 transition-colors">
                                <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-3">
                                    <FaWindows className="text-primary-orange" /> Windows / Mac PC
                                </h3>
                                <ul className="list-decimal list-inside space-y-2 text-slate-400 pl-4">
                                    <li>Download an IPTV player (e.g., VLC or IPTV Smarters)</li>
                                    <li>Open the application</li>
                                    <li>Enter M3U link or Xtream Codes details</li>
                                    <li>Load channels and start watching</li>
                                </ul>
                            </div>

                            <div className="p-6 bg-slate-950/50 rounded-xl border border-white/5 hover:border-white/10 transition-colors">
                                <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-3">
                                    <FaBox className="text-primary-orange" /> MAG Box
                                </h3>
                                <ul className="list-decimal list-inside space-y-2 text-slate-400 pl-4">
                                    <li>Go to Settings → System Settings → Servers</li>
                                    <li>Enter your portal URL</li>
                                    <li>Restart the device</li>
                                    <li>IPTV channels will load automatically</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Step 3 */}
                    <div className="bg-slate-900 p-8 rounded-2xl border border-white/5 shadow-2xl hover:border-white/10 transition-colors">
                        <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                            <FaPlayCircle className="text-primary-orange" /> Step 3: Start Streaming
                        </h2>
                        <p className="mb-4">Once logged in, you can instantly access:</p>
                        <ul className="list-disc list-inside space-y-2 text-slate-400 pl-4">
                            <li>Live TV channels</li>
                            <li>Movies & series</li>
                            <li>Sports & PPV events</li>
                        </ul>
                    </div>

                    {/* Help */}
                    <div className="bg-slate-900 p-8 rounded-2xl border border-white/5 shadow-2xl text-center hover:border-white/10 transition-colors">
                        <h2 className="text-2xl font-bold text-white mb-4 flex items-center justify-center gap-3">
                            <FaQuestionCircle className="text-primary-orange" /> Need Help?
                        </h2>
                        <p className="mb-6 text-slate-400">
                            If you face any issue during setup, our support team is available 24/7 to guide you step by step.
                        </p>
                        <button
                            onClick={() => window.open('https://wa.me/447412300833', '_blank', 'noopener,noreferrer')}
                            className="btn-whatsapp inline-flex items-center gap-3 px-8 py-4 text-lg rounded-2xl shadow-accent-green/20 hover:scale-105 transition-transform bg-green-500 text-white font-bold"
                        >
                            <FaWhatsapp className="text-2xl" />
                            Live WhatsApp Support
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default InstallationGuide;
