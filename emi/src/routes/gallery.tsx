import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Layout } from "@/components/Layout";
import { CtaBanner } from "@/components/CtaBanner";
import { Calendar, MapPin, Users, ArrowRight, Images } from "lucide-react";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import gBouncy from "@/assets/l1.jpg";
import entertainment from "@/assets/l2.jpg";
import community from "@/assets/community.jpg";
import outdoor from "@/assets/outdoor.jpg";
import corporate from "@/assets/corporate.jpg";
import splash from "@/assets/event-splash.jpg";
import concert from "@/assets/l3.jpg";
import hero from "@/assets/shandis-crowd.jpg";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Shandis Events Crew" },
      { name: "description", content: "A storytelling archive of events that empowered young African talent and uplifted communities." },
      { property: "og:title", content: "Gallery — Shandis Events Crew" },
      { property: "og:description", content: "Real children, real talent, real impact." },
    ],
  }),
  component: GalleryPage,
});

type Album = {
  id: string;
  cat: string;
  cover: string;
  title: string;
  date: string;
  loc: string;
  att: string;
  count: number;
  desc: string;
  images: string[];
};

const albums: Album[] = [
  { id: "tkf-2023", cat: "kiddies", cover: gBouncy, title: "6TH ANNUAL TAUNG KIDS FEST", date: "21 Dec 2025", loc: "Taung, NW", att: "20K+", count: 6, desc: "A fun-filled day of entertainment, games, giveaways and unforgettable memories for thousands of children.", images: [gBouncy, g1, splash, entertainment, hero, community] },
  // { id: "splash-2024", cat: "kiddies", cover: splash, title: "Summer Splash Party", date: "28 Jan 2024", loc: "Taung, NW", att: "15K+", count: 4, desc: "Cooling off with music, water games and non-stop fun for kids and families.", images: [splash, g2, gBouncy, entertainment] },
  // { id: "heritage-2024", cat: "community", cover: community, title: "Heritage Community Day", date: "24 Sep 2024", loc: "Taung, NW", att: "5K+", count: 4, desc: "Celebrating African culture, music and the spirit of our communities.", images: [community, g3, hero, outdoor] },
  { id: "comedy-2024", cat: "comedy", cover: concert, title: "Comedy Night Highlights", date: "12 Oct 2024", loc: "Johannesburg, GP", att: "2K+", count: 3, desc: "An evening of laughter discovering the next generation of African comedians.", images: [concert, entertainment, hero] },
  { id: "auditions-2024", cat: "auditions", cover: entertainment, title: "Young Talent Auditions", date: "05 Aug 2024", loc: "Mahikeng, NW", att: "500+", count: 3, desc: "Open auditions where hundreds of young creatives stepped onto our stage.", images: [entertainment, g1, corporate] },
  // { id: "brand-2024", cat: "talent", cover: corporate, title: "Brand Activation Day", date: "22 May 2024", loc: "Johannesburg, GP", att: "5K+", count: 3, desc: "Young creatives connecting with leading brand partners through interactive showcases.", images: [corporate, g3, splash] },
];

const filters = [
  { id: "all", label: "All Albums" },
  { id: "kiddies", label: "Kiddies Events" },
  { id: "community", label: "Community" },
  { id: "comedy", label: "Comedy" },
  { id: "auditions", label: "Auditions" },
  { id: "talent", label: "Talent Showcases" },
];

function GalleryPage() {
  const [active, setActive] = useState("all");
  const [open, setOpen] = useState<Album | null>(null);
  const filtered = active === "all" ? albums : albums.filter((a) => a.cat === active);
  return (
    <Layout>
      <section className="bg-background pt-16 pb-12">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 text-center">
          <p className="text-primary font-bold tracking-[0.3em] text-xs mb-3">OUR GALLERY</p>
          <h1 className="text-5xl md:text-7xl text-ink">A Storytelling Archive.</h1>
          <div className="mt-5 h-1 w-16 bg-primary mx-auto rounded-full" />
          <p className="mt-6 text-muted-foreground max-w-xl mx-auto">
            Browse our events by album. Real children. Real talent. Real impact — captured one frame at a time.
          </p>
        </div>
      </section>

      <section className="bg-background pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {filters.map((f) => (
              <button
                key={f.id}
                onClick={() => setActive(f.id)}
                className={`px-5 py-2.5 rounded-full text-sm font-bold border transition-smooth ${
                  active === f.id
                    ? "bg-gradient-red text-primary-foreground border-transparent shadow-red"
                    : "bg-card text-ink border-border hover:border-primary hover:text-primary"
                }`}
              >
                {f.label.toUpperCase()}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filtered.map((a) => (
              <article key={a.id} className="rounded-3xl overflow-hidden bg-card shadow-card hover:shadow-red hover:-translate-y-1 transition-smooth border border-border group">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img src={a.cover} alt={a.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-smooth" />
                  <span className="absolute top-4 left-4 bg-ink/80 backdrop-blur text-white text-[10px] font-black tracking-widest px-3 py-1.5 rounded-full inline-flex items-center gap-1.5">
                    <Images className="h-3 w-3 text-primary" /> {a.count} PHOTOS
                  </span>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between gap-4 mb-3">
                    <div className="flex items-center gap-2 text-xs text-primary font-bold"><Calendar className="h-4 w-4" />{a.date}</div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground"><Users className="h-4 w-4 text-primary" /><span className="font-black text-ink">{a.att}</span></div>
                  </div>
                  <h3 className="text-xl font-bold text-ink">{a.title}</h3>
                  <div className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground"><MapPin className="h-3.5 w-3.5 text-primary" />{a.loc}</div>
                  <p className="mt-4 text-sm text-muted-foreground leading-relaxed">{a.desc}</p>
                  <button onClick={() => setOpen(a)} className="mt-5 inline-flex items-center gap-1.5 text-primary text-sm font-bold hover:gap-3 transition-all">
                    VIEW EVENT <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-14 text-center">
            <Link to="/contact" className="inline-flex items-center gap-2 bg-ink text-white font-bold px-7 py-3.5 rounded-full hover:scale-105 transition-smooth">
              SUPPORT THE NEXT EVENT <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {open && (
        <div role="dialog" aria-modal className="fixed inset-0 z-[60] bg-ink/90 backdrop-blur flex items-center justify-center p-4" onClick={() => setOpen(null)}>
          <div className="bg-background rounded-3xl max-w-5xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="p-8 border-b border-border flex items-start justify-between gap-6">
              <div>
                <p className="text-primary font-bold tracking-[0.3em] text-xs mb-2">{open.date} · {open.loc}</p>
                <h3 className="text-3xl font-black text-ink">{open.title}</h3>
                <p className="mt-2 text-muted-foreground">{open.desc}</p>
              </div>
              <button onClick={() => setOpen(null)} className="rounded-full bg-ink text-white px-5 py-2 font-bold text-sm">CLOSE</button>
            </div>
            <div className="p-6 grid grid-cols-2 md:grid-cols-3 gap-4">
              {open.images.map((src, i) => (
                <div key={i} className="rounded-2xl overflow-hidden aspect-square">
                  <img src={src} alt="" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <CtaBanner />
    </Layout>
  );
}