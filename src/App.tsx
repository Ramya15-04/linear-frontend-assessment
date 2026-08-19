import CTASection from "./components/CTASection";
import FeatureSection from "./components/FeatureSection";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import MeasurementMode from "./components/MeasurementMode";
import Navbar from "./components/Navbar";
import ShowcaseSection from "./components/ShowcaseSection";
import WorkflowSection from "./components/WorkflowSection";

export default function App() {
  return (
    <div className="min-h-screen overflow-x-clip">
      <Navbar />
      <main>
        <Hero />
        <FeatureSection />
        <WorkflowSection />
        <ShowcaseSection />
        <CTASection />
      </main>
      <Footer />
      {/* Easter egg: ↑↑↓↓←→←→ b a — costs nothing if never found */}
      <MeasurementMode />
    </div>
  );
}
