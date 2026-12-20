import type { Metadata } from "next";
import { AboutScreen } from "../../AboutScreen";

export const metadata: Metadata = { title: "Про мене — M. Pshenychnyi" };

export default function AboutPage() {
  return <AboutScreen />;
}
