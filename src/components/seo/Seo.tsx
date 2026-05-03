import { useEffect } from "react";

type Props = {
  title: string;
  description: string;
  canonical?: string;
  jsonLd?: object;
};

const upsertMeta = (name: string, content: string, attr: "name" | "property" = "name") => {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${name}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, name);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
};

const upsertCanonical = (href: string) => {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.rel = "canonical";
    document.head.appendChild(el);
  }
  el.href = href;
};

export const Seo = ({ title, description, canonical, jsonLd }: Props) => {
  useEffect(() => {
    document.title = title.length > 60 ? title.slice(0, 57) + "..." : title;
    upsertMeta("description", description.slice(0, 160));
    upsertMeta("og:title", title, "property");
    upsertMeta("og:description", description.slice(0, 160), "property");
    upsertMeta("og:type", "website", "property");
    upsertMeta("twitter:card", "summary_large_image");
    upsertMeta("twitter:title", title);
    upsertMeta("twitter:description", description.slice(0, 160));

    const url = canonical ?? window.location.origin + window.location.pathname;
    upsertCanonical(url);
    upsertMeta("og:url", url, "property");

    let ld: HTMLScriptElement | null = document.head.querySelector('script[data-seo-jsonld="true"]');
    if (jsonLd) {
      if (!ld) {
        ld = document.createElement("script");
        ld.type = "application/ld+json";
        ld.setAttribute("data-seo-jsonld", "true");
        document.head.appendChild(ld);
      }
      ld.textContent = JSON.stringify(jsonLd);
    } else if (ld) {
      ld.remove();
    }
  }, [title, description, canonical, jsonLd]);

  return null;
};
