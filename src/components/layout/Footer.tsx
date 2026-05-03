import { Link } from "react-router-dom";

export const Footer = () => (
  <footer className="border-t border-border/40 mt-24">
    <div className="container py-12 grid gap-10 md:grid-cols-4">
      <div className="md:col-span-2">
        <Link to="/" className="inline-flex items-center">
          <span className="font-display font-bold text-2xl tracking-tight">
            HxD<span className="text-primary"> Studios</span>
          </span>
        </Link>
        <p className="mt-4 text-sm text-muted-foreground max-w-sm">
          Premium development studio led by HussainXDev. Plugins, dashboards, and custom builds engineered for scale.
        </p>
      </div>
      <div>
        <h4 className="font-mono text-xs uppercase text-muted-foreground tracking-wider mb-4">Studio</h4>
        <ul className="space-y-2 text-sm">
          <li><Link to="/portfolio" className="hover:text-primary">Portfolio</Link></li>
          <li><Link to="/reviews" className="hover:text-primary">Reviews</Link></li>
          <li><Link to="/about" className="hover:text-primary">About</Link></li>
        </ul>
      </div>
      <div>
        <h4 className="font-mono text-xs uppercase text-muted-foreground tracking-wider mb-4">Marketplaces</h4>
        <ul className="space-y-2 text-sm">
          <li><a href="https://builtbybit.com" target="_blank" rel="noreferrer" className="hover:text-primary">BuiltByBit</a></li>
          <li><a href="https://clearlydev.com" target="_blank" rel="noreferrer" className="hover:text-primary">ClearlyDev</a></li>
          <li><Link to="/contact" className="hover:text-primary">Custom Order</Link></li>
        </ul>
      </div>
    </div>
    <div className="border-t border-border/40">
      <div className="container py-6 flex flex-col md:flex-row justify-between text-xs text-muted-foreground gap-2">
        <span className="font-mono">© {new Date().getFullYear()} HxD Studios — Built by HussainXDev</span>
        <span className="font-mono">v1.0.0 · status: <span className="text-primary">online</span></span>
      </div>
    </div>
  </footer>
);
