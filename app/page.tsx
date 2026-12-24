import FinalCTA from "./components/FinalCTA";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import HowItWorks from "./components/HowItWorks";
import Nav from "./components/Nav";
import Showcase from "./components/Showcase";
import Testimonials from "./components/Testimonials";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col bg-paper text-ink">
      <Nav />
      <main className="flex-1">
        <Hero />
        <Showcase />
        <HowItWorks />
        <Testimonials />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
