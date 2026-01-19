import Hero from "@/components/Hero";
import Features from "@/components/Features";
import LearningTracks from "@/components/LearningTracks";
import WhyStackMentor from "@/components/WhyStackMentor";
import CTA from "@/components/CTA";

export default function Home() {
  return (
    <main className="bg-white text-gray-800">
      <Hero />
      <Features />
      <LearningTracks />
      <WhyStackMentor />
      <CTA />
    </main>
  );
}
