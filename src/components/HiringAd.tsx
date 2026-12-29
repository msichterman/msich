import clsx from "clsx";
import { HIRING_URL } from "@/data/profile";
import HiringAdClose from "@/components/HiringAdClose";

/**
 * "Clipped from the newspaper" hiring ad, always on the left. The floating
 * variant is pinned in the left gutter on wide screens; the hero variant sits
 * beside the home intro on laptop widths, where the gutter is too narrow.
 * Paper stays light in both themes so it reads as a real clipping. The close
 * button hides it until the next page load via html[data-hiring-dismissed].
 */
export default function HiringAd({
  variant,
  className,
}: {
  variant: "floating" | "hero";
  className?: string;
}) {
  return (
    <aside
      aria-label="Now hiring at Yext Advertising"
      className={clsx(
        "hiring-ad",
        variant === "floating" &&
          "fixed top-1/2 left-6 z-30 hidden -translate-y-1/2 min-[1520px]:block min-[105rem]:[zoom:1.3] min-[120rem]:[zoom:1.7] min-[137.5rem]:[zoom:2]",
        variant === "hero" &&
          "absolute top-10 left-0 z-10 hidden xl:max-[1520px]:block",
        className,
      )}
    >
      <div className="relative -rotate-[2.5deg] transition duration-300 ease-out has-[a:hover]:-translate-y-1 has-[a:hover]:rotate-0 motion-reduce:transition-none">
      <HiringAdClose />
      <a
        href={HIRING_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative block w-[13.5rem] text-left bg-[#f4f1ea] text-[#161513] shadow-[0_14px_30px_-12px_rgba(0,0,0,0.55)] transition duration-300 ease-out hover:shadow-[0_22px_40px_-14px_rgba(0,0,0,0.6)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-500 motion-reduce:transition-none"
      >
        {/* masking tape holding the clipping to the page */}
        <span
          aria-hidden="true"
          className="absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 rotate-[4deg] bg-amber-100/70 shadow-sm backdrop-blur-[1px] dark:bg-amber-50/60"
        />
        <span className="block px-4 pt-5 pb-4">
          <span className="flex items-center gap-1.5 font-['IBM_Plex_Mono'] text-[0.55rem] tracking-[0.14em] uppercase">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-500 opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-sky-500" />
            </span>
            Now hiring · Cincy area
          </span>
          <span className="mt-3 block font-['Instrument_Serif'] text-[1.9rem] leading-[0.98] tracking-tight">
            Build ads for the{" "}
            <em className="font-['Instrument_Serif'] text-sky-700 italic">biggest brands</em> on earth.
          </span>
          <span className="mt-3 block font-['IBM_Plex_Mono'] text-[0.65rem] leading-relaxed text-[#3a3833]">
            Senior Software Engineer, Yext Advertising. Ads, AI creative
            generation, and MCP across thousands of locations. Strong
            full-stack with a hunger to build?
          </span>
        </span>
        <span className="relative mx-2.5 flex items-center justify-between border-t-[1.5px] border-dashed border-[#161513] px-1.5 pt-2.5 pb-3 font-['IBM_Plex_Mono']">
          <span
            aria-hidden="true"
            className="absolute -top-[0.6rem] left-0 bg-[#f4f1ea] px-0.5 text-sm leading-none transition-transform duration-700 ease-in-out group-hover:translate-x-[10.5rem] motion-reduce:transition-none"
          >
            ✂
          </span>
          <span>
            <span className="block text-[0.55rem] tracking-[0.1em] text-[#6b675e] uppercase">
              Good for one coffee with Matt
            </span>
            <span className="mt-0.5 block text-xs font-bold">Apply now</span>
          </span>
          <span
            aria-hidden="true"
            className="text-lg transition-transform duration-300 group-hover:translate-x-1"
          >
            →
          </span>
        </span>
      </a>
      </div>
    </aside>
  );
}
