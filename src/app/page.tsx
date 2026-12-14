import { DisciplineCatalog } from "@/components/DisciplineCatalog";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { LanguageBreakdown } from "@/components/LanguageBreakdown";
import { Navbar } from "@/components/Navbar";
import { getAllDisciplinePreviews } from "@/lib/discipline-previews";

export default function HomePage() {
  const previews = getAllDisciplinePreviews();

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <DisciplineCatalog previews={previews} />
        <LanguageBreakdown />
      </main>
      <Footer />
    </div>
  );
}
