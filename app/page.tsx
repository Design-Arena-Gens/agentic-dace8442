import Hero from "@/components/Hero";
import Outcomes from "@/components/Outcomes";
import Principles from "@/components/Principles";
import SystemBlueprint from "@/components/SystemBlueprint";
import Timeline from "@/components/Timeline";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col bg-night-900">
      <Hero />
      <Principles />
      <SystemBlueprint />
      <Timeline />
      <Outcomes />
      <Footer />
    </main>
  );
}
