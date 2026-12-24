import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { SectionTitleArea } from "@/components/ui/SectionTitleArea";
import { Accordion } from "@/components/ui/Accordion";
import { CounterStat } from "@/components/ui/CounterStat";
import { VideoButton } from "@/components/ui/VideoButton";
import { RotatingTextBadge } from "@/components/ui/RotatingTextBadge";
import { site } from "@/content/site";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { ArrowsDemo } from "./ClientDemos";

export const metadata: Metadata = {
  title: "Styleguide",
  robots: { index: false, follow: false },
};

const swatches = [
  { name: "--theme", className: "bg-theme" },
  { name: "--theme-strong", className: "bg-theme-strong" },
  { name: "--header", className: "bg-ink" },
  { name: "--text", className: "bg-text" },
  { name: "--bg", className: "bg-bg" },
  { name: "--bg2", className: "bg-bg2" },
  { name: "--white", className: "bg-surface" },
];

export default function StyleguidePage() {
  // Internal design reference — never serve it on the live site.
  if (process.env.NODE_ENV === "production") notFound();
  return (
    <>
      <Breadcrumb title="Styleguide" trail={[{ label: "Styleguide", href: "/styleguide" }]} />
      <div className="container-site space-y-16 section-padding">
        <section aria-labelledby="sg-colors" className="space-y-6">
          <h2 id="sg-colors">Colors</h2>
          <ul className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {swatches.map((s) => (
              <li key={s.name} className="rounded-md bg-surface p-3 shadow-card">
                <div className={`${s.className} h-20 rounded-sm border border-line-light`} />
                <code className="mt-2 block text-sm">{s.name}</code>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="sg-type" className="space-y-6">
          <h2 id="sg-type">Typography</h2>
          <p className="font-heading text-4xl font-semibold text-header">
            H1 sample (see page title)
          </p>
          <h2>H2 Transforming ideas into scalable solutions.</h2>
          <h3>H3 Smart tech solutions</h3>
          <h4>H4 Heading four</h4>
          <h5>H5 Heading five</h5>
          <h6>H6 Heading six</h6>
          <p className="max-w-2xl">
            Body text in Inter 16/28. Businesses thrive in a changing digital world. With over a
            decade of systems that drive growth and efficiency.
          </p>
        </section>

        <section aria-labelledby="sg-buttons" className="space-y-6">
          <h2 id="sg-buttons">Buttons</h2>
          <div className="flex flex-wrap items-center gap-5">
            <Button href="/contact">Get started now</Button>
            <Button href="/contact" variant="secondary">
              Let&apos;s talk
            </Button>
            <Button variant="light">Learn more</Button>
            <Button variant="link" href="/services">
              Link button
            </Button>
          </div>
          <div className="flex flex-wrap items-center gap-5 rounded-md bg-dark-glow p-8">
            <Button href="/contact">Primary on dark</Button>
            <Button href="/contact" variant="glass">
              Glass on dark
            </Button>
            <ArrowsDemo />
          </div>
        </section>

        <section aria-labelledby="sg-titles" className="space-y-10">
          <h2 id="sg-titles">Section titles</h2>
          <div className="flex flex-wrap gap-4">
            <Eyebrow>White eyebrow</Eyebrow>
            <Eyebrow tone="bg">Bg eyebrow</Eyebrow>
            <span className="rounded-pill bg-ink p-2">
              <Eyebrow tone="glass">Glass eyebrow</Eyebrow>
            </span>
          </div>
          <SectionTitle
            eyebrow="About our company"
            title="Transforming ideas into"
            muted="scalable solutions."
          />
          <SectionTitle
            eyebrow="Client testimonials"
            title="Client experiences inspire business trust."
            align="center"
          />
          <SectionTitleArea
            title={<SectionTitle eyebrow="Explore our services" title="Title area with arrows" />}
            aside={
              <>
                <p className="max-w-xs">Businesses thrive in a changing digital world.</p>
                <ArrowsDemo />
              </>
            }
          />
        </section>

        <section aria-labelledby="sg-misc" className="space-y-10">
          <h2 id="sg-misc">Counter, video, accordion</h2>
          <div className="flex flex-wrap items-center gap-12">
            <CounterStat value={30} suffix="+" label="Years of experience" />
            <div className="rounded-md bg-dark-glow p-8">
              <RotatingTextBadge
                text={`${site.name} • Digital marketing • ${site.name} • Digital marketing •`}
              >
                <VideoButton videoUrl={site.heroVideoUrl} />
              </RotatingTextBadge>
            </div>
          </div>
          <Accordion
            className="max-w-3xl"
            items={[
              { question: "What services do you provide?", answer: "Placeholder answer one." },
              {
                question: "Why does my business need IT support?",
                answer: "Placeholder answer two.",
              },
            ]}
          />
        </section>
      </div>
    </>
  );
}
