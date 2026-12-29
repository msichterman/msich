import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import HiringAd from "@/components/HiringAd";
import { REVALIDATE_SECONDS } from "@/data/profile";
import type { ReactNode } from "react";

export const revalidate = REVALIDATE_SECONDS;
export const dynamic = "force-static";

export default function HomeLayout({ children }: { children: ReactNode }) {
  return (
    <main className="relative flex min-h-screen shrink-0 flex-col justify-between bg-gradient-to-r from-neutral-100 to-white dark:bg-gradient-to-l dark:from-neutral-900 dark:to-neutral-950">
      <div>
        <Header />
        {children}
      </div>
      <Footer />
      <HiringAd variant="floating" />
    </main>
  );
}
