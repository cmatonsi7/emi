import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, Heart } from "lucide-react";
import logo from "@/assets/shandis-logo.jpg";

const links = [
  { to: "/", label: "Home" },
  { to: "/events", label: "Events" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Partner" },
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [lastY, setLastY] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (y < 80) setHidden(false);
      else if (y > lastY + 8) setHidden(true);
      else if (y < lastY - 8) setHidden(false);
      setLastY(y);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [lastY]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-black/60 backdrop-blur-md border-b border-white/5 transition-transform duration-500 ${
        hidden && !open ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <img src={logo} alt="Shandis Events Crew" className="h-11 w-11 rounded-full object-cover ring-2 ring-primary/40" />
          <div className="flex flex-col leading-none">
            <span className="text-lg font-black tracking-tight text-primary">SHANDIS</span>
            <span className="text-[9px] tracking-[0.3em] text-white/70">EVENTS CREW</span>
          </div>
        </Link>
        <nav className="hidden md:flex items-center gap-10">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: l.to === "/" }}
              className="text-sm font-semibold tracking-wide text-white/85 hover:text-white relative py-2 transition-smooth [&[data-status=active]]:text-white [&[data-status=active]]:after:content-[''] [&[data-status=active]]:after:absolute [&[data-status=active]]:after:left-0 [&[data-status=active]]:after:right-0 [&[data-status=active]]:after:-bottom-1 [&[data-status=active]]:after:h-0.5 [&[data-status=active]]:after:bg-primary"
            >
              {l.label.toUpperCase()}
            </Link>
          ))}
        </nav>
        <Link
          to="/contact"
          className="hidden md:inline-flex items-center gap-2 bg-gradient-red text-primary-foreground font-bold text-sm px-6 py-3 rounded-full shadow-red hover:scale-105 transition-smooth"
        >
          PARTNER WITH US <Heart className="h-4 w-4" />
        </Link>
        <button onClick={() => setOpen(!open)} className="md:hidden text-white p-2">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
       <div className="md:hidden bg-black/70 backdrop-blur-md border-t border-white/10 px-6 py-6 space-y-4">
          {links.map((l) => (
            <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="block text-white font-semibold">
              {l.label}
            </Link>
          ))}
          <Link to="/contact" onClick={() => setOpen(false)} className="inline-flex items-center gap-2 bg-gradient-red text-primary-foreground font-bold px-5 py-3 rounded-full">
            PARTNER WITH US <Heart className="h-4 w-4" />
          </Link>
        </div>
      )}
    </header>
  );
}