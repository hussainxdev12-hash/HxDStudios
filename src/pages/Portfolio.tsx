import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PortfolioGrid } from "@/components/portfolio/PortfolioGrid";
import { Seo } from "@/components/seo/Seo";

const Portfolio = () => (
  <div className="min-h-screen flex flex-col">
    <Seo
      title="Portfolio · HxD Studios"
      description="Selected work from HxD Studios — production plugins, dashboards, and bots solving real problems."
    />
    <Navbar />
    <main className="flex-1">
      <PortfolioGrid />
    </main>
    <Footer />
  </div>
);

export default Portfolio;
