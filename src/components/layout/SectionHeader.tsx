type Props = {
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: string;
};

export const SectionHeader = ({ eyebrow, title, subtitle }: Props) => (
  <div className="text-center max-w-2xl mx-auto mb-14 animate-fade-up">
    <span className="section-eyebrow">{eyebrow}</span>
    <h2 className="section-title text-4xl md:text-6xl mt-5">{title}</h2>
    <div className="section-divider" />
    {subtitle && (
      <p className="mt-5 text-base md:text-lg text-muted-foreground">{subtitle}</p>
    )}
  </div>
);
