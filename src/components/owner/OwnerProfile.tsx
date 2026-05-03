import { Code2, ShieldCheck, Zap } from "lucide-react";
import logo from "@/assets/hxd-logo.jpeg";

const traits = [
  { icon: Code2, label: "Full-stack engineering across Java, TypeScript, and Rust." },
  { icon: ShieldCheck, label: "Security-first architecture, audited for production loads." },
  { icon: Zap, label: "Ships fast — typical custom builds delivered in under 14 days." },
];

export const OwnerProfile = () => (
  <section className="relative border-y border-border/40 bg-card/40">
    <div className="container py-24 grid gap-12 lg:grid-cols-[auto_1fr] items-center">
      <div className="relative mx-auto lg:mx-0">
        <div className="absolute inset-0 bg-gradient-primary blur-3xl opacity-50 rounded-full animate-pulse-glow" aria-hidden />
        <div className="relative h-64 w-64 md:h-80 md:w-80 rounded-2xl border border-primary/30 shadow-elevated bg-background overflow-hidden grid place-items-center">
          <div className="absolute inset-0 grid-pattern opacity-40" aria-hidden />
          <img
            src={logo}
            alt="HxD Studios logo"
            loading="lazy"
            width={320}
            height={320}
            className="relative h-full w-full object-contain p-6 mix-blend-screen animate-float"
          />
        </div>
      </div>

      <div className="max-w-2xl">
        <span className="section-eyebrow mb-4">Technical Lead</span>
        <h2 className="section-title text-4xl md:text-5xl mt-4"><span className="accent">HussainXDev</span></h2>
        <p className="mt-4 text-lg text-muted-foreground">
          Founder of HxD Studios. Engineer-operator behind every ship — from architecture decisions
          to the final commit. Obsessed with clean code and outcomes that compound.
        </p>

        <ul className="mt-8 space-y-4">
          {traits.map((t) => (
            <li key={t.label} className="flex items-start gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-md bg-primary/10 border border-primary/30 text-primary shrink-0">
                <t.icon className="h-4 w-4" />
              </span>
              <span className="text-sm md:text-base text-foreground/90 mt-1">{t.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);
