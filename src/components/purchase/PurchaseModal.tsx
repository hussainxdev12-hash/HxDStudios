import { Dialog, DialogContent, DialogClose } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, MessagesSquare, X } from "lucide-react";
import { Link } from "react-router-dom";

export type PurchaseTarget = {
  title: string;
  builtbybit_url?: string | null;
  clearlydev_url?: string | null;
};

type Props = {
  target: PurchaseTarget | null;
  onClose: () => void;
};

const Route = ({
  label,
  desc,
  href,
  badge,
  internal,
}: {
  label: string;
  desc: string;
  href: string;
  badge: string;
  internal?: boolean;
}) => {
  const className =
    "group flex items-start justify-between gap-4 rounded-md border border-border/60 bg-card/50 p-4 hover:border-primary/60 hover:bg-primary/5 transition-colors";
  const inner = (
    <>
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <span className="font-display font-semibold text-sm">{label}</span>
          <span className="font-mono text-[10px] uppercase tracking-wider text-primary border border-primary/30 rounded px-1.5 py-0.5">
            {badge}
          </span>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">{desc}</p>
      </div>
      <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors shrink-0 mt-1" />
    </>
  );
  if (internal) {
    return (
      <Link to={href} className={className}>
        {inner}
      </Link>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {inner}
    </a>
  );
};

export const PurchaseModal = ({ target, onClose }: Props) => {
  return (
    <Dialog open={!!target} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="dialog-pop max-w-lg border-primary/20 bg-background/95 backdrop-blur-xl p-0 gap-0 [&>button]:hidden shadow-glow">
        {target && (
          <>
            <header className="flex items-start justify-between gap-4 border-b border-border/60 px-6 py-4">
              <div className="min-w-0">
                <span className="section-eyebrow">Purchase</span>
                <h3 className="mt-2 font-display font-semibold text-lg truncate">{target.title}</h3>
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

            <div className="p-6 space-y-3">
              <p className="text-sm text-muted-foreground mb-4">
                Choose where you'd like to buy or commission this resource.
              </p>

              {target.builtbybit_url && (
                <Route
                  label="Buy on BuiltByBit"
                  desc="Instant download + lifetime updates."
                  href={target.builtbybit_url}
                  badge="Marketplace"
                />
              )}
              {target.clearlydev_url && (
                <Route
                  label="Buy on ClearlyDev"
                  desc="Alternative marketplace with verified reviews."
                  href={target.clearlydev_url}
                  badge="Marketplace"
                />
              )}
              <Route
                label="Custom Order"
                desc="Need a tailored version? Request a custom build."
                href="/contact?type=custom"
                badge="Custom"
                internal
              />

              <a
                href="https://discord.gg/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex items-center justify-center gap-2 text-xs font-mono text-muted-foreground hover:text-primary transition-colors pt-3 border-t border-border/40"
              >
                <MessagesSquare className="h-3.5 w-3.5" />
                Or chat with us on Discord first
              </a>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
};
