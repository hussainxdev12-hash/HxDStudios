import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroBg from "@/assets/hero-bg.jpg";

export const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-hero">
      <div className="absolute inset-0 grid-pattern opacity-60" aria-hidden />
      <img
        src={heroBg}
        alt=""
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover opacity-30 mix-blend-screen pointer-events-none"
      />
      <div
        className="absolute -top-40 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-primary/20 blur-3xl animate-pulse-glow"
        aria-hidden
      />

      <div className="container relative py-24 md:py-36">
        <div className="max-w-3xl mx-auto text-center animate-fade-up">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-4 py-1.5 text-xs font-mono text-primary mb-8">
            <Sparkles className="h-3 w-3" />
            <span>HxD Studios · Est. by HussainXDev</span>
          </div>

          <h1 className="font-display font-bold text-5xl md:text-7xl tracking-tight leading-[1.05]">
            Code that ships.
            <br />
            <span className="text-gradient">Studios that scale.</span>
          </h1>

          <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
            HxD Studios builds premium plugins, dashboards, and custom systems trusted on
            <span className="font-mono text-foreground"> BuiltByBit</span> and
            <span className="font-mono text-foreground"> ClearlyDev</span>.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button asChild variant="hero" size="xl">
              <Link to="/games/minecraft">
                Browse Resources <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline-glow" size="xl">
              <Link to="/portfolio">View Portfolio</Link>
            </Button>
          </div>

          <div className="mt-14 grid grid-cols-3 gap-4 max-w-xl mx-auto">
            {[
              { v: "120+", l: "Builds shipped" },
              { v: "4.9★", l: "Avg. rating" },
              { v: "24h", l: "Avg. response" },
            ].map((s) => (
              <div key={s.l} className="rounded-lg border border-border/60 bg-card/40 backdrop-blur px-4 py-4">
                <div className="font-mono text-2xl font-bold text-primary">{s.v}</div>
                <div className="text-xs text-muted-foreground mt-1">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
