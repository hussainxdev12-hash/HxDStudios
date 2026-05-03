import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ContactSection } from "@/components/contact/ContactSection";
import { Seo } from "@/components/seo/Seo";

const Contact = () => (
  <div className="min-h-screen flex flex-col">
    <Seo
      title="Contact · HxD Studios"
      description="Hire HxD Studios for custom plugins, dashboards, or Discord bots. Reply within 24 hours."
    />
    <Navbar />
    <main className="flex-1">
      <ContactSection />
    </main>
    <Footer />
  </div>
);

export default Contact;
