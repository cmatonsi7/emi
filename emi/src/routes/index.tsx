// import { createFileRoute, Link } from "@tanstack/react-router";
// import { ArrowRight, Users, PartyPopper, Mic, Star, Heart, CalendarCheck, MapPin, CheckCircle2, Ticket, Globe2, Sparkles } from "lucide-react";
// import { Layout } from "@/components/Layout";
// import { CtaBanner } from "@/components/CtaBanner";
// import { FlipCard } from "@/components/FlipCard";
// import hero from "@/assets/shandis-crowd.jpg";
// import kids from "@/assets/shandis-inflatables.jpg";
// import entertainment from "@/assets/entertainment.jpeg";
// import community from "@/assets/community.jpeg";
// import corporate from "@/assets/corporate.jpeg";
// import g1 from "@/assets/gallery-1.jpg";
// import g2 from "@/assets/gallery-2.jpg";
// import gBouncy from "@/assets/shandis-inflatables.jpg";
// import splash from "@/assets/event-splash.jpg";
// import concert from "@/assets/concert.jpeg";
// import outdoor from "@/assets/outdoor.jpg";
// import taungLogo from "@/assets/taung-kids-festival-logo.jpg";
// import shandisLogo from "@/assets/shandis-logo.jpg";
// import partner1 from "@/assets/logos/partner1.png";
// import partner2 from "@/assets/logos/partner2.png";
// import partner3 from "@/assets/logos/partner3.png";
// import partner4 from "@/assets/logos/partner4.png";
// import partner5 from "@/assets/logos/partner5.png";
// import partner6 from "@/assets/logos/partner6.png";
// import partner7 from "@/assets/logos/partner7.png";
// import partner8 from "@/assets/logos/partner8.png";

// export const Route = createFileRoute("/")({
//   head: () => ({
//     meta: [
//       { title: "Shandis Events Crew — Empowering African Youth Talent" },
//       { name: "description", content: "Shandis Events Crew is a youth empowerment movement, home of the Taung Kids Festival. We create platforms for African children and young creatives through entertainment, culture and community impact." },
//       { property: "og:title", content: "Shandis Events Crew — Empowering African Youth Talent" },
//       { property: "og:description", content: "A youth empowerment movement creating platforms for African talent." },
//       { property: "og:type", content: "website" },
//     ],
//   }),
//   component: Index,
// });

// const pillars = [
//   { title: "Kiddies Events", desc: "Safe, joyful platforms where children play, dream and shine.", img: kids, icon: Heart },
//   { title: "Talent Showcases", desc: "Stages that expose young creatives to the audiences they deserve.", img: entertainment, icon: Star },
//   { title: "Comedy Shows", desc: "Discovering and developing the next generation of African comedians.", img: concert, icon: Mic },
//   { title: "Community Events", desc: "Cultural celebrations that uplift and unite our communities.", img: community, icon: Users },
//   { title: "Auditions & Development", desc: "Open doors and mentorship for young performers and artists.", img: corporate, icon: PartyPopper },
// ];

// const upcoming = [
//   { tag: "Flagship", title: "Taung Kids Festival 2026", date: "16 Dec 2026", loc: "Taung, North West", att: "20K+", desc: "Our flagship youth empowerment festival — a full day of entertainment, talent showcases, games and inspiration for kids and families.", img: gBouncy },
//   { tag: "Auditions", title: "Young Talent Auditions", date: "08 Mar 2026", loc: "Mahikeng, NW", att: "500+", desc: "Open auditions for singers, dancers, poets and performers aged 8–18. Selected talent joins our showcase tour.", img: entertainment },
//   { tag: "Comedy", title: "Shandis Comedy Night", date: "27 Jun 2026", loc: "Johannesburg, GP", att: "2K+", desc: "An evening with established headliners and rising young comedians from across the country.", img: concert },
// ];

// const partnerLogos = [partner1, partner2, partner3, partner4, partner5, partner6, partner7, partner8];

