import { Hero } from "@/components/site/Hero";
import { LangProvider } from "@/components/site/LangProvider";

export default function Home() {
  return (
    <LangProvider>
      <Hero />
    </LangProvider>
  );
}
