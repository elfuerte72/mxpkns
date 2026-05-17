import { Hero } from "@/components/site/Hero";
import { LangProvider } from "@/components/site/LangProvider";
import { LangSwitcher } from "@/components/site/LangSwitcher";

export default function Home() {
  return (
    <LangProvider>
      <LangSwitcher />
      <main className="relative z-10">
        <Hero />
      </main>
    </LangProvider>
  );
}