// function Index() {
//   return (
//     <Layout>
//       {/* HERO */}
//       <section className="relative min-h-[88vh] flex items-center overflow-visible bg-ink -mt-20 pt-20">
//         <img src={hero} alt="Shandis Events crowd" className="absolute inset-0 w-full h-full object-cover opacity-60" />
//         <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.6) 55%, rgba(0,0,0,0.3) 100%)" }} />
//         <div className="relative mx-auto max-w-7xl px-6 lg:px-10 py-24 w-full">
//           <div className="max-w-3xl">
//             <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur border border-white/20 rounded-full pl-2 pr-5 py-2 mb-6">
//               <img src={taungLogo} alt="Taung Kids Festival" className="h-8 w-8 rounded-full object-cover" />
//               <span className="text-white/90 text-xs font-bold tracking-widest">HOME OF THE TAUNG KIDS FESTIVAL</span>
//             </div>
//             <h1 className="text-white text-5xl md:text-7xl lg:text-[5.5rem] font-black leading-[0.95]">
//               EMPOWERING<br />
//               <span className="text-gradient-red">YOUNG AFRICAN</span><br />
//               TALENT.
//             </h1>
//             <p className="mt-6 text-xl md:text-2xl italic text-white/90 font-light">A movement, not just a moment.</p>
//             <p className="mt-5 text-white/75 max-w-xl leading-relaxed">
//                   Dedicated to creating exceptional events through expert planning, technical excellence and flawless execution.
//             </p>
//             <div className="mt-10 flex flex-wrap gap-4">
//               <Link to="/contact" className="inline-flex items-center gap-2 bg-gradient-red text-primary-foreground font-bold px-7 py-4 rounded-full shadow-red hover:scale-105 transition-smooth">
//                 BE PART OF THE EXPERIENCE <Heart className="h-4 w-4" />
//               </Link>
//               <Link to="/events" className="inline-flex items-center gap-2 bg-white/10 backdrop-blur border border-white/30 text-white font-bold px-7 py-4 rounded-full hover:bg-white/20 transition-smooth">
//                 UPCOMING EVENTS <ArrowRight className="h-4 w-4" />
//               </Link>
//             </div>

//             {/* FIX 1: reduced mt-5 → mt-2 to tighten spacing between buttons and logo */}
//             <div className="mt-2 relative z-10 translate-y-[40%]">
//               <div className="relative inline-block">
//                 <div className="absolute -inset-4 bg-gradient-to-br from-red-600 to-red-400 rounded-full blur-2xl opacity-30" />
//                 <img
//                   src={taungLogo}
//                   alt="Taung Kids Festival"
//                   className="relative h-32 w-32 rounded-full object-cover ring-4 ring-white/25 shadow-2xl"
//                 />
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* IMPACT STATS — extra top padding to accommodate the overlapping logo */}
//       <section className="bg-background pt-28 pb-16 border-b border-border">
//         <div className="mx-auto max-w-7xl px-6 lg:px-10 grid grid-cols-2 md:grid-cols-4 gap-6">
//           {[
//             { v: "20K+", l: "Children Reached", i: Heart },
//             { v: "10+", l: "Events Hosted", i: CalendarCheck },
//             { v: "20+", l: "Communities Impacted", i: MapPin },
//             { v: "10+", l: "Partners & Sponsors", i: Sparkles },
//           ].map((s) => (
//             <div key={s.l} className="text-center">
//               <div className="mx-auto h-14 w-14 rounded-2xl bg-accent flex items-center justify-center mb-3">
//                 <s.i className="h-6 w-6 text-primary" />
//               </div>
//               <div className="text-4xl font-black text-ink">{s.v}</div>
//               <div className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">{s.l}</div>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* WHAT WE DO */}
//       <section className="bg-background py-24">
//         <div className="mx-auto max-w-7xl px-6 lg:px-10">
//           <div className="text-center max-w-3xl mx-auto mb-16">
//             <p className="text-primary font-bold tracking-[0.3em] text-xs mb-3">OUR PILLARS</p>
//             <h2 className="text-4xl md:text-5xl text-ink">Platforms That Change Young Lives.</h2>
//             <div className="mt-5 h-1 w-16 bg-primary mx-auto rounded-full" />
//             <p className="mt-6 text-muted-foreground">From festivals to auditions and comedy stages — every initiative is designed to give young Africans visibility, confidence and opportunity.</p>
//           </div>
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
//             {pillars.map((s) => (
//               // FIX 3: outer card keeps overflow-visible; image wrapper changed from
//               // overflow-hidden to overflow-visible so the icon circle is never clipped.
//               // overflow-hidden + rounded-t-2xl moved onto the <img> itself to keep
//               // the photo cropped to rounded corners while letting the icon escape.
//               <div key={s.title} className="group rounded-2xl overflow-visible bg-card shadow-card hover:shadow-red hover:-translate-y-2 transition-smooth border border-border">
//                 <div className="relative aspect-square overflow-visible rounded-t-2xl">
//                   <img
//                     src={s.img}
//                     alt={s.title}
//                     loading="lazy"
//                     className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-smooth rounded-t-2xl overflow-hidden"
//                   />
//                   <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 z-10 h-12 w-12 bg-white rounded-full flex items-center justify-center shadow-card ring-2 ring-border">
//                     <s.icon className="h-5 w-5 text-primary" />
//                   </div>
//                 </div>
//                 <div className="pt-10 pb-6 px-5 text-center">
//                   <h3 className="text-sm font-bold text-ink uppercase tracking-wide leading-tight">{s.title}</h3>
//                   <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* UPCOMING / TICKETED EVENTS */}
//       <section className="bg-ink py-24">
//         <div className="mx-auto max-w-7xl px-6 lg:px-10">
//           <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
//             <div>
//               <p className="text-primary font-bold tracking-[0.3em] text-xs mb-3">UPCOMING EVENTS</p>
//               <h2 className="text-4xl md:text-5xl text-white">Get Your Tickets. Be Part Of The Story.</h2>
//               <div className="mt-5 h-1 w-16 bg-primary rounded-full" />
//             </div>
//             <a href="https://www.computicket.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-white text-ink font-bold px-6 py-3 rounded-full hover:scale-105 transition-smooth shadow-soft self-start">
//               <Ticket className="h-4 w-4 text-primary" /> BOOK ON COMPUTICKET
//             </a>
//           </div>
//           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
//             {upcoming.map((e) => (
//               <FlipCard key={e.title} data={e} />
//             ))}
//           </div>
//           <p className="text-center text-white/50 text-xs mt-10 tracking-widest">HOVER ANY CARD TO REVEAL EVENT DETAILS</p>
//         </div>
//       </section>

