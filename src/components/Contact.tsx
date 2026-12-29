import { ArrowUpRight, Mail } from "lucide-react";
import { content, profile } from "../data/portfolio";

function BrandIcon({ name, color }: { name: string; color: string }) {
  return <img src={`https://cdn.simpleicons.org/${name}/${color}`} alt="" aria-hidden="true" />;
}

export default function Contact() {
  return (
    <section id="contact" className="scroll-text-reveal mx-auto w-full px-6 py-16 md:px-[6vw] md:py-20">
      <div className="mb-8 text-left">
        <span className="font-mono text-xs tracking-[.2em] text-[#ff6b3d]">{content.sections.contact.label}</span>
        <h2 className="mt-4 font-serif text-5xl font-medium tracking-tight md:text-7xl">{content.sections.contact.title}</h2>
      </div>

      <div className="contact-reference-layout">
        <div>
          <h3 className="mb-5 text-2xl font-bold text-[#f8fafc]">{content.sections.contact.informationTitle}</h3>
          <div className="contact-reference-links">
            <a href={profile.github} target="_blank" rel="noreferrer" className="contact-reference-link contact-brand-github">
              <span className="contact-reference-icon"><BrandIcon name="github" color="f5f5f5" /></span><span><small>GitHub</small>{profile.github.split("/").filter(Boolean).pop()}</span><ArrowUpRight size={16} />
            </a>
            <a href={`mailto:${profile.email}`} className="contact-reference-link contact-brand-email">
              <span className="contact-reference-icon"><Mail size={17} /></span><span><small>{content.sections.contact.emailLabel}</small>{profile.email}</span><ArrowUpRight size={16} />
            </a>
            <a href={`https://wa.me/${profile.phone.replace(/\D/g, "").replace(/^0/, "62")}`} target="_blank" rel="noreferrer" className="contact-reference-link contact-brand-whatsapp">
              <span className="contact-reference-icon"><BrandIcon name="whatsapp" color="25D366" /></span><span><small>WhatsApp</small>{profile.phone}</span><ArrowUpRight size={16} />
            </a>
            <a href={profile.instagram} target="_blank" rel="noreferrer" className="contact-reference-link contact-brand-instagram">
              <span className="contact-reference-icon"><BrandIcon name="instagram" color="E4405F" /></span><span><small>Instagram</small>@alvizione</span><ArrowUpRight size={16} />
            </a>
            <a href={profile.tiktok} target="_blank" rel="noreferrer" className="contact-reference-link contact-brand-tiktok">
              <span className="contact-reference-icon"><BrandIcon name="tiktok" color="25F4EE" /></span><span><small>TikTok</small>@kalivaro67</span><ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
