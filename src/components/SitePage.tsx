import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";

// Shell for every page except the home page, which lays out its own hero.
// `stage` renders edge to edge under the header, above the centered content.
export default function SitePage({ stage, children }: { stage?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <div className="dot-grid relative min-h-screen overflow-x-hidden bg-background text-foreground">
      <SiteHeader />
      {stage}
      <main className="relative mx-auto w-full max-w-6xl px-6 sm:px-10">
        {children}
        <SiteFooter />
      </main>
    </div>
  );
}
