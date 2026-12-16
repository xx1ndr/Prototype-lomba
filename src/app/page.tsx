import { Hero } from "@/components/home/Hero";
import { FeaturedCategories } from "@/components/home/FeaturedCategories";
import { FeaturedCollection } from "@/components/home/FeaturedCollection";
import { AIStudioBanner } from "@/components/home/AIStudioBanner";
import { OurStory } from "@/components/home/OurStory";

export default function Home() {
  return (
    <main>
      <Hero />
      <FeaturedCategories />
      <FeaturedCollection />
      <AIStudioBanner />
      <OurStory />
    </main>
  );
}
