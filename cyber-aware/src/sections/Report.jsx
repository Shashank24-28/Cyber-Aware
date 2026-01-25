import React from 'react';

export default function Report() {
    return (
        <section id="report" className="py-24 px-6 bg-[#050914] relative overflow-hidden">
            {/* Decorative background */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute -top-20 -right-20 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px]"></div>
            </div>

            <div className="max-w-4xl mx-auto text-center relative z-10">
                <div className="bg-gradient-to-b from-[#111827] to-[#0B101B] border border-gray-800 p-10 lg:p-16 rounded-3xl shadow-2xl relative overflow-hidden">

                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-500 to-orange-500"></div>

                    <h2 className="text-3xl lg:text-5xl font-bold text-white mb-6">Found a Threat?</h2>
                    <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto">
                        If you have been a victim of cybercrime or noticed suspicious activity, do not hesitate. Reporting it can save others.
                    </p>

                    <a
                        href="https://docs.google.com/forms/d/e/1FAIpQLSffrJlQmCSWY9kTphrt7s8_g9S_JX1701dtaqINVrcJlW97ug/viewform?usp=header"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center px-10 py-5 text-lg font-bold text-white transition-all duration-200 bg-red-600 rounded-xl hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-600 focus:ring-offset-[#0B101B] shadow-lg shadow-red-600/20 hover:scale-105"
                    >
                        <svg className="w-6 h-6 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                        Report Cybercrime
                    </a>

                    <p className="mt-6 text-sm text-gray-500">
                        Redirects to the official reporting form. Your response helps us track threats.
                    </p>
                </div>
            </div>
        </section>
    );
}
