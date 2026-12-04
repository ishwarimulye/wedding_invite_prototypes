import AmbientEffects from "@/components/AmbientEffects";
import CelebrationsSection from "@/components/CelebrationsSection";
import ClosingSection from "@/components/ClosingSection";
import CoupleSection from "@/components/CoupleSection";
import GallerySection from "@/components/GallerySection";
import HeroSection from "@/components/HeroSection";
import RoyalEntrance from "@/components/RoyalEntrance";
import RsvpSection from "@/components/RsvpSection";
import StorySection from "@/components/StorySection";
import VenueSection from "@/components/VenueSection";

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <RoyalEntrance />
      <AmbientEffects />
      <HeroSection />
      <CoupleSection />
      <StorySection />
      <CelebrationsSection />
      <VenueSection />
      <GallerySection />
      <RsvpSection />
      <ClosingSection />
    </main>
  );
}
