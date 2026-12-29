"use client";

import { X } from "lucide-react";

/** Hides every copy of the hiring ad for the rest of this browser session. */
export default function HiringAdClose() {
  return (
    <button
      type="button"
      aria-label="Close hiring ad"
      onClick={() => {
        try {
          sessionStorage.setItem("hiringAdDismissed", "1");
        } catch {
          // storage blocked: still hide it for this page view
        }
        document.documentElement.setAttribute("data-hiring-dismissed", "");
      }}
      className="absolute -top-2.5 -right-2.5 z-10 flex h-6 w-6 items-center justify-center rounded-full bg-[#161513] text-[#f4f1ea] shadow-md ring-2 ring-[#f4f1ea] transition hover:scale-110 hover:bg-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 motion-reduce:transition-none"
    >
      <X aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={2.5} />
    </button>
  );
}
