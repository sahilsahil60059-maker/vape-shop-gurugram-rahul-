import { HeroSection } from "@/components/sections/Hero";
import { ProductsSection } from "@/components/sections/Products";
import { AboutSection } from "@/components/sections/About";
import { ReviewsSection } from "@/components/sections/Reviews";
import { WhyUsSection } from "@/components/sections/WhyUs";
import { CoverageSection } from "@/components/sections/Coverage";
import { FaqSection } from "@/components/sections/Faq";
import { seoConfig } from "@/config/seo";

export default function HomePage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${seoConfig.siteUrl}/#faqpage`,
    mainEntity: seoConfig.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <HeroSection />
      <ProductsSection />
      <AboutSection />
      <ReviewsSection />
      <WhyUsSection />
      <CoverageSection />
      <FaqSection />
    </>
  );
}