//       {/* TAUNG KIDS FESTIVAL FEATURE */}
//       <section className="bg-background py-24">
//         <div className="mx-auto max-w-7xl px-6 lg:px-10 grid lg:grid-cols-2 gap-16 items-center">
//           <div className="relative order-2 lg:order-1">
//             <div className="rounded-3xl overflow-hidden shadow-card aspect-[4/5]">
//               <img src={gBouncy} alt="Taung Kids Festival" className="w-full h-full object-cover" />
//             </div>
//             <div className="absolute -bottom-8 -right-4 lg:-right-8 bg-white rounded-3xl shadow-card border border-border p-5 flex items-center gap-4 max-w-xs">
//               <img src={taungLogo} alt="Taung Kids Festival" className="h-16 w-16 rounded-2xl object-cover" />
//               <div>
//                 <div className="text-xs uppercase tracking-widest text-primary font-bold">Flagship Initiative</div>
//                 <div className="text-ink font-black text-lg leading-tight">Taung Kids Festival</div>
//               </div>
//             </div>
//           </div>
//           <div className="order-1 lg:order-2">
//             <p className="text-primary font-bold tracking-[0.3em] text-xs mb-3">OUR FLAGSHIP EVENT</p>
//             <h2 className="text-4xl md:text-5xl text-ink">The Taung Kids Festival.</h2>
//             <div className="mt-5 h-1 w-16 bg-primary rounded-full" />
//             <p className="mt-6 text-muted-foreground leading-relaxed">
//               Our most beloved initiative — a vibrant celebration where thousands of children experience a day of entertainment, talent and joy. Beyond the festival, it's a year-round movement of mentorship, opportunity and visibility for young creatives.
//             </p>
//             <ul className="mt-6 space-y-3">
//               {["Talent Discovery & Mentorship", "Entertainment, Games & Giveaways", "Cultural & Creative Showcases", "Safe, Inclusive Spaces For Every Child"].map((t) => (
//                 <li key={t} className="flex items-center gap-3 text-ink"><CheckCircle2 className="h-5 w-5 text-primary" />{t}</li>
//               ))}
//             </ul>
//             <Link to="/events" className="mt-8 inline-flex items-center gap-2 bg-ink text-white font-bold px-7 py-4 rounded-full hover:scale-105 transition-smooth">
//               EXPLORE THE FESTIVAL <ArrowRight className="h-4 w-4" />
//             </Link>
//           </div>
//         </div>
//       </section>

//       {/* COMMUNITY MOMENTS */}
//       <section className="bg-ink py-24">
//         <div className="mx-auto max-w-7xl px-6 lg:px-10">
//           <div className="text-center max-w-3xl mx-auto mb-14">
//             <p className="text-primary font-bold tracking-[0.3em] text-xs mb-3">OUR MOMENTS</p>
//             <h2 className="text-4xl md:text-5xl text-white">Real Children. Real Talent. Real Impact.</h2>
//             <div className="mt-5 h-1 w-16 bg-primary mx-auto rounded-full" />
//           </div>
//           <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
//             {[g1, g2, entertainment, corporate, outdoor].map((img, i) => (
//               <div key={i} className="rounded-2xl overflow-hidden aspect-square group">
//                 <img src={img} alt="" loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-smooth" />
//               </div>
//             ))}
//           </div>
//           <div className="text-center mt-10">
//             <Link to="/gallery" className="inline-flex items-center gap-2 bg-gradient-red text-primary-foreground font-bold px-7 py-4 rounded-full shadow-red hover:scale-105 transition-smooth">
//               VIEW GALLERY <ArrowRight className="h-4 w-4" />
//             </Link>
//           </div>
//         </div>
//       </section>

