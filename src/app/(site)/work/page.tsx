import type { Metadata } from "next";
import { getPublishedWork } from "@/lib/work";
import { WorkScreen } from "../../WorkScreen";

export const metadata: Metadata = { title: "Роботи — M. Pshenychnyi" };

export default async function WorkPage() {
  return <WorkScreen items={await getPublishedWork()} />;
}
