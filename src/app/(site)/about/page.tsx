import { PageTransition } from "@/components/motion/PageTransition";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { AboutScreen } from "../../AboutScreen";

export const metadata: Metadata = pageMetadata({ title: "Про мене — M. Pshenychnyi" });

export default function AboutPage() {
  return (
    <PageTransition>
      <AboutScreen />
    </PageTransition>
  );
}
