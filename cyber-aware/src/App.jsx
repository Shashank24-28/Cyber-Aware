
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Hero from "./sections/Hero";
import Stats from "./sections/Stats";
import CyberCrimes from "./sections/CyberCrimes";
import SafetyTips from "./sections/SafetyTips";
import Report from "./sections/Report";

function App() {
  return (
    <div className="bg-[#0B101B] min-h-screen text-white font-sans selection:bg-blue-500/30 selection:text-blue-200">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <CyberCrimes />
        <SafetyTips />
        <Report />
      </main>
      <Footer />
    </div>
  );
}

export default App;
