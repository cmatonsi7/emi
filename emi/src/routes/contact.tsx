import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { CtaBanner } from "@/components/CtaBanner";
import { Phone, Mail, MapPin, Clock, ShieldCheck, ArrowRight } from "lucide-react";
import { useState } from "react";
import concert from "@/assets/contact.jpg";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Shandis Events" },
      { name: "description", content: "Have a question, collaboration idea or want to book an event? Get in touch with the Shandis Events team." },
      { property: "og:title", content: "Contact — Shandis Events" },
      { property: "og:description", content: "Let's create something unforgettable together." },
    ],
  }),
  component: ContactPage,
});

const info = [
  { icon: Phone, title: "Phone", value: "+27 71 936 7763" },
  { icon: Mail, title: "Email", value: "info@shandis.co.za" },
  { icon: MapPin, title: "Location", value: "Taung, North West\nSouth Africa" },
  { icon: Clock, title: "Business Hours", value: "Mon – Fri: 08:00 – 17:00\nSat: 09:00 – 14:00\nSun: Closed" },
];

function ContactPage() {
  const [sent, setSent] = useState(false);
  return (
    <Layout>
      <section className="bg-background pt-20 pb-12">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 text-center">
          <p className="text-primary font-bold tracking-[0.3em] text-xs mb-3">CONTACT US</p>
          <h1 className="text-4xl md:text-6xl text-ink">Let's Create Something Unforgettable</h1>
          <div className="mt-5 h-1 w-16 bg-primary mx-auto rounded-full" />
          <p className="mt-6 text-muted-foreground max-w-2xl mx-auto">
            Have a question, collaboration idea or want to book an event? We'd love to hear from you. Get in touch with our team.
          </p>
        </div>
      </section>

      <section className="bg-background pb-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 grid lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2 space-y-1">
            <h2 className="text-2xl font-bold text-ink mb-2">Get In Touch</h2>
            <div className="h-1 w-12 bg-primary rounded-full mb-8" />
            <div className="divide-y divide-border bg-card rounded-2xl shadow-card border border-border">
              {info.map((i) => (
                <div key={i.title} className="flex gap-4 p-5">
                  <div className="h-11 w-11 rounded-full bg-gradient-red shrink-0 flex items-center justify-center shadow-red">
                    <i.icon className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <div className="font-bold text-ink">{i.title}</div>
                    <div className="text-sm text-muted-foreground whitespace-pre-line">{i.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <form
            onSubmit={(e) => { e.preventDefault(); setSent(true); }}
            className="lg:col-span-3 bg-card rounded-3xl shadow-card border border-border p-8"
          >
            <h2 className="text-2xl font-bold text-ink mb-2">Send Us a Message</h2>
            <div className="h-1 w-12 bg-primary rounded-full mb-6" />
            <div className="grid sm:grid-cols-2 gap-4">
              <Input placeholder="Your Name *" required />
              <Input placeholder="Email Address *" type="email" required />
            </div>
            <div className="mt-4 grid gap-4">
              <Input placeholder="Phone Number" />
              <Input placeholder="Subject" />
              <textarea rows={5} placeholder="Your Message *" required className="w-full rounded-xl border border-border px-4 py-3 text-ink placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-smooth" />
            </div>
            <button type="submit" className="mt-5 w-full inline-flex items-center justify-center gap-2 bg-gradient-red text-primary-foreground font-bold px-7 py-4 rounded-full shadow-red hover:scale-[1.01] transition-smooth">
              {sent ? "MESSAGE SENT ✓" : "SEND MESSAGE"} <ArrowRight className="h-4 w-4" />
            </button>
            <p className="mt-4 text-xs text-muted-foreground flex items-center gap-2 justify-center">
              <ShieldCheck className="h-4 w-4 text-primary" /> We respect your privacy. Your information is safe with us.
            </p>
          </form>
        </div>
      </section>

      <section className="bg-background pb-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 grid md:grid-cols-2 gap-6 items-stretch">
          <div className="rounded-3xl overflow-hidden shadow-card">
            <img src={concert} alt="Live event" loading="lazy" className="w-full h-full object-cover aspect-[4/3]" />
          </div>
          <div className="rounded-3xl bg-card border border-border shadow-card p-8 flex flex-col justify-center">
            <h3 className="text-3xl font-bold text-ink">Let's Bring Your Vision to Life</h3>
            <p className="mt-4 text-muted-foreground">Whether it's a kids festival, community celebration, corporate event or outdoor adventure, Shandis Events is here to make it happen.</p>
            <a href="#contact" className="mt-6 inline-flex w-fit items-center gap-2 border-2 border-primary text-primary font-bold px-6 py-3 rounded-full hover:bg-primary hover:text-primary-foreground transition-smooth">
              BOOK AN EVENT <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      <section className="bg-background pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="rounded-3xl overflow-hidden shadow-card border border-border">
            <iframe
              title="Shandis Events Location"
              src="https://www.openstreetmap.org/export/embed.html?bbox=24.74%2C-27.56%2C24.82%2C-27.50&layer=mapnik&marker=-27.5333%2C24.7833"
              className="w-full h-[400px] border-0"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <CtaBanner />
    </Layout>
  );
}

function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className="w-full rounded-xl border border-border px-4 py-3 text-ink placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-smooth" />;
}