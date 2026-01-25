import React from 'react';

const TipItem = ({ text }) => (
    <div className="flex items-start space-x-4 p-4 rounded-xl bg-gray-800/50 hover:bg-gray-800 transition-colors border border-gray-700/50">
        <div className="flex-shrink-0 mt-1">
            <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center">
                <svg className="w-4 h-4 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
            </div>
        </div>
        <span className="text-gray-200 text-lg">{text}</span>
    </div>
);

export default function SafetyTips() {
    const tips = [
        "Never share passwords, OTPs, or PINs with anyone.",
        "Enable Two-Factor Authentication (2FA) everywhere.",
        "Inspect URLs carefully before clicking on links.",
        "Use strong, unique passwords for every account.",
        "Keep your OS, browser, and antivirus software updated.",
        "Avoid accessing sensitive data on public Wi-Fi."
    ];

    return (
        <section id="tips" className="py-24 px-6 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-[#0F172A] to-[#0B1A2D] -z-10"></div>

            <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-16">

                <div className="lg:w-1/2">
                    <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
                        How to Stay Safe?
                    </h2>
                    <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                        Protecting yourself starts with good habits. Follow these essential safety tips to minimize your risk of falling victim to cybercrime.
                    </p>

                    <div className="grid gap-4">
                        {tips.map((tip, index) => (
                            <TipItem key={index} text={tip} />
                        ))}
                    </div>
                </div>

                <div className="lg:w-1/2 w-full">
                    <div className="relative group">
                        <div className="absolute -inset-1 bg-gradient-to-r from-green-500 to-blue-500 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
                        <div className="relative bg-[#0F172A] p-2 rounded-2xl border border-gray-700">
                            <img
                                src="https://images.unsplash.com/photo-1563986768494-4dee2763ff3f"
                                alt="Security Lock"
                                className="rounded-xl w-full h-[500px] object-cover filter brightness-75 group-hover:brightness-100 transition-all duration-500"
                            />
                            <div className="absolute bottom-6 left-6 right-6 p-6 bg-black/60 backdrop-blur-md rounded-xl border border-white/10">
                                <p className="text-white font-semibold text-lg">"Security is not a product, but a process."</p>
                                <p className="text-gray-400 text-sm mt-1">- Bruce Schneier</p>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}
