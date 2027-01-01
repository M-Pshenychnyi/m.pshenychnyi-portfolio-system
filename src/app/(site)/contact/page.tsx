import { PageTransition } from "@/components/motion/PageTransition";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ContactScreen } from "../../ContactScreen";

export const metadata: Metadata = pageMetadata({ title: "Контакти — M. Pshenychnyi" });

export default function ContactPage() {
  return (
    <PageTransition>
      <ContactScreen />
    </PageTransition>
  );
}
