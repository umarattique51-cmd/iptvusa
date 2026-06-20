import React from 'react';
import { 
    FaTv, FaFire, FaMobileAlt, FaLaptop, FaBox, FaSatelliteDish
} from 'react-icons/fa';

const DevicesSection = () => {
    return (
        <section id="devices" className="py-20 bg-transparent overflow-hidden relative">
            <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[500px] h-[500px] bg-blue-500/10 blur-[120px] rounded-full pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-4xl sm:text-5xl font-black text-white mb-6">
                        IPTV USA Compatible with <span className="text-transparent bg-clip-text gradient-blue-green">All Devices</span>
                    </h2>
                    <p className="text-lg text-slate-400 max-w-3xl mx-auto leading-relaxed">
                        Enjoy your favorite live TV, sports, movies, and series on virtually any device. Our IPTV USA subscription is designed for quick setup and seamless streaming, so you can start watching in just a few minutes.
                    </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-12">
                    <div className="bg-slate-900/50 backdrop-blur-md border border-white/5 p-6 rounded-2xl flex flex-col items-center text-center hover:border-emerald-500/30 transition-all shadow-xl group">
                        <FaTv className="text-4xl text-emerald-400 mb-4 group-hover:scale-110 transition-transform" />
                        <h4 className="text-sm font-bold text-white">Smart TVs<br/><span className="text-xs text-slate-400 font-normal">(Samsung, LG & Android TV)</span></h4>
                    </div>

                    <div className="bg-slate-900/50 backdrop-blur-md border border-white/5 p-6 rounded-2xl flex flex-col items-center text-center hover:border-emerald-500/30 transition-all shadow-xl group">
                        <FaFire className="text-4xl text-emerald-400 mb-4 group-hover:scale-110 transition-transform" />
                        <h4 className="text-sm font-bold text-white">Amazon Firestick<br/><span className="text-xs text-slate-400 font-normal">& Fire TV</span></h4>
                    </div>

                    <div className="bg-slate-900/50 backdrop-blur-md border border-white/5 p-6 rounded-2xl flex flex-col items-center text-center hover:border-emerald-500/30 transition-all shadow-xl group">
                        <FaMobileAlt className="text-4xl text-emerald-400 mb-4 group-hover:scale-110 transition-transform" />
                        <h4 className="text-sm font-bold text-white">Smartphones<br/><span className="text-xs text-slate-400 font-normal">Android & iPhone/iPad</span></h4>
                    </div>

                    <div className="bg-slate-900/50 backdrop-blur-md border border-white/5 p-6 rounded-2xl flex flex-col items-center text-center hover:border-emerald-500/30 transition-all shadow-xl group">
                        <FaLaptop className="text-4xl text-emerald-400 mb-4 group-hover:scale-110 transition-transform" />
                        <h4 className="text-sm font-bold text-white">Computers<br/><span className="text-xs text-slate-400 font-normal">Windows & Mac</span></h4>
                    </div>

                    <div className="bg-slate-900/50 backdrop-blur-md border border-white/5 p-6 rounded-2xl flex flex-col items-center text-center hover:border-emerald-500/30 transition-all shadow-xl group">
                        <FaBox className="text-4xl text-emerald-400 mb-4 group-hover:scale-110 transition-transform" />
                        <h4 className="text-sm font-bold text-white">TV Boxes<br/><span className="text-xs text-slate-400 font-normal">MAG & Android TV</span></h4>
                    </div>

                    <div className="bg-slate-900/50 backdrop-blur-md border border-white/5 p-6 rounded-2xl flex flex-col items-center text-center hover:border-emerald-500/30 transition-all shadow-xl group">
                        <FaSatelliteDish className="text-4xl text-emerald-400 mb-4 group-hover:scale-110 transition-transform" />
                        <h4 className="text-sm font-bold text-white">Roku & More<br/><span className="text-xs text-slate-400 font-normal">Compatible Streaming</span></h4>
                    </div>
                </div>

                <div className="text-center bg-slate-900/50 backdrop-blur-md rounded-2xl p-6 border border-white/5">
                    <p className="text-slate-300 font-medium max-w-4xl mx-auto">
                        With easy-to-follow installation guides and 24/7 customer support, setting up your IPTV service is fast, simple, and hassle-free.
                    </p>
                </div>

            </div>
        </section>
    );
};

export default DevicesSection;
