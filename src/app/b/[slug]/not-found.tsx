import Link from "next/link";
import SitePage from "@/components/SitePage";
import ExampleLinks from "@/components/demo/ExampleLinks";
import { ctaPrimary } from "@/lib/site";

export default function BlueprintNotFound() {
  return (
    <SitePage>
      <div className="flex min-h-[70dvh] items-center py-24">
        <div className="max-w-2xl">
          <h1 className="text-3xl font-medium sm:text-4xl">That blueprint does not exist or was removed.</h1>
          <p className="mt-4 text-slate-200/70">You can draft a new one for any company website in about 30 seconds.</p>
          <Link href="/blueprint" className={`${ctaPrimary} mt-8`}>
            Draft a blueprint
          </Link>
          <ExampleLinks />
        </div>
      </div>
    </SitePage>
  );
}
