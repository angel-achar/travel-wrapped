import Image from "next/image";
import Navbar from "@/components/layout/Navbar";

type PageLayoutProps = {
  title: string;
  subtitle?: string;
  // Optional buttons shown to the right of the title (e.g. "New trip").
  actions?: React.ReactNode;
  children: React.ReactNode;
  // Shows the home page's globe photo, faded, behind the page.
  globeBackground?: boolean;
};

// The shared frame for every app page: navbar, page title, and content area.
export default function PageLayout({ title, subtitle, actions, children, globeBackground }: PageLayoutProps) {
  return (
    <main className="relative isolate min-h-screen bg-purple-50 text-purple-950">
      {globeBackground && (
        // "fixed" keeps the globe in place while the page scrolls.
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
          <Image
            src="/images/hero/homeBG.png"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center opacity-15"
          />
        </div>
      )}

      <Navbar />

      <div className="mx-auto max-w-6xl px-6 pb-16 pt-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold tracking-tight">{title}</h1>
            {subtitle && <p className="mt-2 text-purple-700">{subtitle}</p>}
          </div>
          {actions}
        </div>

        {children}
      </div>
    </main>
  );
}
