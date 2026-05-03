import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ReviewsStrip } from "@/components/reviews/ReviewsStrip";
import { Seo } from "@/components/seo/Seo";

const Reviews = () => (
  <div className="min-h-screen flex flex-col">
    <Seo
      title="Reviews · HxD Studios"
      description="Verified client reviews from BuiltByBit, ClearlyDev, and Discord — every review links to its source."
    />
    <Navbar />
    <main className="flex-1">
      <ReviewsStrip />
    </main>
    <Footer />
  </div>
);

export default Reviews;
