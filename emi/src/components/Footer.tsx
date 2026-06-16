import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Phone, Mail, MapPin } from "lucide-react";
import { TikTokIcon } from "./TikTokIcon";
import logo from "@/assets/shandis-logo.jpg";
import taung from "@/assets/taung-kids-festival-logo.jpg";

export function Footer() {
  return (
    <footer className="bg-ink text-white/80">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 py-16 grid gap-12 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <img src={logo} alt="Shandis Events Crew" className="h-12 w-12 rounded-full object-cover ring-2 ring-primary/40" />
            <img src={taung} alt="Taung Kids Festival" className="h-12 w-12 rounded-full object-cover ring-2 ring-white/20" />
          </div>
          <div className="text-xl font-black text-primary">SHANDIS EVENTS CREW</div>
          <p className="mt-3 text-sm leading-relaxed text-white/60 max-w-xs">
            A youth empowerment movement creating platforms for African talent through entertainment, culture and community impact.
          </p>
        </div>
        <div>
          <h4 className="text-white font-bold mb-4 text-sm tracking-widest">QUICK LINKS</h4>
          <ul className="space-y-3 text-sm">
            {[
              ["/", "Home"],
              ["/events", "Events"],
              ["/gallery", "Gallery"],
              ["/contact", "Partner With Us"],
            ].map(([to, label]) => (
              <li key={to}>
                <Link to={to} className="hover:text-primary transition-smooth">{label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-white font-bold mb-4 text-sm tracking-widest">OUR IMPACT</h4>
          <ul className="space-y-3 text-sm text-white/60">
            <li>Taung Kids Festival</li>
            <li>Talent Showcases & Auditions</li>
            <li>Comedy Shows</li>
            <li>Community Celebrations</li>
            <li>Youth Empowerment Programs</li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-bold mb-4 text-sm tracking-widest">CONTACT US</h4>
          <ul className="space-y-3 text-sm text-white/70">
            <li className="flex gap-3"><Phone className="h-4 w-4 text-primary shrink-0 mt-0.5" />+27 71 936 7763</li>
            <li className="flex gap-3"><Mail className="h-4 w-4 text-primary shrink-0 mt-0.5" />info@shandis.co.za</li>
            <li className="flex gap-3"><MapPin className="h-4 w-4 text-primary shrink-0 mt-0.5" />Taung, North West, South Africa</li>
          </ul>
          <div className="flex gap-3 mt-5">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook" className="h-9 w-9 rounded-full bg-white/10 hover:bg-primary flex items-center justify-center transition-smooth">
              <Facebook className="h-4 w-4 text-white" />
            </a>
            <a href="https://tiktok.com" target="_blank" rel="noreferrer" aria-label="TikTok" className="h-9 w-9 rounded-full bg-white/10 hover:bg-primary flex items-center justify-center transition-smooth">
              <TikTokIcon className="h-4 w-4" />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram" className="h-9 w-9 rounded-full bg-white/10 hover:bg-primary flex items-center justify-center transition-smooth">
              <Instagram className="h-4 w-4 text-white" />
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-6 text-center text-xs text-white/40">
        © 2025 Shandis Events Crew NPC · Home of the Taung Kids Festival. All Rights Reserved.
      </div>
    </footer>
  );
}