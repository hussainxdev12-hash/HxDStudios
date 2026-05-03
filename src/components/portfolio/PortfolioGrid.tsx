import { useState } from "react";
import { Dialog, DialogContent, DialogClose } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ArrowRight, X } from "lucide-react";
import { SectionHeader } from "@/components/layout/SectionHeader";
import p1 from "@/assets/portfolio-1.jpg";
import p2 from "@/assets/portfolio-2.jpg";
import p3 from "@/assets/portfolio-3.jpg";

type Project = {
  skill: string;
  tag: string;
  title: string;
  summary: string;
  description: string;
  gallery: { src: string; alt: string }[];
};

const projects: Project[] = [
  {
    skill: "High-Performance Claim System",
    tag: "Java / Spigot API",
    title: "AdvancedSkyblock Engine",
    summary: "Async chunk-based claim engine handling 500+ concurrent islands with zero TPS drop.",
    description:
      "Built from scratch for a network averaging 1,200 players. I rewrote the legacy claim lookup with an R-tree spatial index and moved island generation off-thread. The result: instant /is create, no lag spikes during raids, and a clean event API other devs on the team can extend without touching core logic.",
    gallery: [
      { src: p1, alt: "Skyblock island overview in-game" },
      { src: p2, alt: "Admin dashboard for island management" },
    ],
  },
  {
    skill: "Real-time Analytics Architecture",
    tag: "React / Supabase / WebSockets",
    title: "Studio Seller Dashboard",
    summary: "Live revenue, download, and review tracking for marketplace authors.",
    description:
      "A dashboard I built for plugin sellers tired of refreshing BuiltByBit every 5 minutes. Pulls data through a thin edge-function layer, pushes updates over WebSockets, and renders charts that actually load fast on mobile. Used daily by a handful of devs in my circle.",
    gallery: [
      { src: p2, alt: "Analytics dashboard with revenue charts" },
      { src: p3, alt: "Mobile view of the dashboard" },
    ],
  },
  {
    skill: "Discord Moderation System",
    tag: "Discord.js / Node / PostgreSQL",
    title: "GuardianBot",
    summary: "Verification, anti-raid, and moderation suite trusted by 200+ communities.",
    description:
      "GuardianBot started as a weekend project to stop raid waves on a friend's server. It now runs in 200+ guilds with a captcha-based verification flow, automatic raid detection, and a clean modlog that admins actually read. Everything is configurable through slash commands — no dashboard required.",
    gallery: [
      { src: p3, alt: "GuardianBot verification embed in Discord" },
      { src: p1, alt: "Modlog channel example" },
    ],
  },
];

export const PortfolioGrid = () => {
  const [active, setActive] = useState<Project | null>(null);

  return (
    <section id="portfolio" className="container py-24">
      <SectionHeader
        eyebrow="Portfolio"
        title={<>Skills, <span className="accent">shipped.</span></>}
        subtitle="Each entry is a real problem I solved — categorized by the skill, not the screenshot."
      />


      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <article
            key={p.title}
            style={{ animationDelay: `${i * 80}ms` }}
            className="group relative flex flex-col rounded-xl border border-border/60 bg-card p-6 transition-all duration-300 hover:border-primary/60 hover:-translate-y-1 hover:shadow-glow animate-fade-up overflow-hidden"
          >
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden />
            <span className="font-mono text-[11px] uppercase tracking-wider text-primary">{p.tag}</span>
            <h3 className="mt-3 font-display font-semibold text-xl leading-tight">{p.skill}</h3>
            <p className="mt-3 text-sm text-muted-foreground flex-1">{p.summary}</p>

            <Button
              variant="purchase"
              size="sm"
              className="mt-6 w-full justify-between btn-shine"
              onClick={() => setActive(p)}
            >
              <span>[ Check Work ]</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </Button>
          </article>
        ))}
      </div>

      <Dialog open={!!active} onOpenChange={(open) => !open && setActive(null)}>
        <DialogContent className="dialog-pop max-w-3xl border-primary/20 bg-background/95 backdrop-blur-xl p-0 gap-0 [&>button]:hidden shadow-glow">
          {active && (
            <>
              <header className="flex items-start justify-between gap-4 border-b border-border/60 px-6 py-4">
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-primary truncate">
                    {active.tag}
                  </p>
                  <h3 className="mt-1 font-display font-semibold text-lg md:text-xl truncate">
                    {active.skill}
                  </h3>
                </div>
                <DialogClose asChild>
                  <button
                    className="font-mono text-xs text-muted-foreground hover:text-primary border border-border/60 hover:border-primary/60 rounded px-2.5 py-1.5 flex items-center gap-1.5 shrink-0 transition-colors"
                    aria-label="Close"
                  >
                    <X className="h-3 w-3" />
                    <span className="hidden sm:inline">ESC</span>
                    <span className="sm:hidden">Close</span>
                  </button>
                </DialogClose>
              </header>

              <div className="max-h-[70vh] overflow-y-auto">
                <div className="grid gap-3 p-4 sm:grid-cols-2">
                  {active.gallery.map((g) => (
                    <div key={g.src} className="overflow-hidden rounded-md border border-border/60 bg-muted">
                      <img
                        src={g.src}
                        alt={g.alt}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  ))}
                </div>

                <div className="px-6 pb-6 pt-2">
                  <h4 className="font-display font-semibold text-base mb-2">{active.title}</h4>
                  <p className="text-sm leading-relaxed text-muted-foreground whitespace-pre-line">
                    {active.description}
                  </p>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};
