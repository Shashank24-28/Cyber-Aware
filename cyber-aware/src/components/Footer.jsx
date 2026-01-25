import React from 'react';

export default function Footer() {
    return (
        <footer className="bg-[#050914] border-t border-[#1E3A8A]/20 pt-12 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">

                    {/* Brand */}
                    <div className="col-span-1">
                        <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-400 mb-4">
                            CyberAware
                        </h2>
                        <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
                            Empowering students and individuals to stay safe in the digital world. Learn, prevent, and report cyber threats.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
                        <ul className="space-y-2">
                            {['Home', 'Cyber Crimes', 'Safety Tips', 'Report'].map((item) => (
                                <li key={item}>
                                    <a href={`#${item.split(' ')[0].toLowerCase()}`} className="text-gray-400 hover:text-blue-400 transition-colors text-sm">
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact / Social */}
                    <div>
                        <h3 className="text-lg font-semibold text-white mb-4">Contact</h3>
                        <p className="text-gray-400 text-sm mb-2">University Awareness Campaign</p>
                        <p className="text-gray-400 text-sm">support@cyberaware.edu</p>

                        <div className="flex gap-4 mt-4">
                            {/* Social Placeholders */}
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="w-8 h-8 rounded-full bg-gray-800 hover:bg-blue-600 transition-colors cursor-pointer flex items-center justify-center">
                                    <div className="w-4 h-4 bg-gray-400 rounded-sm"></div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-800 pt-8 text-center">
                    <p className="text-gray-500 text-sm">
                        © {new Date().getFullYear()} Cyber Aware. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