//       {/* VISION / GLOBAL */}
//       <section className="relative bg-background py-24 overflow-hidden">
//         <img src={splash} alt="" className="absolute inset-0 w-full h-full object-cover opacity-10" />
//         <div className="relative mx-auto max-w-5xl px-6 lg:px-10 text-center">
//           <div className="inline-flex items-center gap-2 bg-accent text-primary font-bold text-xs tracking-widest px-4 py-2 rounded-full mb-6">
//             <Globe2 className="h-4 w-4" /> OUR GLOBAL VISION
//           </div>
//           <h2 className="text-4xl md:text-6xl text-ink leading-tight">From Taung To The World.</h2>
//           <div className="mt-5 h-1 w-16 bg-primary mx-auto rounded-full" />
//           <p className="mt-8 text-lg text-muted-foreground leading-relaxed max-w-3xl mx-auto">
//             We are building a global footprint for African youth talent — a movement that places our children, our creatives and our culture on the world stage. Every event, every audition and every partnership is a step toward that future.
//           </p>
//         </div>
//       </section>

//       {/* PARTNERS — infinite scrolling marquee */}
//       <section className="bg-background pb-20">
//         <div className="mx-auto max-w-7xl px-6 lg:px-10">
//           <div className="rounded-3xl bg-muted/50 border border-border p-10 overflow-hidden">
//             <p className="text-primary font-bold tracking-[0.3em] text-xs mb-8 text-center">TRUSTED BY GREAT PARTNERS</p>

//             {/* Marquee track — duplicate logos so the loop is seamless */}
//             <div className="relative">
//               {/* Left fade */}
//               <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 z-10"
//                 style={{ background: "linear-gradient(to right, var(--color-muted, #f3f4f6) 0%, transparent 100%)" }} />
//               {/* Right fade */}
//               <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 z-10"
//                 style={{ background: "linear-gradient(to left, var(--color-muted, #f3f4f6) 0%, transparent 100%)" }} />

//               <div
//                 className="flex items-center gap-16"
//                 style={{
//                   animation: "marquee 22s linear infinite",
//                   width: "max-content",
//                 }}
//               >
//                 {/* Render logos twice for a seamless loop */}
//                 {[...partnerLogos, ...partnerLogos].map((logo, i) => (
//                   <div key={i} className="flex-shrink-0 flex items-center justify-center">
//                     <img
//                       src={logo}
//                       alt={`Partner ${(i % partnerLogos.length) + 1}`}
//                       className="h-10 max-w-[110px] w-auto object-contain opacity-50 hover:opacity-100 grayscale hover:grayscale-0 transition-all duration-300 cursor-pointer"
//                       style={{ animationPlayState: "running" }}
//                     />
//                   </div>
//                 ))}
//               </div>
//             </div>

//             {/* Keyframe injected inline so no global CSS file is needed */}
//             <style>{`
//               @keyframes marquee {
//                 0%   { transform: translateX(0); }
//                 100% { transform: translateX(-50%); }
//               }
//               .flex:hover > * {
//                 animation-play-state: paused;
//               }
//             `}</style>

//             <div className="mt-8 text-center">
//               <Link to="/contact" className="inline-flex items-center gap-2 text-primary font-bold text-sm hover:gap-3 transition-all">
//                 BECOME A PARTNER <ArrowRight className="h-4 w-4" />
//               </Link>
//             </div>
//           </div>
//         </div>
//       </section>

//       <CtaBanner />
//       <div className="hidden">
//         <img src={shandisLogo} alt="" />
//       </div>
//     </Layout>
//   );
// }

