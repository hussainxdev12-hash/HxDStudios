import { useEffect, useState } from "react";
import { ExternalLink, Star, BadgeCheck } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { SectionHeader } from "@/components/layout/SectionHeader";

type Review = {
  id: string;
  author_name: string;
  rating: number;
  body: string;
  source: string;
  source_url: string | null;
  verified: boolean;
};

export const ReviewsStrip = () => {
  const [reviews, setReviews] = useState<Review[]>([]);

  useEffect(() => {
    supabase
      .from("reviews")
      .select("id, author_name, rating, body, source, source_url, verified")
      .order("sort_order", { ascending: true })
      .limit(6)
      .then(({ data }) => setReviews(data ?? []));
  }, []);

  if (reviews.length === 0) return null;

  return (
    <section id="reviews" className="container py-24">
      <SectionHeader
        eyebrow="Client Reviews"
        title={<>What clients <span className="accent">ship with us.</span></>}
        subtitle="Every review links back to its marketplace source — receipts, not screenshots."
      />


      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {reviews.map((r, i) => (
          <article
            key={r.id}
            style={{ animationDelay: `${i * 70}ms` }}
            className="rounded-xl border border-border/60 bg-card p-6 flex flex-col transition-all duration-300 hover:border-primary/60 hover:-translate-y-1 hover:shadow-glow animate-fade-up"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-1 text-primary">
                {Array.from({ length: r.rating }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-current" />
                ))}
              </div>
              {r.verified && (
                <span className="flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-primary">
                  <BadgeCheck className="h-3 w-3" /> Verified
                </span>
              )}
            </div>
            <p className="text-sm text-foreground/90 flex-1">"{r.body}"</p>
            <div className="mt-4 pt-4 border-t border-border/40 flex items-center justify-between">
              <div>
                <div className="font-display font-semibold text-sm">{r.author_name}</div>
                <div className="font-mono text-[11px] text-muted-foreground">{r.source}</div>
              </div>
              {r.source_url && (
                <a
                  href={r.source_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-mono text-primary hover:underline flex items-center gap-1"
                >
                  Verify <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
