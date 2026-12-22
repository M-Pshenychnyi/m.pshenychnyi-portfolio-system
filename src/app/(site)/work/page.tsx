import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { getWorkForRequest } from "@/lib/work";
import { WorkScreen } from "../../WorkScreen";

export const metadata: Metadata = pageMetadata({ title: "Роботи — M. Pshenychnyi" });

export default async function WorkPage() {
  return <WorkScreen items={await getWorkForRequest()} />;
}