import React from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Users, PartyPopper, Mic, Star, Heart, CalendarCheck, MapPin, CheckCircle2, Ticket, Globe2, Sparkles } from "lucide-react";
import { Layout } from "@/components/Layout";
import { CtaBanner } from "@/components/CtaBanner";
import { FlipCard } from "@/components/FlipCard";
import hero from "@/assets/shandis-crowd.jpg";
import kids from "@/assets/shandis-inflatables.jpg";
import entertainment from "@/assets/entertainment.jpeg";
import community from "@/assets/community.jpeg";
import corporate from "@/assets/corporate.jpeg";
import g1 from "@/assets/g1.jpeg";
import g2 from "@/assets/g2.jpeg";
import g3 from "@/assets/g3.jpeg";
import g4 from "@/assets/g4.jpeg";
import g5 from "@/assets/g5.jpeg";
import gBouncy from "@/assets/shandis-inflatables.jpg";
import splash from "@/assets/event-splash.jpg";
import concert from "@/assets/concert.jpeg";
import outdoor from "@/assets/outdoor.jpg";
import taungLogo from "@/assets/taung-kids-festival-logo.jpg";
import shandisLogo from "@/assets/shandis-logo.jpg";
import c1 from "@/assets/Card1.jpg"
import c2 from "@/assets/Card2.jpg"
import c3 from "@/assets/Card3.jpg"
import partner1 from "@/assets/logos/partner1.png";
import partner2 from "@/assets/logos/partner2.png";
import partner3 from "@/assets/logos/partner3.png";
import partner4 from "@/assets/logos/partner4.png";
import partner5 from "@/assets/logos/partner5.png";
import partner6 from "@/assets/logos/partner6.png";
import partner7 from "@/assets/logos/partner7.png";
import partner8 from "@/assets/logos/partner8.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Shandis Events Crew — Empowering African Youth Talent" },
      { name: "description", content: "Shandis Events Crew is a youth empowerment movement, home of the Taung Kids Festival. We create platforms for African children and young creatives through entertainment, culture and community impact." },
      { property: "og:title", content: "Shandis Events Crew — Empowering African Youth Talent" },
      { property: "og:description", content: "A youth empowerment movement creating platforms for African talent." },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Index,
});

const pillars = [
  { title: "SAFE & SOULFUL ENTERTAINMENT FOR CHILDREN", desc: " Fun-filled experiences that inspire growth and self-expression.", img: kids, icon: Heart },
  { title: " EXPANDING OUR FOOTPRINT OF HOPE", desc: "Expanding access to platforms where children can shine.", img: entertainment, icon: Star },
  { title: "EXCELLENCE IN EVERY EXPERIENCE", desc: "Raising the standard for every event, every time.", img: concert, icon: Mic },
  { title: "BUILDING SUSTAINABLY FOR TOMORROW", desc: "Growing responsibly through smart, sustainable solutions.", img: community, icon: Users },
  { title: "Auditions & Development", desc: "Open doors and mentorship for young performers and artists.", img: corporate, icon: PartyPopper },
];

const upcoming = [
  { tag: "Flagship", title: "Taung Kids Festival 2026", date: "18 Dec 2026", loc: "Taung, North West", att: "4000+", desc: "Our flagship event— a full day of entertainment, talent showcases, games and inspiration for kids and families.", img: c1 },
  { tag: "Auditions", title: "Young Talent Auditions", date: "08 Mar 2026", loc: "Mmabana Taung Arts and Cultural Centre ", att: "1000+", desc: "Open auditions for singers, dancers, poets and performers aged 8–18. Selected talent joins our showcase tour.", img: c2 },
  { tag: "Comedy", title: "Shandis Comedy Night", date: "27 Jun 2026", loc: "Taung NW", att: "1000+", desc: "An evening with established headliners and rising young comedians from across the country.", img: c3 },
];

const partnerLogos = [partner1, partner2, partner3, partner4, partner5, partner6, partner7, partner8];

const phases = [
  {
    number: "01",
    title: "Talent Search",
    desc: "We travel to schools and villages across the Greater Taung Local Municipality, engaging with young people directly in their communities. Social media campaigns allow participants to submit clips showcasing their talents.",
  },
  {
    number: "02",
    title: "Auditions",
    desc: "A selection process at Mmabana Taung brings together the most promising talents in categories like traditional dance, poetry, jazz, marimba, singing, dancing and deejaying. Auditions are not just about competition — they're a space for learning, networking and growth.",
  },
  {
    number: "03",
    title: "The Main Event",
    desc: "The annual Taung Kids Festival is a high-energy celebration of creativity and culture. Winners and standout performers from the auditions take centre stage, drawing an audience of families, community leaders and industry stakeholders.",
  },
];

