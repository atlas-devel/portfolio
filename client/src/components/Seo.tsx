import { useEffect } from "react";
import { SITE_URL } from "../utils/seo";

interface SeoProps {
  title: string;
  description?: string;
  path?: string;
  noindex?: boolean;
}

const INDEXABLE_ROBOTS =
  "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

const ensureMeta = (attribute: "name" | "property", key: string, content: string) => {
  let tag = document.head.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`,
  );
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
};

const ensureCanonical = (href: string) => {
  let tag = document.head.querySelector<HTMLLinkElement>(
    'link[rel="canonical"]',
  );
  if (!tag) {
    tag = document.createElement("link");
    tag.setAttribute("rel", "canonical");
    document.head.appendChild(tag);
  }
  tag.setAttribute("href", href);
};

const Seo = ({
  title,
  description,
  path = "/",
  noindex = false,
}: SeoProps) => {
  useEffect(() => {
    const url = `${SITE_URL}${path}`;

    document.title = title;
    ensureMeta("name", "robots", noindex ? "noindex, nofollow" : INDEXABLE_ROBOTS);
    ensureMeta("property", "og:title", title);
    ensureMeta("property", "og:url", url);
    ensureMeta("name", "twitter:title", title);

    if (description) {
      ensureMeta("name", "description", description);
      ensureMeta("property", "og:description", description);
      ensureMeta("name", "twitter:description", description);
    }

    if (noindex) {
      document.head.querySelector('link[rel="canonical"]')?.remove();
    } else {
      ensureCanonical(url);
    }
  }, [title, description, path, noindex]);

  return null;
};

export default Seo;
