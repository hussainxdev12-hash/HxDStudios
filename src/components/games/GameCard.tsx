import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  slug: string;
  name: string;
  status: "active" | "soon";
  description: string;
};

export const GameCard = ({ slug, name, status, description }: Props) => {
  const isActive = status === "active";
  const Inner = (
    <div
      className={cn(
        "group relative rounded-xl border bg-card p-6 h-full flex flex-col transition-colors",
        isActive
          ? "border-primary/40 hover:border-primary hover:shadow-glow"
          : "border-border/60 opacity-70",
      )}
    >
      <div className="flex items-center justify-between mb-3">
        <span className="font-mono text-[11px] uppercase tracking-wider text-primary">// Game</span>
        <span
          className={cn(
            "font-mono text-[10px] uppercase tracking-wider rounded px-2 py-0.5 border",
            isActive
              ? "text-primary border-primary/40 bg-primary/5"
              : "text-muted-foreground border-border/60",
          )}
        >
          {isActive ? "Active" : "Coming Soon"}
        </span>
      </div>
      <h3 className="font-display font-semibold text-2xl">{name}</h3>
      <p className="mt-2 text-sm text-muted-foreground flex-1">{description}</p>
      {isActive && (
        <div className="mt-6 flex items-center text-sm font-mono text-primary group-hover:gap-3 gap-2 transition-all">
          Browse resources <ArrowRight className="h-4 w-4" />
        </div>
      )}
    </div>
  );

  return isActive ? <Link to={`/games/${slug}`}>{Inner}</Link> : <div>{Inner}</div>;
};
