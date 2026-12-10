import { ArrowUp } from "lucide-react";
import { LogoMark } from "@/components/Logo";
import { profile } from "@/data/site";

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="wrap flex flex-col gap-6 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <LogoMark className="h-8 w-8" />
          <span>
            © {new Date().getFullYear()} {profile.name} · {profile.location}
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="hover:text-ink">GitHub</a>
          <a href={`mailto:${profile.email}`} className="hover:text-ink">Email</a>
          <a href={profile.whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-ink">WhatsApp</a>
          <a href="#top" className="inline-flex items-center gap-1.5 font-medium text-ink hover:text-primary">
            Back to top <ArrowUp size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}
