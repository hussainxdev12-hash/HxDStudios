import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { MessagesSquare, Send, Mail, Youtube } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";

const SOCIAL_LINKS = {
  discord: "https://discord.gg/YOUR_INVITE_HERE", // TODO: replace with HxD Discord invite
  email: "mailto:your@email.com",                  // TODO: replace with your contact email
  youtube: "https://youtube.com/@YOUR_CHANNEL",    // TODO: replace with your YouTube channel
};

export const ContactSection = () => {
  const [params] = useSearchParams();
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    discord_handle: "",
    project_type: params.get("type") === "custom" ? "Custom Build" : "",
    budget: "",
    message: "",
  });

  const update = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const { error } = await supabase.from("contact_submissions").insert({
      name: form.name.trim(),
      email: form.email.trim(),
      discord_handle: form.discord_handle.trim() || null,
      project_type: form.project_type.trim() || null,
      budget: form.budget.trim() || null,
      message: form.message.trim(),
    });
    setSubmitting(false);
    if (error) {
      toast({
        title: "Couldn't send",
        description: error.message,
        variant: "destructive",
      });
      return;
    }
    toast({ title: "Message sent", description: "We'll reply within 24 hours." });
    setForm({ name: "", email: "", discord_handle: "", project_type: "", budget: "", message: "" });
  };

  return (
    <section id="contact" className="container py-24">
      <div className="grid lg:grid-cols-2 gap-12 items-start">
        <div>
          <span className="section-eyebrow">Contact</span>
          <h2 className="section-title text-4xl md:text-6xl mt-5">
            Let's build something <span className="accent">that ships</span>.
          </h2>
          <p className="mt-6 text-muted-foreground max-w-md">
            Custom plugins, dashboards, Discord bots, full server architecture — tell us what you need.
            Average reply time is under 24 hours.
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-1 max-w-md">
            <a
              href={SOCIAL_LINKS.discord}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 rounded-lg border border-primary/30 bg-primary/5 px-5 py-4 hover:border-primary hover:bg-primary/10 hover:shadow-glow transition-all"
            >
              <span className="grid h-10 w-10 place-items-center rounded-md bg-primary/10 border border-primary/30 text-primary shrink-0">
                <MessagesSquare className="h-5 w-5" />
              </span>
              <div className="text-left flex-1 min-w-0">
                <div className="font-display font-semibold text-sm">Discord Server</div>
                <div className="font-mono text-xs text-muted-foreground truncate">Join the studio community →</div>
              </div>
            </a>

            <a
              href={SOCIAL_LINKS.email}
              className="group flex items-center gap-3 rounded-lg border border-border/60 bg-card/60 px-5 py-4 hover:border-primary/60 hover:bg-primary/5 hover:shadow-glow transition-all"
            >
              <span className="grid h-10 w-10 place-items-center rounded-md bg-primary/10 border border-primary/30 text-primary shrink-0">
                <Mail className="h-5 w-5" />
              </span>
              <div className="text-left flex-1 min-w-0">
                <div className="font-display font-semibold text-sm">Email</div>
                <div className="font-mono text-xs text-muted-foreground truncate">Drop us a direct line →</div>
              </div>
            </a>

            <a
              href={SOCIAL_LINKS.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 rounded-lg border border-border/60 bg-card/60 px-5 py-4 hover:border-primary/60 hover:bg-primary/5 hover:shadow-glow transition-all"
            >
              <span className="grid h-10 w-10 place-items-center rounded-md bg-primary/10 border border-primary/30 text-primary shrink-0">
                <Youtube className="h-5 w-5" />
              </span>
              <div className="text-left flex-1 min-w-0">
                <div className="font-display font-semibold text-sm">YouTube</div>
                <div className="font-mono text-xs text-muted-foreground truncate">Watch builds & tutorials →</div>
              </div>
            </a>
          </div>
        </div>

        <form
          onSubmit={onSubmit}
          className="rounded-xl border border-border/60 bg-card p-6 md:p-8 space-y-4"
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="name">Name</Label>
              <Input id="name" required value={form.name} onChange={update("name")} className="mt-1.5" />
            </div>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" required value={form.email} onChange={update("email")} className="mt-1.5" />
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="project_type">Project type</Label>
              <Input
                id="project_type"
                placeholder="Plugin, Bot, Dashboard…"
                value={form.project_type}
                onChange={update("project_type")}
                className="mt-1.5"
              />
            </div>
            <div>
              <Label htmlFor="budget">Budget (USD)</Label>
              <Input
                id="budget"
                placeholder="e.g. $500 – $2,000"
                value={form.budget}
                onChange={update("budget")}
                className="mt-1.5"
              />
            </div>
          </div>
          <div>
            <Label htmlFor="discord_handle">Discord handle (optional)</Label>
            <Input
              id="discord_handle"
              placeholder="@yourname"
              value={form.discord_handle}
              onChange={update("discord_handle")}
              className="mt-1.5"
            />
          </div>
          <div>
            <Label htmlFor="message">Project details</Label>
            <Textarea
              id="message"
              required
              rows={5}
              minLength={10}
              value={form.message}
              onChange={update("message")}
              className="mt-1.5"
              placeholder="Tell us what you're building, scope, deadlines…"
            />
          </div>
          <Button type="submit" variant="hero" size="lg" disabled={submitting} className="w-full">
            {submitting ? "Sending…" : (
              <>
                Send message <Send className="h-4 w-4" />
              </>
            )}
          </Button>
        </form>
      </div>
    </section>
  );
};
