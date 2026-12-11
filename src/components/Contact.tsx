import { ArrowUpRight, Mail, MapPin, Music2, Phone } from "lucide-react";
import { content, profile } from "../data/portfolio";

function GithubMark() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 fill-current"><path d="M12 .7a11.3 11.3 0 0 0-3.58 22.02c.57.1.78-.25.78-.55v-2.1c-3.18.69-3.85-1.34-3.85-1.34-.52-1.32-1.27-1.67-1.27-1.67-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.25 3.34.96.1-.75.4-1.25.73-1.54-2.54-.29-5.2-1.27-5.2-5.66 0-1.25.45-2.27 1.18-3.07-.12-.29-.51-1.45.11-3.02 0 0 .96-.31 3.13 1.17a10.9 10.9 0 0 1 5.7 0c2.17-1.48 3.13-1.17 3.13-1.17.62 1.57.23 2.73.11 3.02.73.8 1.18 1.82 1.18 3.07 0 4.4-2.67 5.36-5.21 5.65.41.36.78 1.07.78 2.16v3.02c0 .3.2.66.79.55A11.3 11.3 0 0 0 12 .7Z" /></svg>;
}

function InstagramMark() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 fill-none stroke-current stroke-2"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".75" className="fill-current stroke-0" /></svg>;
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
              <span className="contact-reference-icon"><GithubMark /></span><span><small>GitHub</small>{profile.github.split("/").filter(Boolean).pop()}</span><ArrowUpRight size={16} />
            </a>
            <a href={`mailto:${profile.email}`} className="contact-reference-link contact-brand-email">
              <span className="contact-reference-icon"><Mail size={17} /></span><span><small>{content.sections.contact.emailLabel}</small>{profile.email}</span><ArrowUpRight size={16} />
            </a>
            <a href={`https://wa.me/${profile.phone.replace(/\D/g, "")}`} target="_blank" rel="noreferrer" className="contact-reference-link contact-brand-whatsapp">
              <span className="contact-reference-icon"><Phone size={17} /></span><span><small>WhatsApp</small>{profile.phone}</span><ArrowUpRight size={16} />
            </a>
            <a href={profile.instagram} target="_blank" rel="noreferrer" className="contact-reference-link contact-brand-instagram">
              <span className="contact-reference-icon"><InstagramMark /></span><span><small>Instagram</small>@alvizione</span><ArrowUpRight size={16} />
            </a>
            <a href={profile.tiktok} target="_blank" rel="noreferrer" className="contact-reference-link contact-brand-tiktok">
              <span className="contact-reference-icon"><Music2 size={17} /></span><span><small>TikTok</small>@kalivaro67</span><ArrowUpRight size={16} />
            </a>
            <a href={profile.locationUrl} target="_blank" rel="noreferrer" className="contact-reference-link contact-brand-location">
              <span className="contact-reference-icon"><MapPin size={17} /></span><span><small>{content.sections.contact.locationLabel}</small>{profile.shortLocation}</span><ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
