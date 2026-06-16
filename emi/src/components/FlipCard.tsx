import { Link } from "@tanstack/react-router";
import { ArrowRight, Calendar, MapPin, Users } from "lucide-react";

export type FlipCardData = {
  img: string;
  title: string;
  date?: string;
  loc?: string;
  att?: string;
  desc: string;
  tag?: string;
  hideViewButton?: boolean;
};

export function FlipCard({ data }: { data: FlipCardData }) {
  return (
    <div className="group [perspective:1200px] h-[420px]">
      <div className="relative h-full w-full transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
        {/* Front */}
        <div className="absolute inset-0 rounded-3xl overflow-hidden shadow-card border border-border [backface-visibility:hidden]">
          <img src={data.img} alt={data.title} loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
          {data.tag && (
            <span className="absolute top-4 left-4 bg-gradient-red text-white text-[10px] font-black tracking-widest px-3 py-1.5 rounded-full shadow-red">
              {data.tag.toUpperCase()}
            </span>
          )}
          <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
            {data.date && (
              <div className="flex items-center gap-2 text-xs font-bold text-primary mb-2">
                <Calendar className="h-3.5 w-3.5" />{data.date}
              </div>
            )}
            <h3 className="text-2xl font-black leading-tight">{data.title}</h3>
            {data.loc && (
              <div className="mt-2 flex items-center gap-1.5 text-sm text-white/75">
                <MapPin className="h-3.5 w-3.5 text-primary" />{data.loc}
              </div>
            )}
            <p className="mt-3 text-xs text-white/60 uppercase tracking-widest">Hover to learn more →</p>
          </div>
        </div>

        {/* Back */}
        <div className="absolute inset-0 rounded-3xl bg-ink text-white p-7 flex flex-col [transform:rotateY(180deg)] [backface-visibility:hidden] border border-primary/40 shadow-red">
          <h3 className="text-xl font-black text-primary">{data.title}</h3>
          <div className="mt-2 h-0.5 w-10 bg-primary rounded-full" />
          <p className="mt-4 text-sm text-white/80 leading-relaxed flex-1">{data.desc}</p>
          <div className="grid grid-cols-2 gap-3 my-5 text-center">
            {data.att && (
              <div className="rounded-xl bg-white/5 py-3">
                <Users className="h-4 w-4 text-primary mx-auto mb-1" />
                <div className="text-lg font-black">{data.att}</div>
                <div className="text-[10px] text-white/50 tracking-widest">REACHED</div>
              </div>
            )}
            {data.date && (
              <div className="rounded-xl bg-white/5 py-3">
                <Calendar className="h-4 w-4 text-primary mx-auto mb-1" />
                <div className="text-sm font-black">{data.date}</div>
                <div className="text-[10px] text-white/50 tracking-widest">DATE</div>
              </div>
            )}
          </div>
          {!data.hideViewButton && (
            <Link to="/contact" className="inline-flex items-center justify-center gap-2 bg-gradient-red text-white font-bold px-5 py-3 rounded-full shadow-red hover:scale-105 transition-smooth text-sm">
              VIEW EVENT <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}