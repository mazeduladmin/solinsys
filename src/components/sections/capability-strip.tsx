import { RevealItem, RevealStagger } from "@/components/ui/reveal";
import { Icon } from "@/components/ui/icon";
import { capabilities } from "@/lib/data/capabilities";

/** Section 03 — compact capability band directly beneath the hero. */
export function CapabilityStrip() {
  return (
    <section
      id="capabilities"
      aria-label="Core capabilities"
      className="relative border-b border-line bg-white"
    >
      <div className="container-x">
        <RevealStagger
          className="-mx-1 flex snap-x snap-mandatory gap-1 overflow-x-auto px-1 py-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:grid md:grid-cols-2 md:gap-0 md:overflow-visible md:px-0 lg:grid-cols-5"
          amount={0.3}
          stagger={0.07}
        >
          {capabilities.map((item) => (
            <RevealItem
              key={item.title}
              className="group w-[15.5rem] shrink-0 snap-start px-4 py-3 md:w-auto md:px-5 lg:border-l lg:border-line lg:first:border-l-0"
            >
              <div className="flex items-start gap-3.5">
                <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-royal/10 to-cyan/15 text-royal transition-all duration-500 group-hover:from-royal group-hover:to-cyan group-hover:text-white group-hover:shadow-[0_14px_30px_-14px_rgb(37_99_235/0.9)]">
                  <Icon name={item.icon} className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="font-display text-[0.95rem] font-semibold leading-snug text-navy">
                    {item.title}
                  </p>
                  <p className="mt-1 text-[0.82rem] leading-snug text-muted">
                    {item.description}
                  </p>
                </div>
              </div>
              <span
                aria-hidden="true"
                className="mt-4 block h-px w-0 bg-gradient-to-r from-royal to-cyan transition-all duration-500 group-hover:w-full"
              />
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
