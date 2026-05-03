import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/hero/Hero";
import { PortfolioGrid } from "@/components/portfolio/PortfolioGrid";
import { OwnerProfile } from "@/components/owner/OwnerProfile";
import { ReviewsStrip } from "@/components/reviews/ReviewsStrip";
import { ContactSection } from "@/components/contact/ContactSection";
import { Seo } from "@/components/seo/Seo";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Seo
        title="HxD Studios · Premium Game Dev Studio"
        description="HxD Studios builds premium Minecraft plugins, dashboards, and Discord bots — trusted on BuiltByBit & ClearlyDev."
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "HxD Studios",
          url: typeof window !== "undefined" ? window.location.origin : "",
          founder: { "@type": "Person", name: "HussainXDev" },
          sameAs: [
            "https://builtbybit.com/",
            "https://www.clearlydev.com/",
          ],
        }}
      />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <PortfolioGrid />
        <ReviewsStrip />
        <OwnerProfile />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
