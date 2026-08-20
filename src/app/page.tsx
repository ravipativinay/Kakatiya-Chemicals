import {
  HeroSection,
  StatsSection,
  HowItWorksSection,
  ProductsPreviewSection,
  WhyUsSection,
  CTASection,
} from "@/components/home/HomeSections";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <HowItWorksSection />
      <ProductsPreviewSection />
      <WhyUsSection />
      <CTASection />
    </>
  );
}
