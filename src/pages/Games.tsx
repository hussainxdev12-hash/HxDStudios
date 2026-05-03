import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { GameCard } from "@/components/games/GameCard";
import { Seo } from "@/components/seo/Seo";

const games = [
  { slug: "minecraft", name: "Minecraft", status: "active" as const, description: "Plugins, engines, anti-cheat, and full server systems for Spigot/Paper." },
  { slug: "roblox", name: "Roblox", status: "soon" as const, description: "Lua experiences and DataStore-backed economies — coming soon." },
  { slug: "fivem", name: "FiveM", status: "soon" as const, description: "Custom resources and roleplay frameworks for FiveM servers." },
  { slug: "discord", name: "Discord Bots", status: "soon" as const, description: "Verification, moderation, and economy bots — page coming soon." },
];

const Games = () => (
  <div className="min-h-screen flex flex-col">
    <Seo
      title="Games · HxD Studios"
      description="Browse HxD Studios' game development resources — Minecraft plugins live now, Roblox, FiveM, and Discord bots coming soon."
    />
    <Navbar />
    <main className="flex-1 container py-16">
      <p className="font-mono text-xs uppercase text-primary tracking-wider mb-2">// Games</p>
      <h1 className="font-display font-bold text-4xl md:text-5xl tracking-tight">
        Pick your <span className="text-gradient">platform</span>.
      </h1>
      <p className="mt-4 text-muted-foreground max-w-2xl">
        Each platform gets dedicated resources, support, and documentation. More games are spinning up.
      </p>

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {games.map((g) => <GameCard key={g.slug} {...g} />)}
      </div>
    </main>
    <Footer />
  </div>
);

export default Games;
