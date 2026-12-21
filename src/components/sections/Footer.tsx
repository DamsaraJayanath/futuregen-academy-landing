import { links, type Content } from "@/data/content";

type Props = {
  t: Content["footer"];
};

export default function Footer({ t }: Props) {
  const officialLinks = [
    { label: "YMBA FutureGen", href: links.website },
    { label: "Facebook", href: links.facebook },
    { label: "YouTube", href: links.youtube },
    { label: "WhatsApp", href: links.whatsapp },
  ].filter((link) => link.href.startsWith("https://"));

  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-10 text-center">
        <p className="text-lg font-bold">YMBA FutureGen</p>

        {officialLinks.length > 0 && (
          <ul className="flex flex-wrap justify-center gap-5">
            {officialLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold active:opacity-80"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        )}

        {/* TODO: add the official contact email or phone number */}
        <p className="max-w-xl text-sm text-white/80">{t.disclaimer}</p>
        <p className="text-sm text-white/80">{t.rights}</p>
      </div>
    </footer>
  );
}