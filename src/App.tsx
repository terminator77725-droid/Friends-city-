import { HeroSection } from "./components/HeroSection";
import { FeaturesSection } from "./components/FeaturesSection";
import { TestimonialsSection } from "./components/TestimonialsSection";
import { CTASection } from "./components/CTASection";
import { LiveActivityBar } from "./components/LiveActivityBar";
import { TrustBadges } from "./components/TrustBadges";
import { LiveStatsSection } from "./components/LiveStatsSection";
import { RecentActivity } from "./components/RecentActivity";

export default function App() {
  return (
    <div className="min-h-screen">
      <LiveActivityBar />
      <HeroSection />
      <TrustBadges />
      <FeaturesSection />
      <LiveStatsSection />
      <RecentActivity />
      <TestimonialsSection />
      <CTASection />
    </div>
  );
}