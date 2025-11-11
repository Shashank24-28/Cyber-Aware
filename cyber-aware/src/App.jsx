import React from "react";

export default function App() {
  return (
    <div className="bg-gradient-to-b from-[#0D1B2A] to-[#1B263B] text-[#E5E7EB] font-['Inter'] min-h-screen w-full font-sans scroll-smooth">
      {/* NAVBAR */}
      <header className="bg-[#0B1A2D] fixed w-full top-0 shadow-md shadow-[#1E3A8A]/20 z-50">
        <nav className="flex justify-between items-center px-8 py-4 max-w-6xl mx-auto">
          <h1 className="text-2xl font-bold text-[#4F8EFF]">Cyber Aware</h1>
          <ul className="flex gap-6 font-medium">
            <li><a href="#home" className="hover:text-[#4F8EFF]">Home</a></li>
            <li><a href="#types" className="hover:text-[#4F8EFF]">Cyber Crimes</a></li>
            <li><a href="#tips" className="hover:text-[#4F8EFF]">Safety Tips</a></li>
            <li><a href="#report" className="hover:text-[#4F8EFF]">Report</a></li>
          </ul>
        </nav>
      </header>

      <main className="pt-24">
        {/* HERO SECTION */}
        <section id="home" className="min-h-[70vh] flex flex-col md:flex-row justify-between items-center text-center md:text-left px-6 gap-10 max-w-6xl mx-auto">

          {/* LEFT CONTENT */}
          <div className="md:w-1/2"> 
            <h2 className="text-5xl font-bold text-[#60A5FA]">Stay Aware. Stay Safe.</h2>
            <p className="text-lg text-gray-300 mt-4 max-w-2xl">
              Cybercrime is increasing rapidly. Our goal is to educate students and help them prevent, identify, and report cyber threats.
            </p>
            <a href="#tips" className="mt-6 inline-block px-6 py-3 bg-[#2563EB] hover:bg-[#1E40AF] rounded-lg font-semibold transition">
              Learn Safety Tips
            </a>
          </div>

          {/* RIGHT IMAGES */}
          <div className="grid grid-cols-2 gap-4 md:w-1/2 w-full">
            <img src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b" className="rounded-lg shadow-lg w-full h-44 object-cover" alt="Cybercrime poster 1" />
            <img src="https://images.unsplash.com/photo-1504384764586-bb4cdc1707b0" className="rounded-lg shadow-lg w-full h-44 object-cover" alt="Cybercrime poster 2" />
            <img src="https://images.unsplash.com/photo-1510519138101-570d1dca3d66" className="rounded-lg shadow-lg w-full h-44 object-cover" alt="Cybercrime poster 3" />
            <img src="https://images.unsplash.com/photo-1563986768494-4dee2763ff3f" className="rounded-lg shadow-lg w-full h-44 object-cover" alt="Cybercrime poster 4" />
          </div>
        </section>

        {/* CYBERCRIME STATS SECTION */}
        <section id="stats" className="py-20 px-6 bg-[#0F172A]">
          <h3 className="text-4xl font-bold text-center text-[#60A5FA]">Cybercrime Statistics</h3>
          <div className="grid md:grid-cols-4 gap-6 mt-10 max-w-6xl mx-auto text-center">

            <div className="p-6 bg-[#111827] rounded-lg border border-[#1E3A8A]">
              <h4 className="text-3xl font-bold text-[#4F8EFF]">64%</h4>
              <p className="mt-2 text-gray-300 text-sm">of companies faced at least one cyber attack</p>
            </div>

            <div className="p-6 bg-[#111827] rounded-lg border border-[#1E3A8A]">
              <h4 className="text-3xl font-bold text-[#4F8EFF]">₹1.25 Trillion</h4>
              <p className="mt-2 text-gray-300 text-sm">lost in India yearly due to cyber frauds</p>
            </div>

            <div className="p-6 bg-[#111827] rounded-lg border border-[#1E3A8A]">
              <h4 className="text-3xl font-bold text-[#4F8EFF]">95%</h4>
              <p className="mt-2 text-gray-300 text-sm">of breaches are caused by human error</p>
            </div>

            <div className="p-6 bg-[#111827] rounded-lg border border-[#1E3A8A]">
              <h4 className="text-3xl font-bold text-[#4F8EFF]">Every 39 sec</h4>
              <p className="mt-2 text-gray-300 text-sm">a cyber attack occurs globally</p>
            </div>

          </div>
        </section>

        {/* TYPES OF CYBERCRIMES */}
        <section id="types" className="py-20 px-6">
          <h3 className="text-4xl font-bold text-center text-[#3B82F6]">Common Cybercrimes</h3>
          <div className="grid md:grid-cols-3 gap-6 mt-10 max-w-6xl mx-auto">

            <div className="bg-[#111827] p-6 rounded-lg border border-[#1E3A8A]">
              <h4 className="text-xl font-semibold text-yellow-400">Phishing</h4>
              <p className="mt-2 text-gray-300">Fake emails or messages tricking users into sharing personal info.</p>
            </div>

            <div className="bg-[#111827] p-6 rounded-lg border border-[#1E3A8A]">
              <h4 className="text-xl font-semibold text-yellow-400">Account Hacking</h4>
              <p className="mt-2 text-gray-300">Unauthorized access to social media, email, or bank accounts.</p>
            </div>

            <div className="bg-[#111827] p-6 rounded-lg border border-[#1E3A8A]">
              <h4 className="text-xl font-semibold text-yellow-400">Cyberbullying</h4>
              <p className="mt-2 text-gray-300">Harassment or bullying through digital platforms.</p>
            </div>

            <div className="bg-[#111827] p-6 rounded-lg border border-[#1E3A8A]">
              <h4 className="text-xl font-semibold text-yellow-400">Ransomware</h4>
              <p className="mt-2 text-gray-300">Malware that locks data and demands money to restore access.</p>
            </div>

            <div className="bg-[#111827] p-6 rounded-lg border border-[#1E3A8A]">
              <h4 className="text-xl font-semibold text-yellow-400">Online Scams</h4>
              <p className="mt-2 text-gray-300">Fake websites, job scams, or online fraud for stealing money.</p>
            </div>

            <div className="bg-[#111827] p-6 rounded-lg border border-[#1E3A8A]">
              <h4 className="text-xl font-semibold text-yellow-400">Identity Theft</h4>
              <p className="mt-2 text-gray-300">Stealing personal information to impersonate someone.</p>
            </div>
          </div>
        </section>

        {/* SAFETY TIPS */}
        <section id="tips" className="py-20 bg-gradient-to-b from-[#0A0F1F] to-[#111827] px-6">
          <h3 className="text-4xl font-bold text-center text-[#93C5FD]">Safety Tips</h3>
          <ul className="mt-8 max-w-4xl mx-auto space-y-4 text-lg text-gray-300">
            <li>✅ Never share passwords with anyone.</li>
            <li>✅ Enable Two-Factor Authentication (2FA).</li>
            <li>✅ Avoid clicking unknown links or suspicious emails.</li>
            <li>✅ Use strong passwords and change them often.</li>
            <li>✅ Keep your software and antivirus updated.</li>
            <li>✅ Don't use public Wi-Fi for sensitive transactions.</li>
          </ul>
        </section>

        {/* REPORT SECTION */}
        <section id="report" className="py-20 px-6 flex flex-col items-center">
          <div className="bg-[#111827] border border-[#1E3A8A] p-8 rounded-xl w-full max-w-3xl text-center shadow-lg">
            <h3 className="text-4xl font-extrabold text-[#3B82F6]">Report Cybercrime</h3>
            <p className="text-gray-300 mt-3 font-semibold text-lg">If you're a victim or found a cyber threat, report immediately.</p>

            <div className="flex justify-center mt-6">
              <a href="https://docs.google.com/forms/d/e/1FAIpQLSffrJlQmCSWY9kTphrt7s8_g9S_JX1701dtaqINVrcJlW97ug/viewform?usp=header" className="px-8 py-3 bg-[#2563EB] text-white font-bold rounded-lg hover:bg-[#1E40AF] transition text-lg">
                Report via Email
              </a>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="text-center py-6 bg-black border-t border-gray-800 text-gray-400 mt-8">
          © 2025 Cyber Aware | University Awareness Campaign
        </footer>
      </main>
    </div>
  );
}
