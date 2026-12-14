import { BackToTop } from "@/components/BackToTop";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { PortfolioShell } from "@/components/PortfolioShell";
import { getAllDisciplinePreviews } from "@/lib/discipline-previews";

export default function HomePage() {
  const previews = getAllDisciplinePreviews();

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <PortfolioShell previews={previews} />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