function CollapsibleNarrative() {
  const [expanded, setExpanded] = React.useState(false);

  return (
    <div className="mt-6">
      {/* Always visible: short summary */}
      <p className="text-muted-foreground leading-relaxed">
        Our most beloved initiative — a vibrant celebration where thousands of children experience a day of entertainment, talent and joy. Beyond the festival, it's a year-round movement of mentorship, opportunity and visibility for young creatives.
      </p>

      {/* Bullet points — visible only when collapsed */}
      <div
        className={`overflow-hidden transition-all duration-500 ease-in-out ${
          expanded ? "max-h-0 opacity-0 mt-0" : "max-h-[300px] opacity-100 mt-4"
        }`}
      >
        <ul className="space-y-3">
          {[
            "Talent Discovery & Mentorship",
            "Entertainment, Games & Giveaways",
            "Cultural & Creative Showcases",
            "Safe, Inclusive Spaces For Every Child",
          ].map((t) => (
            <li key={t} className="flex items-center gap-3 text-ink">
              <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
              {t}
            </li>
          ))}
        </ul>
      </div>

      {/* Full narrative — visible only when expanded */}
      <div
        className={`overflow-hidden transition-all duration-500 ease-in-out ${
          expanded ? "max-h-[700px] opacity-100 mt-4" : "max-h-0 opacity-0"
        }`}
      >
        <p className="text-muted-foreground leading-relaxed">
          The Taung Kids Festival was created from a simple but powerful belief that every child deserves a space where joy is not a luxury, but a lived experience. It is a day dedicated to giving children the freedom to play, explore and simply be children, in an environment that is safe, vibrant and full of life.
        </p>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          For many families, the festival represents more than entertainment. It is an opportunity to create lasting memories, strengthen community bonds and give children experiences that affirm their sense of worth and belonging. It is a moment where laughter replaces pressure and where children are reminded that their happiness matters.
        </p>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          The festival also serves as a platform for community inclusion and participation. Local talent is showcased, small businesses are given visibility and service providers are integrated into an ecosystem that supports local economic activity while delivering a meaningful public experience.
        </p>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          At its core, the Taung Kids Festival is about intentional impact. It brings together children, parents, partners and stakeholders in a shared commitment to invest in the next generation through joy, culture and connection. It is not only an event, but a community-driven initiative that reflects what is possible when people and partners choose to show up for something bigger than themselves.
        </p>
      </div>

      <button
        onClick={() => setExpanded(!expanded)}
        className="mt-5 inline-flex items-center gap-2 text-primary font-bold text-sm hover:gap-3 transition-all"
      >
        {expanded ? "READ LESS" : "READ MORE"}
        <ArrowRight
          className={`h-4 w-4 transition-transform duration-300 ${
            expanded ? "-rotate-90" : "rotate-90"
          }`}
        />
      </button>
    </div>
  );
}

