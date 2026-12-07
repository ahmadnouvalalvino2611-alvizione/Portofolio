import { Mail, MessageCircle, Send } from "lucide-react";
import { content, profile } from "../data/portfolio";

export default function Contact() {
  return (
    <section id="contact" className="mx-auto w-full px-6 py-16 md:px-[6vw] md:py-20">
      <div className="flex flex-col items-center border border-[#ff6b3d]/30 bg-[#151d2d] p-8 text-center shadow-[0_20px_60px_rgba(0,0,0,.2)] md:p-16">
        <span className="font-mono text-xs tracking-[.2em]">{content.sections.contact.label}</span>
        <h2 className="mx-auto mt-4 max-w-3xl font-serif text-5xl font-medium tracking-tight text-[#f8fafc] md:text-7xl">{content.sections.contact.title}</h2>
        <p className="mx-auto my-6 max-w-xl text-[#a5a39b]">{content.sections.contact.description}</p>
        <p className="mb-6 font-mono text-sm text-[#ff6b3d]">{profile.email}</p>
        <div className="flex flex-wrap justify-center gap-3">
          <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 rounded-lg bg-[#ff6b3d] px-5 py-3 text-sm font-semibold text-[#080d1c] transition hover:bg-white"><Mail size={18} /> {content.sections.contact.cta} <Send size={17} /></a>
          <a href={`https://wa.me/${profile.whatsapp}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-[#25D366] px-5 py-3 text-sm font-semibold text-[#25D366] transition hover:bg-[#25D366] hover:text-[#080d1c]"><MessageCircle size={18} /> {content.sections.contact.whatsappCta}</a>
        </div>
      </div>
    </section>
  );
}
