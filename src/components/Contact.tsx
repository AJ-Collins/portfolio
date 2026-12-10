import { useRef, useState } from "react";
import { ArrowUpRight, Github, Mail, MessageCircle, Send } from "lucide-react";
import { Reveal, Slabs } from "@/components/Motion";
import { profile } from "@/data/site";

const channels = [
  { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { icon: MessageCircle, label: "WhatsApp", value: profile.whatsapp, href: profile.whatsappUrl },
  { icon: Github, label: "GitHub", value: profile.githubLabel, href: profile.github },
];

const field =
  "w-full rounded-md border border-input bg-white px-4 py-3 text-base text-ink placeholder:text-ink/35 transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  // Two bot traps: a field people never see, and a minimum time on the page.
  const [trap, setTrap] = useState("");
  const openedAt = useRef(Date.now());

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (trap || Date.now() - openedAt.current < 3000) return;
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} <${form.email}>`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="py-24 sm:py-32">
      <div className="wrap grid gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal className="min-w-0">
          <p className="eyebrow mb-5">Contact</p>
          <Slabs
            slabs={[
              { text: "Have a project?", tone: "ink" },
              { text: "Let's talk.", tone: "gold" },
            ]}
            className="text-[clamp(2rem,6vw,4.25rem)]"
          />
          <p className="mt-6 max-w-md text-lg text-muted-foreground">
            I'm open to freelance projects, full-time roles and research collaborations. I usually
            reply within a day.
          </p>

          <ul className="mt-10 border-t border-ink">
            {channels.map((c) => (
              <li key={c.label}>
                <a
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 border-b border-border py-5"
                >
                  <c.icon size={20} className="shrink-0 text-primary" />
                  <span className="min-w-0 flex-1">
                    <span className="label block">{c.label}</span>
                    <span className="block truncate text-lg font-semibold">{c.value}</span>
                  </span>
                  <ArrowUpRight
                    size={18}
                    className="shrink-0 text-ink/40 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                  />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1} className="min-w-0">
          <form onSubmit={handleSubmit} className="space-y-5 rounded-lg border border-ink/15 bg-paper p-6 sm:p-8">
            <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
              <label htmlFor="company">Company (leave this empty)</label>
              <input
                id="company"
                name="company"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={trap}
                onChange={(e) => setTrap(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="name" className="mb-2 block text-sm font-medium">Name</label>
              <input
                id="name"
                type="text"
                required
                autoComplete="name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className={field}
                placeholder="Your name"
              />
            </div>
            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium">Email</label>
              <input
                id="email"
                type="email"
                required
                autoComplete="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className={field}
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label htmlFor="message" className="mb-2 block text-sm font-medium">Message</label>
              <textarea
                id="message"
                required
                rows={6}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className={`${field} resize-none`}
                placeholder="What are you building?"
              />
            </div>
            <button type="submit" className="btn-ink w-full sm:w-auto">
              <Send size={15} /> Send message
            </button>
            <p className="text-xs text-muted-foreground">Opens your email app with the message ready to send.</p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
