import Image from "next/image";

type Partner = {
  name: string;
  meta: string;
  description: string;
  url: string;
  urlLabel: string;
  logo: string;
  logoWidth: number;
  logoHeight: number;
  plate: "ink" | "light";
};

const PARTNERS: Partner[] = [
  {
    name: "EVIDENT",
    meta: "Hong Kong · Private markets platform",
    description:
      "A private markets investment platform serving family offices, private banks, and wealth platforms. The firm is SFC licensed and invests its own capital in every deal on its platform.",
    url: "https://www.evident.capital/",
    urlLabel: "evident.capital",
    logo: "/images/logos/evident.png",
    logoWidth: 800,
    logoHeight: 171,
    plate: "ink",
  },
  {
    name: "Bluespot Capital",
    meta: "International · Funding consultancy",
    description:
      "A funding consultancy that prepares businesses and property developers for debt and equity raises, typically USD 30 million and above, and introduces them to the right lenders and investors.",
    url: "https://www.bluespotcapital.com/",
    urlLabel: "bluespotcapital.com",
    logo: "/images/logos/bluespot-capital.png",
    logoWidth: 395,
    logoHeight: 170,
    plate: "light",
  },
  {
    name: "Chelsea Square Capital",
    meta: "London · Secondaries and private markets",
    description:
      "A direct investor in late-stage private companies, working with institutions, family offices, and private principals on secondaries, SPVs, and co-GP vehicles.",
    url: "https://chelsea-square-capital.com/",
    urlLabel: "chelsea-square-capital.com",
    logo: "/images/logos/chelsea-square-capital.png",
    logoWidth: 600,
    logoHeight: 154,
    plate: "light",
  },
];

export function Partnerships() {
  return (
    <section
      id="partnerships"
      className="py-24 border-y border-border bg-card"
      aria-label="Partnerships"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-3xl mb-14">
            <p className="text-sm tracking-[0.2em] uppercase text-muted-foreground mb-4">
              Partnerships
            </p>
            <h2 className="text-4xl md:text-5xl font-light mb-6">
              Partnered with leading investment firms
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Daniel Molloy Ltd works in partnership with a small number of
              investment firms. These are close, continuing relationships, and
              they matter to both sides.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {PARTNERS.map((partner) => {
              const ink = partner.plate === "ink";
              return (
                <div
                  key={partner.name}
                  className={
                    "flex h-full flex-col rounded-xl p-8 shadow-sm transition-shadow hover:shadow-md " +
                    (ink
                      ? "bg-[#0d0a0b] dark:border dark:border-white/10"
                      : "bg-white border border-black/5")
                  }
                >
                  <div className="flex h-14 items-center">
                    <Image
                      src={partner.logo}
                      alt={partner.name}
                      width={partner.logoWidth}
                      height={partner.logoHeight}
                      className="h-10 w-auto max-w-full object-contain object-left"
                      data-preserve-color
                    />
                  </div>
                  <p
                    className={
                      "mt-6 text-xs uppercase tracking-[0.15em] " +
                      (ink ? "text-white/50" : "text-neutral-500")
                    }
                  >
                    {partner.meta}
                  </p>
                  <p
                    className={
                      "mt-3 flex-1 text-sm leading-relaxed " +
                      (ink ? "text-white/70" : "text-neutral-600")
                    }
                  >
                    {partner.description}
                  </p>
                  <p className="mt-6">
                    <a
                      href={partner.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={
                        "text-sm underline underline-offset-4 hover:no-underline " +
                        (ink ? "text-white" : "text-neutral-900")
                      }
                    >
                      {partner.urlLabel} →
                    </a>
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
