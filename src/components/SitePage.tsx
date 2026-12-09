import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";

// Shell for every page except the home page, which lays out its own hero.
export default function SitePage({ children }: { children: React.ReactNode }) {
  return (
    <div className="dot-grid relative min-h-screen overflow-x-hidden bg-background text-foreground">
      <SiteHeader />
      <main className="relative mx-auto w-full max-w-6xl px-6 sm:px-10">
        {children}
        <SiteFooter />
      </main>
    </div>
  );
}
