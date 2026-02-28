import HeroSection from "@/components/home/HeroSection"
import MissionSection from "@/components/home/MissionSection"
import FeaturedAdventures from "@/components/home/FeaturedAdventures"
import CTASection from "@/components/home/CTASection"

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <MissionSection />
      <FeaturedAdventures />
      <CTASection />
    </main>
  )
}
