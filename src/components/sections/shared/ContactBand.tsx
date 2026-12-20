import { MapPin, Phone } from "lucide-react";
import { site } from "@/content/site";
import { services } from "@/content/services";
import { ContactForm } from "@/components/ui/ContactForm";
import { SectionTitle } from "@/components/ui/SectionTitle";

export function ContactBand({
  eyebrow = "Contact us",
  title = "Let's talk about your project.",
}: {
  eyebrow?: string;
  title?: string;
}) {
  return (
    <section aria-labelledby="contact-band-title" className="section-inset bg-dark-glow">
      <div className="container-site grid gap-12 section-padding lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-5">
          <SectionTitle id="contact-band-title" eyebrow={eyebrow} title={title} tone="dark" />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
            {site.offices.map((office) => (
              <li
                key={office.city}
                className="rounded-sm border border-white/10 bg-white/[0.06] p-6 backdrop-blur-md"
              >
                <p className="font-heading text-xl font-semibold text-white">{office.city}</p>
                <p className="mt-3 flex items-start gap-2.5 text-white/80">
                  <MapPin aria-hidden className="mt-1 size-4 shrink-0 text-theme-ink" />
                  {office.address}
                </p>
                <p className="mt-1.5 flex items-center gap-2.5 text-white/80">
                  <Phone aria-hidden className="size-4 shrink-0 text-theme-ink" />
                  {office.phone}
                </p>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-md border border-white/10 bg-white/[0.04] p-6 sm:p-10 lg:col-span-7">
          <ContactForm
            tone="dark"
            services={services.map((s) => s.title)}
            idPrefix="band"
            type="service"
          />
        </div>
      </div>
    </section>
  );
}
