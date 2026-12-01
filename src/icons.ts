import * as si from "simple-icons";
import * as lucide from "lucide-static";

export type Brand = { slug: string; title: string; hex: string; path: string };

const linkedin: Brand = {
  slug: "linkedin",
  title: "LinkedIn",
  hex: "0A66C2",
  path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
};

export function brand(slug: string): Brand {
  if (slug === "linkedin") return linkedin;
  const key = "si" + slug.charAt(0).toUpperCase() + slug.slice(1);
  const icon = (si as unknown as Record<string, { title: string; hex: string; path: string } | undefined>)[key];
  if (!icon) throw new Error(`simple-icons has no ${slug}`);
  return { slug, title: icon.title, hex: icon.hex, path: icon.path };
}

export function ui(name: string, size = 24): string {
  const svg = (lucide as unknown as Record<string, string | undefined>)[name];
  if (!svg) throw new Error(`lucide-static has no ${name}`);
  return svg
    .replace(/\s*class="[^"]*"/, ' aria-hidden="true" class="ui-icon"')
    .replace(/width="24"/, `width="${size}"`)
    .replace(/height="24"/, `height="${size}"`);
}
