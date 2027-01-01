import { PageTransition } from "@/components/motion/PageTransition";
import { getWorkForRequest } from "@/lib/work";
import { HomeScreen } from "../HomeScreen";

export default async function Home() {
  return (
    <PageTransition>
      <HomeScreen work={await getWorkForRequest()} />
    </PageTransition>
  );
}
