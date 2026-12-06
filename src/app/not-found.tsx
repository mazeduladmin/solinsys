import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import { Logo } from "@/components/logo";
import { Section } from "@/components/ui/section";

export default function NotFound() {
  return (
    <Section tone="dark" className="grid-lines-dark min-h-[100svh] pt-32">
      <div className="container-x flex flex-col items-center text-center">
        <Logo variant="light" />

        <span className="mt-12 font-mono text-[0.78rem] uppercase tracking-[0.3em] text-cyan">
          Error 404
        </span>

        <h1 className="display-lg mt-5 max-w-2xl text-white">
          This page has drifted outside the <span className="text-grad">system</span>.
        </h1>

        <p className="mt-6 max-w-md text-base leading-relaxed text-white/60">
          The address you followed does not exist — but the rest of the site is right where
          you left it.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link href="/" className="btn btn-primary group">
            <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
            Back to Home
          </Link>
          <Link href="/#contact" className="btn btn-ghost-dark">
            <Compass className="h-4 w-4" aria-hidden="true" />
            Contact Us
          </Link>
        </div>
      </div>
    </Section>
  );
}
