import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";
import { site } from "@/data/site";

export function CTASection() {
  return (
    <section className="px-6 py-24 lg:px-8">
      <Reveal>
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-royal/40 via-navy to-electric/20 px-8 py-16 text-center sm:px-16">
          <div className="pointer-events-none absolute -top-20 right-10 h-64 w-64 rounded-full bg-gold/20 blur-[100px]" />
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Ready to build something worth showing?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-ink-muted">
            Book a free consultation and we&apos;ll scope your project within
            24 hours &mdash; no obligation, no generic templates.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button href="/contact" size="lg">
              Book Free Consultation
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button href={`https://wa.me/91${site.whatsapp}`} variant="secondary" size="lg">
              Chat on WhatsApp
            </Button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
