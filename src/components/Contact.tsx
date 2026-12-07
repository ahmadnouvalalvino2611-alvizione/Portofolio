import { Mail, Send } from "lucide-react";
import { content, profile } from "../data/portfolio";

export default function Contact() {
  return (
    <section id="contact" className="mx-auto w-full px-6 py-24 md:px-[6vw]">
      <div className="bg-[#ff6b3d] p-8 text-[#080d1c] md:p-16">
        <span className="font-mono text-xs tracking-[.2em]">{content.sections.contact.label}</span>
        <h2 className="mt-4 text-5xl font-bold tracking-tight md:text-7xl">{content.sections.contact.title}</h2>
        <p className="my-6 max-w-xl">{content.sections.contact.description}</p>
        <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 bg-[#080d1c] px-5 py-3 text-sm text-[#f1f0eb]"><Mail size={18} /> {content.sections.contact.cta} <Send size={17} /></a>
      </div>
    </section>
  );
}
