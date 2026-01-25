import React from 'react';

const StatCard = ({ value, label, subtext }) => (
    <div className="p-1 rounded-2xl bg-gradient-to-br from-blue-500/20 via-purple-500/10 to-transparent hover:from-blue-500/40 transition-all duration-300 group">
        <div className="bg-[#111827] rounded-xl p-6 h-full border border-gray-800 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/10 rounded-full blur-2xl -mr-10 -mt-10 group-hover:bg-blue-500/20 transition-all"></div>
            <h3 className="text-4xl lg:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300 mb-2">
                {value}
            </h3>
            <p className="text-white font-medium text-lg mb-2">{label}</p>
            <p className="text-gray-400 text-sm leading-relaxed">{subtext}</p>
        </div>
    </div>
);

export default function Stats() {
    const customStats = [
        {
            value: "64%",
            label: "Companies Attacked",
            subtext: "Of companies faced at least one cyber attack."
        },
        {
            value: "₹1.25T",
            label: "Annual Loss",
            subtext: "Lost in India yearly due to cyber frauds."
        },
        {
            value: "95%",
            label: "Human Error",
            subtext: "Of breaches are caused by human error."
        },
        {
            value: "39s",
            label: "Frequency",
            subtext: "A cyber attack occurs every 39 seconds globally."
        }
    ];

    return (
        <section id="stats" className="py-20 relative bg-[#0F172A]">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">Why It Matters</h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">The scale of cybercrime is growing exponentially. Awareness is the first step towards prevention.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {customStats.map((stat, index) => (
                        <StatCard key={index} {...stat} />
                    ))}
                </div>
            </div>
        </section>
    );
}
