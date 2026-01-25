import React from 'react';

export default function Hero() {
    return (
        <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">

            {/* Background Elements */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full z-0 pointer-events-none">
                <div className="absolute top-20 left-10 w-72 h-72 bg-blue-600/20 rounded-full blur-[100px]"></div>
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-600/20 rounded-full blur-[100px]"></div>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">

                {/* Text Content */}
                <div className="text-center lg:text-left">
                    <div className="inline-block px-4 py-1.5 mb-6 rounded-full border border-blue-500/30 bg-blue-500/10 backdrop-blur-sm">
                        <span className="text-blue-400 font-semibold text-sm tracking-wide uppercase">Cyber Security Awareness</span>
                    </div>
                    <h1 className="text-5xl lg:text-7xl font-bold text-white leading-tight mb-6">
                        Stay <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Aware</span>.<br />
                        Stay <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Safe</span>.
                    </h1>
                    <p className="text-gray-300 text-lg lg:text-xl leading-relaxed mb-8 max-w-2xl mx-auto lg:mx-0">
                        Cybercrime is evolving. Equip yourself with the knowledge to recognize threats, secure your digital life, and report incidents effectively.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                        <a href="#tips" className="px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white font-bold rounded-xl shadow-lg shadow-blue-600/25 transition-all transform hover:scale-105">
                            Start Learning
                        </a>
                        <a href="#report" className="px-8 py-4 bg-white/5 border border-white/10 hover:bg-white/10 text-white font-bold rounded-xl backdrop-blur-sm transition-all">
                            Report Incident
                        </a>
                    </div>
                </div>

                {/* Hero Visuals */}
                <div className="relative hidden lg:block">
                    <div className="grid grid-cols-2 gap-4 transform rotate-[-5deg]">
                        <div className="space-y-4 mt-12">
                            <div className="bg-gray-800 rounded-2xl overflow-hidden shadow-2xl border border-white/10 transform hover:scale-105 transition-transform duration-500">
                                <img src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b" alt="Cyber Security" className="w-full h-48 object-cover opacity-80 hover:opacity-100 transition-opacity" />
                            </div>
                            <div className="bg-gray-800 rounded-2xl overflow-hidden shadow-2xl border border-white/10 transform hover:scale-105 transition-transform duration-500">
                                <img src="https://images.unsplash.com/photo-1504384764586-bb4cdc1707b0" alt="Hacker" className="w-full h-64 object-cover opacity-80 hover:opacity-100 transition-opacity" />
                            </div>
                        </div>
                        <div className="space-y-4">
                            <div className="bg-gray-800 rounded-2xl overflow-hidden shadow-2xl border border-white/10 transform hover:scale-105 transition-transform duration-500">
                                <img src="https://images.unsplash.com/photo-1510519138101-570d1dca3d66" alt="Code" className="w-full h-64 object-cover opacity-80 hover:opacity-100 transition-opacity" />
                            </div>
                            <div className="bg-gray-800 rounded-2xl overflow-hidden shadow-2xl border border-white/10 transform hover:scale-105 transition-transform duration-500">
                                <img src="https://images.unsplash.com/photo-1563986768494-4dee2763ff3f" alt="Lock" className="w-full h-48 object-cover opacity-80 hover:opacity-100 transition-opacity" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
