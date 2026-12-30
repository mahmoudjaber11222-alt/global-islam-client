import { ArrowUpRight, BookOpen } from "lucide-react";

function isSource(value) {
  if (typeof value !== "string" || !value.startsWith("https://")) return false;
  try {
    const url = new URL(value);
    return !!url.hostname && !url.username && !url.password;
  } catch {
    return false;
  }
}

export default function Resources({ resources, ar }) {
  const links = [...new Set(Array.isArray(resources) ? resources.filter(isSource) : [])];
  if (!links.length) return null;
  return (
    <div className="gia-links">
      <h3><BookOpen size={17} />{ar ? "المصادر" : "Sources"}</h3>
      {links.map(href => (
        <a key={href} href={href} rel="noopener noreferrer" target="_blank">
          <bdi dir="ltr">{new URL(href).hostname}</bdi>
          <span dir="ltr">{new URL(href).pathname}</span>
          <ArrowUpRight className="hs-arrow" size={16} />
        </a>
      ))}
    </div>
  );
}
