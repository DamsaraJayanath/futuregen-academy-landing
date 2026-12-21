import { links, price, type Content } from "@/data/content";

type Props = {
  t: Content["register"];
};

// Accept only complete HTTPS links
const isHttps = (value: string) => value.startsWith("https://");

export default function RegistrationCta({ t }: Props) {
  const buttons = [
    {
      label: t.nasio,
      href: links.nasio,
      style: "bg-gold text-navy",
      hover: "hover:bg-yellow-300",
    },
    {
      label: t.whatsapp,
      href: links.whatsapp,
      style: "border-2 border-navy text-navy",
      hover: "hover:bg-navy hover:text-white",
    },
  ];

  const hasMissingDetails =
    !price || buttons.some((button) => !isHttps(button.href));

  return (
    <section id="register" className="bg-cream">
      <div className="mx-auto max-w-xl px-4 py-12 lg:py-20">
        <div className="rounded-2xl border border-navy/10 bg-white p-6 text-center shadow-md sm:p-8">
          <h2 className="text-2xl font-bold text-navy sm:text-3xl">{t.title}</h2>
          <p className="mt-3">{t.text}</p>
          {price && <p className="mt-4 text-3xl font-bold text-navy">{price}</p>}

          <div className="mt-6 flex flex-col gap-3">
            {buttons.map((button) =>
              isHttps(button.href) ? (
                <a
                  key={button.label}
                  href={button.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`rounded-full px-6 py-3 font-bold transition-colors active:opacity-80 ${button.style} ${button.hover}`}
                >
                  {button.label}
                </a>
              ) : (
                <span
                  key={button.label}
                  aria-disabled="true"
                  className={`cursor-not-allowed rounded-full px-6 py-3 font-bold opacity-50 ${button.style}`}
                >
                  {button.label}
                </span>
              )
            )}
          </div>

          {hasMissingDetails && <p className="mt-4 text-sm">{t.soon}</p>}
        </div>
      </div>
    </section>
  );
}