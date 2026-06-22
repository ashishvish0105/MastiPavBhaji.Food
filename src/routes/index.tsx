import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Flame, Phone, MapPin, Clock, Instagram, Facebook, Twitter,
  Leaf, Heart, Zap, MessageCircle, UtensilsCrossed, Menu, X,
} from "lucide-react";

import heroImg from "@/assets/hero-pavbhaji.jpg";
import smallImg from "@/assets/menu-pavbhaji-small.jpg";
import largeImg from "@/assets/menu-pavbhaji-large.jpg";
import pulavImg from "@/assets/menu-pulav.jpg";
import comboImg from "@/assets/menu-combo.jpg";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import g5 from "@/assets/gallery-5.jpg";
import g6 from "@/assets/gallery-6.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Masti Pav Bhaji — Mumbai-Style Pav Bhaji & Pulav" },
      { name: "description", content: "Delicious Mumbai-style Pav Bhaji & Pulav, made fresh daily with authentic spices. Order now from Masti Pav Bhaji." },
      { property: "og:title", content: "Masti Pav Bhaji — Mumbai-Style Pav Bhaji & Pulav" },
      { property: "og:description", content: "Authentic Mumbai street food, freshly made and bursting with flavor." },
      { property: "og:image", content: heroImg },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap" },
    ],
  }),
  component: Home,
});

const menu = [
  { name: "Pav Bhaji (Small)", price: 70, img: smallImg, desc: "Fresh buttery pav served with flavorful bhaji." },
  { name: "Pav Bhaji (Large)", price: 140, img: largeImg, desc: "Extra serving of rich and spicy bhaji with soft pav." },
  { name: "Pulav", price: 100, img: pulavImg, desc: "Aromatic rice cooked with vegetables and special spices." },
  { name: "Combo (Pav Bhaji + Pulav)", price: 150, img: comboImg, desc: "Best value meal — Pav Bhaji and Pulav together.", badge: "Best Seller 🔥" },
];

const features = [
  { icon: Leaf, title: "Fresh Ingredients", desc: "Hand-picked vegetables & spices, prepped every single morning." },
  { icon: Heart, title: "Authentic Mumbai Taste", desc: "The buttery, spicy, smoky flavor of the city's iconic street food." },
  { icon: Zap, title: "Fast Service", desc: "Hot off the tava in minutes — perfect for lunch breaks & quick bites." },
];

const gallery = [g1, g2, g3, g4, g5, g6];

