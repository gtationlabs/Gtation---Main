import Link from "next/link";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Button } from "@/components/ui/Button";

export function NotFoundContent() {
  return (
    <>
      <Breadcrumb title="Error 404" trail={[{ label: "Error 404", href: "/404" }]} />
      <section aria-labelledby="not-found-title" className="section-padding">
        <div className="container-site max-w-[720px] text-center">
          <p
            aria-hidden
            className="bg-[linear-gradient(180deg,var(--color-theme)_0%,var(--color-theme-strong)_100%)] bg-clip-text font-heading text-[140px] leading-none font-bold tracking-[-6px] text-transparent sm:text-[220px] sm:tracking-[-10px]"
          >
            404
          </p>
          <h2 id="not-found-title" className="mt-6">
            Page not found
          </h2>
          <p className="mx-auto mt-4 max-w-[520px]">
            The page you are looking for may have moved, or the link may be out of date. Try one of
            the pages below instead.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
            <Button href="/">Back to home</Button>
            <Link href="/services" className="font-semibold text-header hover:text-theme-strong">
              Our services
            </Link>
            <Link href="/contact" className="font-semibold text-header hover:text-theme-strong">
              Contact us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
