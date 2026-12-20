import type { Metadata } from "next";
import { ContactScreen } from "../../ContactScreen";

export const metadata: Metadata = { title: "Контакти — M. Pshenychnyi" };

export default function ContactPage() {
  return <ContactScreen />;
}