function Home() {
  const [open, setOpen] = useState(false);
  const nav = [
    { href: "#home", label: "Home" },
    { href: "#menu", label: "Menu" },
    { href: "#features", label: "Why Us" },
    { href: "#gallery", label: "Gallery" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* NAV */}
      <header className="fixed top-0 inset-x-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-2 font-extrabold text-lg">
            <span className="grid place-items-center size-9 rounded-full bg-[image:var(--gradient-warm)] text-primary-foreground shadow-[var(--shadow-warm)]">
              <UtensilsCrossed className="size-5" />
            </span>
            <span>Masti <span className="text-primary">Pav Bhaji</span></span>
          </a>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            {nav.map(n => (
              <a key={n.href} href={n.href} className="hover:text-primary transition-colors">{n.label}</a>
            ))}
            <a href="#menu" className="px-4 py-2 rounded-full bg-primary text-primary-foreground font-semibold hover:opacity-90 transition">Order Now</a>
          </nav>
          <button className="md:hidden p-2" onClick={() => setOpen(!open)} aria-label="Toggle menu">
            {open ? <X /> : <Menu />}
          </button>
        </div>
        {open && (
          <div className="md:hidden border-t border-border bg-background">
            <div className="px-4 py-3 flex flex-col gap-2">
              {nav.map(n => (
                <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="py-2 font-medium">{n.label}</a>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* HERO */}
      <section id="home" className="relative min-h-[100svh] flex items-center pt-16 overflow-hidden">
        <img src={heroImg} alt="Mumbai-style pav bhaji" width={1920} height={1280} className="absolute inset-0 size-full object-cover" />
        <div className="absolute inset-0 bg-[image:var(--gradient-hero)]" />
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 text-primary-foreground">
          <div className="max-w-2xl animate-[fade-in-up_0.8s_ease-out_both]">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/95 text-accent-foreground text-xs font-bold uppercase tracking-wider">
              <Flame className="size-3.5" /> Mumbai's Favorite Since Day One
            </span>
            <h1 className="mt-5 text-5xl sm:text-6xl md:text-7xl font-extrabold leading-[1.05] text-white">
              Masti <span className="block text-accent">Pav Bhaji</span>
            </h1>
            <p className="mt-5 text-lg sm:text-xl text-white/90 max-w-xl">
              Delicious Mumbai-Style Pav Bhaji & Pulav — buttery, spicy, and freshly cooked on a sizzling tava just for you.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#menu" className="group inline-flex items-center gap-2 px-7 py-4 rounded-full bg-primary text-primary-foreground font-bold shadow-[var(--shadow-warm)] hover:scale-105 transition">
                View Menu
                <UtensilsCrossed className="size-5 group-hover:rotate-12 transition" />
              </a>
              <a href="#contact" className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-white/10 backdrop-blur border border-white/30 text-white font-semibold hover:bg-white/20 transition">
                Visit Us
              </a>
            </div>
            <div className="mt-10 flex flex-wrap gap-8 text-sm text-white/85">
              <div><span className="block text-2xl font-extrabold text-accent">10k+</span> Happy Customers</div>
              <div><span className="block text-2xl font-extrabold text-accent">4.9★</span> Avg Rating</div>
              <div><span className="block text-2xl font-extrabold text-accent">5–11 PM</span> Open Daily</div>
            </div>
          </div>
        </div>
      </section>

      {/* MENU */}
      <section id="menu" className="py-24 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-primary font-bold uppercase tracking-widest text-sm">Our Menu</span>
            <h2 className="mt-3 text-4xl md:text-5xl">Made fresh. Served hot.</h2>
            <p className="mt-4 text-muted-foreground">Pick your favorite — every dish is prepared the moment you order.</p>
          </div>

          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {menu.map((item, i) => (
              <article
                key={item.name}
                className="group relative bg-card rounded-3xl overflow-hidden border border-border/60 shadow-sm hover:shadow-[var(--shadow-glow)] hover:-translate-y-2 transition-all duration-300"
                style={{ animation: `fade-in-up 0.6s ease-out ${i * 0.1}s both` }}
              >
                {item.badge && (
                  <div className="absolute top-4 left-4 z-10 px-3 py-1.5 rounded-full bg-[image:var(--gradient-warm)] text-primary-foreground text-xs font-bold shadow-[var(--shadow-warm)] animate-[pop_0.4s_ease-out]">
                    {item.badge}
                  </div>
                )}
                <div className="aspect-square overflow-hidden">
                  <img src={item.img} alt={item.name} width={800} height={800} loading="lazy"
                    className="size-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-bold">{item.name}</h3>
                  <p className="mt-1.5 text-sm text-muted-foreground line-clamp-2">{item.desc}</p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="inline-flex items-baseline gap-1 px-3 py-1.5 rounded-full bg-accent/30 text-foreground font-extrabold">
                      ₹{item.price}
                    </span>
                    <button className="text-sm font-semibold text-primary hover:underline">Add +</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="py-24 px-4 sm:px-6 bg-[image:var(--gradient-sunshine)]/40 relative overflow-hidden">
        <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_20%_20%,var(--accent),transparent_50%),radial-gradient(circle_at_80%_80%,var(--secondary),transparent_50%)]" />
        <div className="max-w-7xl mx-auto relative">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-primary font-bold uppercase tracking-widest text-sm">Why Us</span>
            <h2 className="mt-3 text-4xl md:text-5xl">Crafted with care, every single plate.</h2>
          </div>
          <div className="mt-14 grid md:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <div
                key={f.title}
                className="bg-card rounded-3xl p-8 border border-border/60 hover:shadow-[var(--shadow-warm)] transition-shadow"
                style={{ animation: `fade-in-up 0.6s ease-out ${i * 0.12}s both` }}
              >
                <div className="size-14 rounded-2xl grid place-items-center bg-[image:var(--gradient-warm)] text-primary-foreground shadow-[var(--shadow-warm)] animate-[float_4s_ease-in-out_infinite]" style={{ animationDelay: `${i * 0.3}s` }}>
                  <f.icon className="size-7" />
                </div>
                <h3 className="mt-5 text-xl">{f.title}</h3>
                <p className="mt-2 text-muted-foreground">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section id="gallery" className="py-24 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-primary font-bold uppercase tracking-widest text-sm">Gallery</span>
            <h2 className="mt-3 text-4xl md:text-5xl">A taste in pictures.</h2>
          </div>
          <div className="mt-14 grid grid-cols-2 md:grid-cols-3 gap-4">
            {gallery.map((src, i) => (
              <div key={i} className={`overflow-hidden rounded-3xl ${i === 0 ? "md:row-span-2 md:col-span-2 aspect-square md:aspect-auto" : "aspect-square"} group`}>
                <img src={src} alt={`Masti Pav Bhaji kitchen ${i + 1}`} width={900} height={900} loading="lazy"
                  className="size-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-24 px-4 sm:px-6 bg-muted/40">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-primary font-bold uppercase tracking-widest text-sm">Visit Us</span>
            <h2 className="mt-3 text-4xl md:text-5xl">Come hungry. Leave happy.</h2>
          </div>

          <div className="mt-14 grid lg:grid-cols-2 gap-8">
            <div className="grid sm:grid-cols-2 gap-5">
              {[
                { icon: Phone, title: "Call to Order", body: "+91 92657 80847", href: "tel:+919265780847" },
                { icon: MapPin, title: "Address", body: "Chaupal Food Zone, Mim Nagar, near D'mart, Navsari, Gujarat 396445" },
                { icon: Clock, title: "Business Hours", body: "Open Daily: 5:00 PM – 11:00 PM" },
                { icon: MessageCircle, title: "WhatsApp", body: "Quick orders & queries", href: "https://wa.me/919265780847" },
              ].map(c => (
                <a key={c.title} href={c.href ?? "#"} className="bg-card rounded-3xl p-6 border border-border/60 hover:shadow-[var(--shadow-warm)] hover:-translate-y-1 transition">
                  <div className="size-12 rounded-2xl grid place-items-center bg-accent/40 text-primary">
                    <c.icon className="size-6" />
                  </div>
                  <h3 className="mt-4 text-lg">{c.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{c.body}</p>
                </a>
              ))}
            </div>
            <div className="rounded-3xl overflow-hidden border border-border/60 min-h-[360px] shadow-[var(--shadow-warm)]">
              <iframe
                title="Masti Pav Bhaji location"
                src="https://www.google.com/maps?q=Chaupal+Food+Zone+Mim+Nagar+near+Dmart+Navsari+Gujarat+396445&output=embed"
                className="size-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-foreground text-background py-12 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2 font-extrabold text-lg">
            <span className="grid place-items-center size-9 rounded-full bg-[image:var(--gradient-warm)] text-primary-foreground">
              <UtensilsCrossed className="size-5" />
            </span>
            Masti Pav Bhaji
          </div>
          <p className="text-sm opacity-80">Made with <span className="text-primary">❤</span> for Food Lovers</p>
          <div className="flex items-center gap-3">
            {[Instagram, Facebook, Twitter].map((Icon, i) => (
              <a key={i} href="#" aria-label="social" className="size-10 grid place-items-center rounded-full bg-white/10 hover:bg-primary transition">
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>
        <p className="mt-8 text-center text-xs opacity-60">© {new Date().getFullYear()} Masti Pav Bhaji. All rights reserved.</p>
      </footer>

      {/* WHATSAPP FLOAT */}
      <a
        href="https://wa.me/919265780847?text=Hi%20Masti%20Pav%20Bhaji%2C%20I%27d%20like%20to%20place%20an%20order"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2 pl-4 pr-5 py-3 rounded-full bg-whatsapp text-white font-semibold shadow-[var(--shadow-glow)] hover:scale-105 transition animate-[float_3.5s_ease-in-out_infinite]"
      >
        <MessageCircle className="size-5" />
        Order on WhatsApp
      </a>
    </div>
  );
}