function Index() {
  return (
    <Layout>
      {/* HERO */}
      <section className="relative min-h-[88vh] flex items-center overflow-visible bg-ink -mt-20 pt-20">
        <img src={hero} alt="Shandis Events crowd" className="absolute inset-0 w-full h-full object-cover opacity-60" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.6) 55%, rgba(0,0,0,0.3) 100%)" }} />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-10 py-24 w-full">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur border border-white/20 rounded-full pl-2 pr-5 py-2 mb-6">
              <img src={taungLogo} alt="Taung Kids Festival" className="h-8 w-8 rounded-full object-cover" />
              <span className="text-white/90 text-xs font-bold tracking-widest">HOME OF THE TAUNG KIDS FESTIVAL</span>
            </div>
            <h1 className="text-white text-5xl md:text-7xl lg:text-[5.5rem] font-black leading-[0.95]">
              EMPOWERING<br />
              <span className="text-gradient-red">YOUNG AFRICAN</span><br />
              TALENT.
            </h1>
            <p className="mt-6 text-xl md:text-2xl italic text-white/90 font-light">A movement, not just a moment.</p>
            <p className="mt-5 text-white/75 max-w-xl leading-relaxed">
              Dedicated to creating exceptional events through expert planning, technical excellence and flawless execution.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link to="/contact" className="inline-flex items-center gap-2 bg-gradient-red text-primary-foreground font-bold px-7 py-4 rounded-full shadow-red hover:scale-105 transition-smooth">
                BE PART OF THE EXPERIENCE <Heart className="h-4 w-4" />
              </Link>
              <Link to="/events" className="inline-flex items-center gap-2 bg-white/10 backdrop-blur border border-white/30 text-white font-bold px-7 py-4 rounded-full hover:bg-white/20 transition-smooth">
                UPCOMING EVENTS <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-2 relative z-10 translate-y-[40%]">
              <div className="relative inline-block">
                <div className="absolute -inset-4 bg-gradient-to-br from-red-600 to-red-400 rounded-full blur-2xl opacity-30" />
                <img
                  src={taungLogo}
                  alt="Taung Kids Festival"
                  className="relative h-32 w-32 rounded-full object-cover ring-4 ring-white/25 shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* IMPACT STATS */}
      <section className="bg-background pt-28 pb-16 border-b border-border">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { v: "20K+", l: "Children Reached", i: Heart },
            { v: "10+", l: "Events Hosted", i: CalendarCheck },
            { v: "20+", l: "Communities Impacted", i: MapPin },
            { v: "10+", l: "Partners & Sponsors", i: Sparkles },
          ].map((s) => (
            <div key={s.l} className="text-center">
              <div className="mx-auto h-14 w-14 rounded-2xl bg-accent flex items-center justify-center mb-3">
                <s.i className="h-6 w-6 text-primary" />
              </div>
              <div className="text-4xl font-black text-ink">{s.v}</div>
              <div className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* WHAT WE DO */}
      <section className="bg-background py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-primary font-bold tracking-[0.3em] text-xs mb-3">OUR PILLARS</p>
            <h2 className="text-4xl md:text-5xl text-ink">Platforms That Change Young Lives.</h2>
            <div className="mt-5 h-1 w-16 bg-primary mx-auto rounded-full" />
            <p className="mt-6 text-muted-foreground">From festivals to auditions and comedy stages — every initiative is designed to give young Africans visibility, confidence and opportunity.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {pillars.map((s) => (
              <div key={s.title} className="group rounded-2xl overflow-visible bg-card shadow-card hover:shadow-red hover:-translate-y-2 transition-smooth border border-border">
                <div className="relative aspect-square overflow-visible rounded-t-2xl">
                  <img
                    src={s.img}
                    alt={s.title}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-smooth rounded-t-2xl overflow-hidden"
                  />
                  <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 z-10 h-12 w-12 bg-white rounded-full flex items-center justify-center shadow-card ring-2 ring-border">
                    <s.icon className="h-5 w-5 text-primary" />
                  </div>
                </div>
                <div className="pt-10 pb-6 px-5 text-center">
                  <h3 className="text-sm font-bold text-ink uppercase tracking-wide leading-tight">{s.title}</h3>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* UPCOMING / TICKETED EVENTS */}
      <section className="bg-ink py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div>
              <p className="text-primary font-bold tracking-[0.3em] text-xs mb-3">UPCOMING EVENTS</p>
              <h2 className="text-4xl md:text-5xl text-white">Get Your Tickets. Be Part Of The Story.</h2>
              <div className="mt-5 h-1 w-16 bg-primary rounded-full" />
            </div>
            <a href="https://www.computicket.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-white text-ink font-bold px-6 py-3 rounded-full hover:scale-105 transition-smooth shadow-soft self-start">
              <Ticket className="h-4 w-4 text-primary" /> BOOK ON COMPUTICKET
            </a>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
            {upcoming.map((e) => (
              <FlipCard key={e.title} data={{ ...e, hideViewButton: true }} />
            ))}
          </div>
          <p className="text-center text-white/50 text-xs mt-10 tracking-widest">HOVER ANY CARD TO REVEAL EVENT DETAILS</p>
        </div>
      </section>

      {/* TAUNG KIDS FESTIVAL FEATURE */}
      <section className="bg-background py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">

          {/* Top: image + narrative side by side */}
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Image column */}
            <div className="relative order-2 lg:order-1">
              <div className="rounded-3xl overflow-hidden shadow-card aspect-[4/5]">
                <img src={gBouncy} alt="Taung Kids Festival" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-8 -right-4 lg:-right-8 bg-white rounded-3xl shadow-card border border-border p-5 flex items-center gap-4 max-w-xs">
                <img src={taungLogo} alt="Taung Kids Festival" className="h-16 w-16 rounded-2xl object-cover" />
                <div>
                  <div className="text-xs uppercase tracking-widest text-primary font-bold">Flagship Initiative</div>
                  <div className="text-ink font-black text-lg leading-tight">Taung Kids Festival</div>
                </div>
              </div>
            </div>

            {/* Text column */}
            <div className="order-1 lg:order-2">
              <p className="text-primary font-bold tracking-[0.3em] text-xs mb-3">OUR FLAGSHIP EVENT</p>
              <h2 className="text-4xl md:text-5xl text-ink">The Taung Kids Festival.</h2>
              <div className="mt-5 h-1 w-16 bg-primary rounded-full" />
              <CollapsibleNarrative />
            </div>
          </div>

          {/* HOW IT WORKS — 3 phase step cards */}
          <div className="mt-24">
            <div className="text-center mb-14">
              <p className="text-primary font-bold tracking-[0.3em] text-xs mb-3">A YEAR-ROUND PROGRAMME</p>
              <h3 className="text-3xl md:text-4xl text-ink">How It Works.</h3>
              <div className="mt-4 h-1 w-16 bg-primary mx-auto rounded-full" />
              <p className="mt-5 text-muted-foreground max-w-2xl mx-auto">
                The Taung Kids Festival is a multi-phase programme that spans an entire year, culminating in a spectacular main event.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 relative">
              <div className="hidden md:block absolute top-10 left-[calc(16.667%+1rem)] right-[calc(16.667%+1rem)] h-px bg-border z-0" />
              {phases.map((phase) => (
                <div key={phase.number} className="relative z-10 bg-card border border-border rounded-3xl p-8 shadow-card hover:shadow-red hover:-translate-y-1 transition-smooth flex flex-col">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="h-12 w-12 rounded-2xl bg-primary flex items-center justify-center flex-shrink-0 shadow-red">
                      <CheckCircle2 className="h-5 w-5 text-white" />
                    </div>
                    <span className="text-4xl font-black text-ink/10 leading-none">{phase.number}</span>
                  </div>
                  <h4 className="text-lg font-black text-ink uppercase tracking-wide mb-3">{phase.title}</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed flex-1">{phase.desc}</p>
                </div>
              ))}
            </div>

            <div className="text-center mt-12">
              <Link to="/events" className="inline-flex items-center gap-2 bg-ink text-white font-bold px-7 py-4 rounded-full hover:scale-105 transition-smooth">
                EXPLORE THE FESTIVAL <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* COMMUNITY MOMENTS */}
      <section className="bg-ink py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <p className="text-primary font-bold tracking-[0.3em] text-xs mb-3">OUR MOMENTS</p>
            <h2 className="text-4xl md:text-5xl text-white">Real Children. Real Talent. Real Impact.</h2>
            <div className="mt-5 h-1 w-16 bg-primary mx-auto rounded-full" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {[g1, g2, g3, g4, g5].map((img, i) => (
              <div key={i} className="rounded-2xl overflow-hidden aspect-square group">
                <img src={img} alt="" loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-smooth" />
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/gallery" className="inline-flex items-center gap-2 bg-gradient-red text-primary-foreground font-bold px-7 py-4 rounded-full shadow-red hover:scale-105 transition-smooth">
              VIEW GALLERY <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* VISION / GLOBAL */}
      <section className="relative bg-background py-24 overflow-hidden">
        <img src={splash} alt="" className="absolute inset-0 w-full h-full object-cover opacity-10" />
        <div className="relative mx-auto max-w-5xl px-6 lg:px-10 text-center">
          <div className="inline-flex items-center gap-2 bg-accent text-primary font-bold text-xs tracking-widest px-4 py-2 rounded-full mb-6">
            <Globe2 className="h-4 w-4" /> OUR GLOBAL VISION
          </div>
          <h2 className="text-4xl md:text-6xl text-ink leading-tight">From Taung To The World.</h2>
          <div className="mt-5 h-1 w-16 bg-primary mx-auto rounded-full" />
          <p className="mt-8 text-lg text-muted-foreground leading-relaxed max-w-3xl mx-auto">
            We are building a global footprint for African youth talent — a movement that places our children, our creatives and our culture on the world stage. Every event, every audition and every partnership is a step toward that future.
          </p>
        </div>
      </section>

      {/* PARTNERS — infinite scrolling marquee */}
      <section className="bg-background pb-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="rounded-3xl bg-muted/50 border border-border p-10 overflow-hidden">
            <p className="text-primary font-bold tracking-[0.3em] text-xs mb-8 text-center">TRUSTED BY GREAT PARTNERS</p>
            <div className="relative">
              <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 z-10"
                style={{ background: "linear-gradient(to right, var(--color-muted, #f3f4f6) 0%, transparent 100%)" }} />
              <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 z-10"
                style={{ background: "linear-gradient(to left, var(--color-muted, #f3f4f6) 0%, transparent 100%)" }} />
              <div
                className="flex items-center gap-16"
                style={{ animation: "marquee 22s linear infinite", width: "max-content" }}
              >
                {[...partnerLogos, ...partnerLogos].map((logo, i) => (
                  <div key={i} className="flex-shrink-0 flex items-center justify-center">
                    <img
                      src={logo}
                      alt={`Partner ${(i % partnerLogos.length) + 1}`}
                      className="h-10 max-w-[110px] w-auto object-contain opacity-50 hover:opacity-100 grayscale hover:grayscale-0 transition-all duration-300 cursor-pointer"
                    />
                  </div>
                ))}
              </div>
            </div>
            <style>{`
              @keyframes marquee {
                0%   { transform: translateX(0); }
                100% { transform: translateX(-50%); }
              }
              .flex:hover > * {
                animation-play-state: paused;
              }
            `}</style>
            <div className="mt-8 text-center">
              <Link to="/contact" className="inline-flex items-center gap-2 text-primary font-bold text-sm hover:gap-3 transition-all">
                BECOME A PARTNER <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
      <div className="hidden">
        <img src={shandisLogo} alt="" />
      </div>
    </Layout>
  );
}