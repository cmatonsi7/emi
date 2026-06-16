import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Layout } from "@/components/Layout";
import { CtaBanner } from "@/components/CtaBanner";
import { FlipCard, type FlipCardData } from "@/components/FlipCard";
import { Ticket } from "lucide-react";
import community from "@/assets/community.jpg";
import splash from "@/assets/e1.jpg";
import outdoor from "@/assets/outdoor.jpg";
import corporate from "@/assets/corporate.jpg";
import gBouncy from "@/assets/e2.jpg";
import concert from "@/assets/e3.jpg";
import entertainment from "@/assets/e4.jpg";

export const Route = createFileRoute("/events")({
  head: () => ({
    meta: [
      { title: "Events — Shandis Events Crew & Taung Kids Festival" },
      { name: "description", content: "Upcoming and past events from Shandis Events Crew — Taung Kids Festival, comedy shows, auditions, talent showcases and community celebrations." },
      { property: "og:title", content: "Events — Shandis Events Crew" },
      { property: "og:description", content: "Festivals, auditions, comedy shows and talent platforms for African youth." },
    ],
  }),
  component: EventsPage,
});

type Ev = FlipCardData & { cat: string; upcoming?: boolean };

const events: Ev[] = [
  { cat: "kiddies", upcoming: true, tag: "Flagship", img: gBouncy, title: "Taung Kids Festival 2026", date: "20 Dec 2026", loc: "Taung, North West", att: "20K+", desc: "Taung Kids Festival 2026 Our flagship youth empowerment festival — a full day of entertainment, talent showcases, games and inspiration for kids and families." },
  { cat: "auditions", upcoming: true, tag: "Auditions", img: entertainment, title: "Young Talent Auditions", date: "00 Sep 2026", loc: "Mahikeng, NW", att: "500+", desc: "Taung Kids Festival 2026 Open auditions for singers, dancers, poets and performers aged 8–18. Selected talent joins our showcase tour." },
  { cat: "comedy", upcoming: true, tag: "Comedy", img: concert, title: "Shandis Comedy Night", date: "TBC", loc: "Taung, NW ", att: "2K+", desc: "Shandis Comedy Night An evening with established headliners and rising young comedians from across the country." },
  { cat: "talent", upcoming: true, tag: "Showcase", img: splash, title: "Future Stars Showcase", date: "14 Sep 2026", loc: "Pretoria, GP", att: "3K+", desc: "A flagship showcase spotlighting the most exciting young performers discovered through our auditions." },
  // { cat: "community", img: community, tag: "Past", title: "Heritage Community Day", date: "24 Sep 2024", loc: "Taung, NW", att: "5K+", desc: "A vibrant celebration of African culture, music and community spirit across all ages." },
  { cat: "kiddies", img: gBouncy, tag: "Past", title: "6TH ANNUAL TAUNG KIDS FEST", date: "21 Dec 2025", loc: "Taung, NW", att: "20K+", desc: "A fun-filled day of entertainment, games, giveaways and unforgettable memories for thousands of children." },
  // { cat: "kiddies", img: splash, tag: "Past", title: "Summer Splash Party", date: "28 Jan 2024", loc: "Taung, NW", att: "15K+", desc: "Beating the heat with water fun, music, games and non-stop entertainment for kids and families." },
  // { cat: "community", img: outdoor, tag: "Past", title: "Adventure Experience", date: "10 Mar 2024", loc: "Taung, NW", att: "2K+", desc: "Thrilling outdoor adventures and activities encouraging youth confidence and teamwork." },
  // { cat: "talent", img: corporate, tag: "Past", title: "Brand Activation Day", date: "22 May 2024", loc: "Johannesburg, GP", att: "5K+", desc: "Connecting young creatives with leading brand partners through interactive showcase activations." },
];

const filters = [
  { id: "all", label: "All Events" },
  { id: "kiddies", label: "Kiddies Events" },
  { id: "comedy", label: "Comedy Shows" },
  { id: "auditions", label: "Auditions" },
  { id: "talent", label: "Talent Showcases" },
  { id: "community", label: "Community" },
];

function EventsPage() {
  const [active, setActive] = useState("all");
  const upcoming = events.filter((e) => e.upcoming);
  const past = events.filter((e) => !e.upcoming);
  const filteredPast = active === "all" ? past : past.filter((e) => e.cat === active);
  return (
    <Layout>
      <section className="bg-background pt-16 pb-12">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 text-center">
          <p className="text-primary font-bold tracking-[0.3em] text-xs mb-3">EVENT HIGHLIGHTS</p>
          <h1 className="text-4xl md:text-6xl text-ink">Creating experiences that leave a mark far beyond the moment.</h1>
          <div className="mt-5 h-1 w-16 bg-primary mx-auto rounded-full" />
          <p className="mt-6 text-muted-foreground max-w-2xl mx-auto">
            From the Taung Kids Festival to comedy nights, auditions and talent showcases — every event is a platform for African youth to shine.
          </p>
        </div>
      </section>

      {/* UPCOMING */}
      <section className="bg-ink py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
            <div>
              <p className="text-primary font-bold tracking-[0.3em] text-xs mb-3">UPCOMING</p>
              <h2 className="text-3xl md:text-5xl text-white">Don't Miss What's Next.</h2>
              <div className="mt-5 h-1 w-16 bg-primary rounded-full" />
            </div>
            <a href="https://www.computicket.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-white text-ink font-bold px-6 py-3 rounded-full hover:scale-105 transition-smooth shadow-soft self-start">
              <Ticket className="h-4 w-4 text-primary" /> Let’s Make It Meaningful!
            </a>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
            {upcoming.map((e) => <FlipCard key={e.title} data={e} />)}
          </div>
        </div>
      </section>

      {/* PAST EVENTS w/ category filter */}
      <section className="bg-background py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="text-center mb-10">
            <p className="text-primary font-bold tracking-[0.3em] text-xs mb-3">OUR ARCHIVE</p>
            <h2 className="text-3xl md:text-5xl text-ink">Past Events & Impact.</h2>
            <div className="mt-5 h-1 w-16 bg-primary mx-auto rounded-full" />
          </div>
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
            {filteredPast.map((e) => <FlipCard key={e.title} data={e} />)}
          </div>
          {filteredPast.length === 0 && (
            <p className="text-center text-muted-foreground mt-8">No past events in this category yet — check back soon.</p>
          )}
        </div>
      </section>

      <CtaBanner />
    </Layout>
  );
}