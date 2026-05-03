import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { OwnerProfile } from "@/components/owner/OwnerProfile";
import { Seo } from "@/components/seo/Seo";

const About = () => (
  <div className="min-h-screen flex flex-col">
    <Seo
      title="About · HxD Studios"
      description="HxD Studios is a premium development studio led by HussainXDev — shipping plugins, dashboards, and bots."
    />
    <Navbar />
    <main className="flex-1">
      <OwnerProfile />
    </main>
    <Footer />
  </div>
);

export default About;
