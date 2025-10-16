import Header from '@/components/Header';
import Hero from '@/components/Hero';
import ProblemStatement from '@/components/sections/ProblemStatement';
import MarketSection from '@/components/sections/MarketSection';
import SolutionSection from '@/components/sections/SolutionSection';
import RevenueStreamsSection from '@/components/sections/RevenueStreamsSection';
import RoadmapSection from '@/components/sections/RoadmapSection';
import ValidationSection from '@/components/sections/ValidationSection';
import InvestmentSection from '@/components/sections/InvestmentSection';
import VisionSection from '@/components/sections/VisionSection';
import CTASection from '@/components/sections/CTASection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white scroll-smooth">
      <Header />
      <Hero />
      <ProblemStatement />
      <MarketSection />
      <SolutionSection />
      <RevenueStreamsSection />
      <RoadmapSection />
      <ValidationSection />
      <InvestmentSection />
      <VisionSection />
      <CTASection />
      <Footer />
    </main>
  );
}
