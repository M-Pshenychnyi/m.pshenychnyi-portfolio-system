import { getWorkForRequest } from "@/lib/work";
import { HomeScreen } from "../HomeScreen";

export default async function Home() {
  return <HomeScreen work={await getWorkForRequest()} />;
}
