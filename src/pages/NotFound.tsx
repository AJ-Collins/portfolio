import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import { LogoMark } from "@/components/Logo";

const NotFound = () => {
  useEffect(() => {
    const title = document.title;
    document.title = "Page not found — Collins Kiprotich";
    // Keep missing pages out of search results.
    const meta = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    const robots = meta?.content;
    if (meta) meta.content = "noindex, follow";
    return () => {
      document.title = title;
      if (meta && robots) meta.content = robots;
    };
  }, []);

  return (
    <main className="flex min-h-screen items-center bg-white">
      <div className="wrap">
        <LogoMark className="mb-10 h-12 w-12" />
        <p className="eyebrow mb-5">Error 404</p>
        <h1 className="flex flex-col items-start gap-1.5 text-[clamp(2rem,7vw,4.5rem)] font-extrabold leading-[1.02] tracking-tight">
          <span className="slab bg-ink text-white">This page</span>
          <span className="slab bg-gold text-ink sm:ml-8">doesn't exist.</span>
        </h1>
        <p className="mt-8 max-w-md text-lg text-muted-foreground">
          The link may be old or mistyped. Everything on this site is on the home page.
        </p>
        <a href="/" className="btn-ink mt-8">
          <ArrowLeft size={16} /> Back to the home page
        </a>
      </div>
    </main>
  );
};

export default NotFound;
