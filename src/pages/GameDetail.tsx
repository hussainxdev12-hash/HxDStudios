import { useEffect, useMemo, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Seo } from "@/components/seo/Seo";
import { PurchaseModal, PurchaseTarget } from "@/components/purchase/PurchaseModal";
import { supabase } from "@/integrations/supabase/client";
import { ArrowLeft, Star } from "lucide-react";

type Resource = {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  description: string | null;
  price: number | null;
  image_url: string | null;
  builtbybit_url: string | null;
  clearlydev_url: string | null;
  tags: string[];
  featured: boolean;
};

const ACTIVE_GAMES: Record<string, { name: string; intro: string }> = {
  minecraft: {
    name: "Minecraft",
    intro: "Production-grade Spigot & Paper resources. Async-first, well-documented, supported.",
  },
};

const GameDetail = () => {
  const { slug = "" } = useParams();
  const game = ACTIVE_GAMES[slug];
  const [resources, setResources] = useState<Resource[]>([]);
  const [loading, setLoading] = useState(true);
  const [target, setTarget] = useState<PurchaseTarget | null>(null);

  useEffect(() => {
    if (!game) return;
    setLoading(true);
    supabase
      .from("resources")
      .select("id, slug, title, tagline, description, price, image_url, builtbybit_url, clearlydev_url, tags, featured")
      .eq("game", slug)
      .order("sort_order", { ascending: true })
      .then(({ data }) => {
        setResources(data ?? []);
        setLoading(false);
      });
  }, [slug, game]);

  const seoJsonLd = useMemo(() => {
    if (!game) return undefined;
    return {
      "@context": "https://schema.org",
      "@type": "ItemList",
      itemListElement: resources.map((r, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "Product",
          name: r.title,
          description: r.tagline,
          offers: r.price
            ? { "@type": "Offer", price: r.price, priceCurrency: "USD" }
            : undefined,
        },
      })),
    };
  }, [game, resources]);

  if (!game) {
    return (
      <div className="min-h-screen flex flex-col">
        <Seo title="Coming Soon · HxD Studios" description="This game's resource hub is coming soon." />
        <Navbar />
        <main className="flex-1 container py-32 text-center">
          <p className="font-mono text-xs uppercase text-primary tracking-wider mb-2">// Coming Soon</p>
          <h1 className="font-display font-bold text-4xl md:text-5xl">This hub is brewing.</h1>
          <p className="mt-4 text-muted-foreground">We're not shipping resources for "{slug}" just yet.</p>
          <Button asChild variant="outline-glow" className="mt-8">
            <Link to="/games"><ArrowLeft className="h-4 w-4" /> Back to games</Link>
          </Button>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Seo
        title={`${game.name} Resources · HxD Studios`}
        description={`Premium ${game.name} plugins and systems by HxD Studios — ${game.intro}`}
        jsonLd={seoJsonLd}
      />
      <Navbar />
      <main className="flex-1">
        <section className="container pt-16 pb-8">
          <Link to="/games" className="text-xs font-mono text-muted-foreground hover:text-primary inline-flex items-center gap-1.5">
            <ArrowLeft className="h-3 w-3" /> All games
          </Link>
          <p className="font-mono text-xs uppercase text-primary tracking-wider mt-6 mb-2">// {game.name}</p>
          <h1 className="font-display font-bold text-4xl md:text-5xl tracking-tight">
            {game.name} <span className="text-gradient">Resources</span>
          </h1>
          <p className="mt-4 text-muted-foreground max-w-2xl">{game.intro}</p>
        </section>

        <section className="container pb-24">
          {loading ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="rounded-xl border border-border/60 bg-card h-64 animate-pulse" />
              ))}
            </div>
          ) : resources.length === 0 ? (
            <p className="text-muted-foreground font-mono text-sm">No resources yet — check back soon.</p>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {resources.map((r) => (
                <article
                  key={r.id}
                  className="group rounded-xl border border-border/60 bg-card p-6 flex flex-col hover:border-primary/50 transition-colors"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {r.tags.slice(0, 3).map((t) => (
                        <span key={t} className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground border border-border/60 rounded px-1.5 py-0.5">
                          {t}
                        </span>
                      ))}
                    </div>
                    {r.featured && (
                      <span className="flex items-center gap-1 text-primary font-mono text-[10px] uppercase">
                        <Star className="h-3 w-3 fill-current" /> Featured
                      </span>
                    )}
                  </div>
                  <h3 className="mt-4 font-display font-semibold text-xl">{r.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground flex-1">{r.tagline}</p>

                  <div className="mt-6 flex items-center justify-between">
                    <span className="font-mono text-sm">
                      {r.price ? <><span className="text-primary">${r.price}</span> <span className="text-muted-foreground">USD</span></> : <span className="text-muted-foreground">Custom</span>}
                    </span>
                    <Button
                      variant="purchase"
                      size="sm"
                      onClick={() =>
                        setTarget({
                          title: r.title,
                          builtbybit_url: r.builtbybit_url,
                          clearlydev_url: r.clearlydev_url,
                        })
                      }
                    >
                      [ Purchase ]
                    </Button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
      <Footer />
      <PurchaseModal target={target} onClose={() => setTarget(null)} />
    </div>
  );
};

export default GameDetail;
