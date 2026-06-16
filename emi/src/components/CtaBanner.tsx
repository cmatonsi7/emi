import { Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";

export function CtaBanner() {
  return (
    <section className="relative overflow-hidden bg-gradient-red">
      <div className="absolute inset-0 opacity-20" style={{
        backgroundImage: "radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 30%, white 1px, transparent 1px)",
        backgroundSize: "60px 60px"
      }} />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10 py-16 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="text-primary-foreground">
          <h3 className="text-3xl md:text-4xl font-black">Join The Shandis Movement.</h3>
          <p className="mt-3 text-white/85 max-w-xl">Help us empower young African talent. Become a partner, sponsor or supporter and create lasting impact in our communities.</p>
        </div>
        <Link to="/contact" className="shrink-0 inline-flex items-center gap-2 bg-ink text-white font-bold px-7 py-4 rounded-full hover:scale-105 transition-smooth shadow-soft">
          PARTNER WITH US <Heart className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}