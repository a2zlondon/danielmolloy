import { Hero } from "@/components/hero";
import { HowItWorks } from "@/components/how-it-works";
import { FAQ, faqs } from "@/components/faq";
import { CTASection } from "@/components/cta-section";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { Testimonials } from "@/components/testimonials";
import { FaqPageJsonLd } from "@/components/structured-data";
import { DealConfidence } from "@/components/deal-confidence";
import { Partnerships } from "@/components/partnerships";
import { EngagementAnimation } from "@/components/engagement-animation";
import { ExperienceIncludes } from "@/components/client-logo-banner";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BOOK_CALL_URL, SITE_URL } from "@/lib/constants";
import Link from "next/link";

export const metadata = {
  alternates: { canonical: SITE_URL },
};

const services = [
  {
    title: "Technical due diligence",
    href: "/services/technical-due-diligence",
    description:
      "An independent view of the technology behind a deal, before the money is committed. AI claims included.",
    cta: "See how a review runs",
  },
  {
    title: "Technology advisory",
    href: "/services/technology-advisory",
    description:
      "Independent advice for investors, boards, and executive teams. Leadership, AI, and post-deal planning included.",
    cta: "See how the advice works",
  },
];

export default function Home() {
  return (
    <>
      <FaqPageJsonLd faqs={faqs} />
      <Nav />
      <main>
        <Hero />
        <section className="pb-16 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <EngagementAnimation />
            </div>
          </div>
        </section>
        <DealConfidence />
        <Partnerships />
        <section className="py-24 bg-card">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-light mb-8">
                One practice. Two ways to engage.
              </h2>
              <div className="grid gap-4 md:grid-cols-2">
                {services.map((service) => (
                  <Card key={service.href} className="border-0 shadow-sm h-full">
                    <CardContent className="p-6 h-full flex flex-col">
                      <h3 className="text-xl font-medium mb-3">
                        <Link
                          href={service.href}
                          className="hover:text-foreground/80 transition-colors"
                        >
                          {service.title}
                        </Link>
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                        {service.description}
                      </p>
                      <p className="mt-4">
                        <Link
                          href={service.href}
                          className="text-sm underline underline-offset-4 hover:no-underline"
                        >
                          {service.cta}
                        </Link>
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
              <p className="text-muted-foreground mt-10 text-center">
                Not sure which fits? Book a call and bring the decision.
              </p>
              <div className="flex justify-center mt-4">
                <Button size="lg" asChild>
                  <a href={BOOK_CALL_URL}>Book a call</a>
                </Button>
              </div>
            </div>
          </div>
        </section>
        <section
          id="who-we-work-with"
          className="py-24 bg-background"
        >
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-light mb-6">
                Who Daniel works with
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl">
                Investors first. Venture capital partners, family offices,
                private equity, and angel investors. Then the CEOs, founders,
                boards, and CTOs facing the same decisions from the other side.
                The work is the same in both directions: an independent view of
                a technology decision that is hard to reverse.
              </p>
            </div>
          </div>
        </section>
        <ExperienceIncludes />
        <Testimonials />
        <div className="bg-card pb-24 -mt-8">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-sm text-muted-foreground">
              <Link
                href="/case-studies"
                className="underline underline-offset-4 hover:no-underline"
              >
                Case studies
              </Link>{" "}
              are shared privately. Ask, and Daniel will walk you through
              relevant work under NDA.
            </p>
          </div>
        </div>
        <HowItWorks />
        <FAQ />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
