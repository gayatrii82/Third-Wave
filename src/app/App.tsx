import { useState, useEffect } from "react";

// ─── helpers ──────────────────────────────────────────────────────────────────

function SectionLabel({ number, label }: { number: string; label: string }) {
  return (
    <div className="flex items-center gap-5 mb-16">
      <span className="text-primary font-mono text-[10px] tracking-widest shrink-0">{number}</span>
      <div className="flex-1 h-px bg-border" />
      <span className="text-muted-foreground text-[9px] tracking-[0.3em] uppercase shrink-0">{label}</span>
    </div>
  );
}

function Dot() {
  return <span className="inline-block w-1 h-1 rounded-full bg-primary shrink-0 mt-2" />;
}

// ─── nav ──────────────────────────────────────────────────────────────────────

const NAV = [
  { id: "hero",      label: "Cover"      },
  { id: "brief",     label: "Brief"      },
  { id: "research",  label: "Research"   },
  { id: "moodboard", label: "Moodboard"  },
  { id: "palette",   label: "Palette"    },
  { id: "type",      label: "Typography" },
  { id: "packaging", label: "Packaging"  },
  { id: "social",    label: "Social"     },
  { id: "motion",    label: "Motion"     },
  { id: "menu",      label: "Menu"       },
  { id: "website",   label: "Website"    },
  { id: "learnings", label: "Learnings"  },
];

// ─── keyword opacities (static to avoid re-render flicker) ───────────────────

const KW_OPACITIES = [0.18, 0.55, 0.35, 0.72, 0.28, 0.62];

// ─── main ─────────────────────────────────────────────────────────────────────

export default function App() {
  const [active, setActive] = useState("hero");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) setActive(visible[0].target.id);
      },
      { rootMargin: "-35% 0px -35% 0px" }
    );
    NAV.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  const goto = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  return (
    <div className="bg-background text-foreground min-h-screen" style={{ fontFamily: "'Inter', sans-serif" }}>

      {/* ── NAV ────────────────────────────────────────────────────────────── */}
      <header className="fixed top-0 inset-x-0 z-50 border-b border-border bg-background/95 backdrop-blur-md">
        <div className="max-w-screen-xl mx-auto px-6 h-12 flex items-center justify-between">
          <button
            onClick={() => goto("hero")}
            className="text-primary text-[10px] tracking-[0.4em] uppercase font-medium hover:opacity-70 transition-opacity"
          >
            Third Wave Coffee
          </button>
          <nav className="hidden xl:flex items-center gap-6">
            {NAV.map(({ id, label }) => (
              <button
                key={id}
                onClick={() => goto(id)}
                className={`text-[9px] tracking-[0.2em] uppercase transition-colors ${
                  active === id ? "text-primary" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {label}
              </button>
            ))}
          </nav>
          <button
            className="xl:hidden text-[9px] tracking-[0.25em] uppercase text-muted-foreground hover:text-foreground transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? "Close" : "Index"}
          </button>
        </div>
        {mobileOpen && (
          <div className="xl:hidden border-t border-border bg-background px-6 py-5 grid grid-cols-4 gap-y-3 gap-x-4">
            {NAV.map(({ id, label }) => (
              <button
                key={id}
                onClick={() => goto(id)}
                className="text-[9px] tracking-[0.2em] uppercase text-left text-muted-foreground hover:text-primary transition-colors"
              >
                {label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* ── HERO ───────────────────────────────────────────────────────────── */}
      <section id="hero" className="relative min-h-screen flex flex-col justify-end pt-12">
        <img
          src="https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=1800&h=1000&fit=crop&auto=format"
          alt="Premium coffee beans"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ opacity: 0.22 }}
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(to top, #1B1B1B 45%, #1B1B1B88 72%, transparent)" }}
        />
        <div className="relative z-10 max-w-screen-xl mx-auto w-full px-6 pb-24">
          <p className="text-primary text-[9px] tracking-[0.45em] uppercase mb-8">
            Brand Identity Expansion &amp; Campaign Design — 2024
          </p>
          <h1
            className="text-[clamp(4rem,11vw,8.5rem)] leading-[0.92] mb-12 text-foreground"
            style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 700 }}
          >
            Third<br />
            <em style={{ color: "#C7A17A" }}>Wave</em><br />
            Coffee
          </h1>
          <div
            className="grid grid-cols-2 lg:grid-cols-4 gap-px max-w-3xl"
            style={{ background: "rgba(199, 161, 122, 0.15)" }}
          >
            {([
              ["Project Type", "Branding + Campaign Design"],
              ["Year",         "2024"],
              ["Deliverables", "8 Touchpoints"],
              ["Audience",     "Urban Young Professionals"],
            ] as const).map(([k, v]) => (
              <div key={k} className="bg-background px-6 py-5">
                <p className="text-muted-foreground text-[8px] tracking-[0.35em] uppercase mb-1.5">{k}</p>
                <p className="text-foreground text-sm font-medium">{v}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 01 BRIEF ───────────────────────────────────────────────────────── */}
      <section id="brief" className="max-w-screen-xl mx-auto px-6 py-32">
        <SectionLabel number="01" label="Project Brief" />
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <h2
              className="text-4xl lg:text-5xl leading-[1.1] mb-8"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Strengthening a Premium Coffee Identity
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-5">
              Third Wave Coffee has established itself as a modern specialty brand. This project deepens
              its premium positioning through a rigorous visual system that resonates authentically with
              young professionals, students, and dedicated coffee enthusiasts.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Every touchpoint — from a paper sleeve to an Instagram story — should feel considered,
              cohesive, and unmistakably Third Wave.
            </p>
          </div>
          <div className="gap-px flex flex-col" style={{ background: "rgba(199,161,122,0.12)" }}>
            {[
              ["Enhance Brand Recognition",  "Create consistent touchpoints across physical and digital"],
              ["Develop Visual Language",    "Define typography, color, and imagery that scales"],
              ["Social Media Creatives",     "6-post Instagram campaign with a clear narrative arc"],
              ["Packaging Concepts",         "Bean bag, cups, and delivery box design system"],
              ["Marketing Materials",        "Promotional design aligned to brand guidelines"],
            ].map(([title, desc], i) => (
              <div
                key={i}
                className="bg-background px-6 py-5 flex gap-5 items-start hover:bg-card transition-colors cursor-default"
              >
                <span className="text-primary font-mono text-[10px] mt-0.5 shrink-0">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <p className="text-foreground font-semibold text-sm mb-0.5">{title}</p>
                  <p className="text-muted-foreground text-sm">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 02 RESEARCH ────────────────────────────────────────────────────── */}
      <section id="research" className="bg-card">
        <div className="max-w-screen-xl mx-auto px-6 py-32">
          <SectionLabel number="02" label="Brand Research" />
          <div className="grid lg:grid-cols-2 gap-16 mb-20 items-start">
            <div>
              <h2
                className="text-4xl leading-[1.1] mb-8"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Understanding the Landscape
              </h2>
              <div className="flex flex-wrap gap-2 mb-8">
                {[
                  "Premium Coffee Experience",
                  "Specialty Coffee",
                  "Modern Cafés",
                  "Young Urban Audience",
                  "Work-Friendly Atmosphere",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="border border-primary/40 text-primary text-[9px] tracking-[0.25em] uppercase px-3 py-1.5"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <p className="text-muted-foreground leading-relaxed">
                Third Wave Coffee sits at the intersection of premium quality and accessible culture.
                Neither the corporate ubiquity of Starbucks nor the hyper-niche world of boutique
                roasters — it occupies the intentional middle ground where craft meets community.
              </p>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=700&h=480&fit=crop&auto=format"
                alt="Modern café interior"
                className="w-full object-cover"
                style={{ aspectRatio: "7/5" }}
              />
              <div
                className="absolute inset-0"
                style={{ background: "linear-gradient(to top, #231917 0%, transparent 60%)" }}
              />
            </div>
          </div>

          <h3
            className="text-xl mb-8"
            style={{ fontFamily: "'Playfair Display', Georgia, serif", fontStyle: "italic" }}
          >
            Competitor Analysis
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse min-w-[600px]">
              <thead>
                <tr className="border-b border-border">
                  {["Brand", "Positioning", "Strength", "Gap for TWC"].map((h) => (
                    <th
                      key={h}
                      className="text-left text-[8px] tracking-[0.35em] uppercase text-muted-foreground pb-4 pr-10 font-medium"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ["Starbucks",    "Mass market",       "Global recognition & scale",      "Lacks artisanal credibility"],
                  ["Blue Tokai",   "Artisanal roaster", "Single-origin storytelling",      "Limited urban lifestyle appeal"],
                  ["Costa Coffee", "Chain café",        "Strong café culture & comfort",   "Premium positioning gap"],
                  ["Third Wave ↗", "Premium specialty", "Craft + community + modern",      "This project's opportunity"],
                ].map(([brand, pos, strength, gap], i) => (
                  <tr
                    key={i}
                    className="border-b border-border/40"
                    style={{ color: brand.includes("↗") ? "#C7A17A" : undefined }}
                  >
                    {[brand, pos, strength, gap].map((cell, j) => (
                      <td key={j} className="py-5 pr-10 text-sm">
                        {j === 0 ? (
                          <span className="font-semibold">{cell}</span>
                        ) : (
                          <span className="text-muted-foreground">{cell}</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── 03 MOODBOARD ───────────────────────────────────────────────────── */}
      <section id="moodboard" className="max-w-screen-xl mx-auto px-6 py-32">
        <SectionLabel number="03" label="Moodboard" />
        <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2 mb-12">
          {(["Premium", "Modern", "Minimal", "Artisanal", "Cozy", "Urban"] as const).map(
            (kw, i) => (
              <span
                key={kw}
                className="font-bold"
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontSize: "clamp(1.5rem, 3.5vw, 3rem)",
                  opacity: KW_OPACITIES[i],
                  color: "#F5E6D3",
                }}
              >
                {kw}
              </span>
            )
          )}
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-0.5">
          {[
            { id: "1509042239860-f550ce710b93", label: "Minimal Aesthetics",  cls: "aspect-square"  },
            { id: "1495474472287-4d71bcdd2085", label: "Brewing Ritual",       cls: "aspect-video"   },
            { id: "1541167760496-1628856ab772", label: "Latte Artistry",       cls: "aspect-square"  },
            { id: "1521017432531-fbd92d768814", label: "Barista Culture",      cls: "aspect-video"   },
            { id: "1461023058943-07fcbe16d735", label: "Cold Brew Precision",  cls: "aspect-square"  },
            { id: "1447933601403-0c6688de566e", label: "Origin & Terroir",     cls: "aspect-square"  },
          ].map(({ id, label, cls }) => (
            <div key={id} className={`relative overflow-hidden group ${cls} bg-card`}>
              <img
                src={`https://images.unsplash.com/photo-${id}?w=600&h=600&fit=crop&auto=format`}
                alt={label}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-transparent group-hover:bg-background/50 transition-colors duration-300 flex items-end p-5">
                <span className="text-foreground text-[9px] tracking-[0.3em] uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── 04 PALETTE ─────────────────────────────────────────────────────── */}
      <section id="palette" className="bg-card">
        <div className="max-w-screen-xl mx-auto px-6 py-32">
          <SectionLabel number="04" label="Color Palette" />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-0.5 mb-16">
            {[
              { name: "Espresso Brown", hex: "#4B2E2B", reason: "Coffee authenticity",    light: false },
              { name: "Coffee Cream",   hex: "#F5E6D3", reason: "Warmth & accessibility", light: true  },
              { name: "Matte Black",    hex: "#1B1B1B", reason: "Premium depth",          light: false },
              { name: "Gold Accent",    hex: "#C7A17A", reason: "Luxury & brand soul",    light: true  },
            ].map(({ name, hex, reason, light }) => (
              <div
                key={hex}
                className="flex flex-col justify-between p-8"
                style={{ backgroundColor: hex, aspectRatio: "3/4" }}
              >
                <span
                  className="text-[8px] tracking-[0.3em] uppercase font-medium"
                  style={{ color: light ? "#1B1B1B" : "#F5E6D3", opacity: 0.55 }}
                >
                  {name}
                </span>
                <div>
                  <p
                    className="font-mono text-xl lg:text-2xl mb-2"
                    style={{ color: light ? "#1B1B1B" : "#F5E6D3" }}
                  >
                    {hex}
                  </p>
                  <p
                    className="text-sm"
                    style={{ color: light ? "#1B1B1B" : "#F5E6D3", opacity: 0.65 }}
                  >
                    {reason}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <blockquote
            className="text-2xl lg:text-3xl italic border-l-2 border-primary pl-8 max-w-2xl"
            style={{ fontFamily: "'Playfair Display', Georgia, serif", color: "rgba(245,230,211,0.65)" }}
          >
            "Every color earns its place — no decoration without purpose."
          </blockquote>
        </div>
      </section>

      {/* ── 05 TYPOGRAPHY ──────────────────────────────────────────────────── */}
      <section id="type" className="max-w-screen-xl mx-auto px-6 py-32">
        <SectionLabel number="05" label="Typography" />
        <div className="flex flex-col gap-0.5">
          {/* Playfair Display */}
          <div className="bg-card px-10 py-14 lg:px-16 lg:py-20">
            <div className="flex items-center justify-between mb-8">
              <p className="text-muted-foreground text-[8px] tracking-[0.35em] uppercase">Display · Accent Text</p>
              <p className="text-muted-foreground text-[8px] tracking-[0.35em] uppercase">Playfair Display</p>
            </div>
            <p
              className="text-foreground"
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontWeight: 700,
                fontSize: "clamp(3rem,8vw,7rem)",
                lineHeight: 0.93,
              }}
            >
              Crafted with<br />
              <em style={{ color: "#C7A17A" }}>Precision.</em>
            </p>
          </div>

          {/* Poppins */}
          <div className="bg-card px-10 py-14 lg:px-16 lg:py-20">
            <div className="flex items-center justify-between mb-8">
              <p className="text-muted-foreground text-[8px] tracking-[0.35em] uppercase">Headings · UI Labels</p>
              <p className="text-muted-foreground text-[8px] tracking-[0.35em] uppercase">Poppins Bold</p>
            </div>
            <p
              className="text-foreground font-bold"
              style={{
                fontFamily: "'Poppins', sans-serif",
                fontSize: "clamp(2rem,5vw,4.5rem)",
                lineHeight: 1.1,
              }}
            >
              Specialty Coffee,<br />Served Thoughtfully
            </p>
          </div>

          {/* Inter */}
          <div className="bg-card px-10 py-14 lg:px-16 lg:py-20">
            <div className="flex items-center justify-between mb-8">
              <p className="text-muted-foreground text-[8px] tracking-[0.35em] uppercase">Body Copy</p>
              <p className="text-muted-foreground text-[8px] tracking-[0.35em] uppercase">Inter Regular</p>
            </div>
            <p
              className="text-muted-foreground text-lg lg:text-xl leading-relaxed max-w-3xl"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Every cup at Third Wave begins with a careful selection of single-origin beans, sourced
              directly from small farms across Ethiopia, Colombia, and Guatemala. Our roasters work in
              small batches to preserve the natural complexity of each harvest — so every sip tells the
              full story of its origin.
            </p>
          </div>
        </div>
      </section>

      {/* ── 06 PACKAGING ───────────────────────────────────────────────────── */}
      <section id="packaging" className="bg-card">
        <div className="max-w-screen-xl mx-auto px-6 py-32">
          <SectionLabel number="06" label="Packaging Design" />
          <div className="grid lg:grid-cols-3 gap-0.5">
            {[
              {
                title:  "Coffee Bean Bag",
                img:    "1447933601403-0c6688de566e",
                front:  ["Brand logo & wordmark", "Roast level indicator", "Origin & elevation"],
                back:   ["Brewing guide", "Farmer narrative", "Certifications"],
              },
              {
                title:  "Coffee Cup",
                img:    "1510591509098-f4fdc6d0ff04",
                front:  ["Hot & cold variants", "Sleeve branding", "Minimal iconography"],
                back:   ["Loyalty QR code", "Brewing tip", "Social handle"],
              },
              {
                title:  "Delivery Box",
                img:    "1495474472287-4d71bcdd2085",
                front:  ["Coffee bean illustration", "Minimal typography", "Gold foil logo"],
                back:   ["Digital guide QR code", "Unboxing instructions", "Recyclable label"],
              },
            ].map(({ title, img, front, back }) => (
              <div key={title} className="bg-background group flex flex-col">
                <div className="relative overflow-hidden bg-secondary" style={{ aspectRatio: "4/3" }}>
                  <img
                    src={`https://images.unsplash.com/photo-${img}?w=600&h=450&fit=crop&auto=format`}
                    alt={title}
                    className="w-full h-full object-cover opacity-60 transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span
                      className="text-foreground text-2xl font-bold text-center px-6"
                      style={{
                        fontFamily: "'Playfair Display', Georgia, serif",
                        textShadow: "0 2px 24px rgba(0,0,0,0.9)",
                      }}
                    >
                      {title}
                    </span>
                  </div>
                </div>
                <div className="p-8 flex-1">
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <p className="text-primary text-[8px] tracking-[0.3em] uppercase mb-3">Front</p>
                      <ul className="space-y-2">
                        {front.map((item) => (
                          <li key={item} className="text-muted-foreground text-sm flex gap-2 items-start">
                            <Dot />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="text-primary text-[8px] tracking-[0.3em] uppercase mb-3">Back</p>
                      <ul className="space-y-2">
                        {back.map((item) => (
                          <li key={item} className="text-muted-foreground text-sm flex gap-2 items-start">
                            <Dot />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 07 SOCIAL ──────────────────────────────────────────────────────── */}
      <section id="social" className="max-w-screen-xl mx-auto px-6 py-32">
        <SectionLabel number="07" label="Social Media Campaign" />
        <p className="text-muted-foreground mb-12 max-w-lg leading-relaxed">
          Six Instagram posts forming a cohesive narrative — from product hero shots to human-centered
          storytelling and seasonal launches.
        </p>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-0.5">
          {[
            { img: "1447933601403-0c6688de566e", tag: "#01 — Product Hero",     caption: "Morning Starts Here",      dark: false },
            { img: "1495474472287-4d71bcdd2085", tag: "#02 — Bean Journey",      caption: "Farm → Roast → Brew",      dark: true  },
            { img: "1509042239860-f550ce710b93", tag: "#03 — Weekend Offer",     caption: "25% off this Saturday",    dark: false },
            { img: "1521017432531-fbd92d768814", tag: "#04 — Barista Spotlight", caption: "Meet the Hands Behind It", dark: false },
            { img: "1541167760496-1628856ab772", tag: "#05 — Seasonal Launch",   caption: "Introducing Cherry Bloom", dark: true  },
            { img: "1501339847302-ac426a4a7cbb", tag: "#06 — Customer Story",    caption: "Your Third Place",         dark: false },
          ].map(({ img, tag, caption, dark }) => (
            <div key={img} className="relative overflow-hidden group cursor-pointer bg-card" style={{ aspectRatio: "1/1" }}>
              <img
                src={`https://images.unsplash.com/photo-${img}?w=500&h=500&fit=crop&auto=format`}
                alt={caption}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div
                className="absolute inset-0 transition-colors duration-300"
                style={{
                  background: dark
                    ? "linear-gradient(to top, rgba(75,46,43,0.85) 0%, rgba(27,27,27,0.3) 100%)"
                    : "linear-gradient(to top, rgba(27,27,27,0.8) 0%, rgba(27,27,27,0.1) 100%)",
                }}
              />
              <div className="group-hover:bg-background/30 absolute inset-0 transition-colors duration-300" />
              <div className="absolute inset-0 flex flex-col justify-between p-4 lg:p-5">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center shrink-0">
                    <span className="text-[6px] font-bold text-background">TW</span>
                  </div>
                  <span className="text-foreground text-[9px] tracking-wide opacity-80">@thirdwavecoffee</span>
                </div>
                <div>
                  <p className="text-primary text-[8px] tracking-[0.25em] uppercase mb-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {tag}
                  </p>
                  <p
                    className="text-foreground font-bold leading-tight"
                    style={{
                      fontFamily: "'Playfair Display', Georgia, serif",
                      fontSize: "clamp(0.9rem, 2vw, 1.3rem)",
                      textShadow: "0 2px 12px rgba(0,0,0,0.9)",
                    }}
                  >
                    {caption}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── 08 MOTION ──────────────────────────────────────────────────────── */}
      <section id="motion" className="bg-card overflow-hidden">
        <div className="max-w-screen-xl mx-auto px-6 py-32">
          <SectionLabel number="08" label="Motion Design — 15 Sec Ad" />
          <p className="text-muted-foreground mb-12 max-w-lg leading-relaxed">
            A storyboard for the 15-second brand advertisement. Each scene is a visual beat — edited
            in CapCut for rhythm and atmosphere.
          </p>
          <div
            className="flex gap-0.5 overflow-x-auto pb-2"
            style={{ scrollbarWidth: "none" }}
          >
            {[
              { scene: "01", title: "Coffee Beans Falling",  timing: "0 – 3s",   desc: "Slow-motion beans cascade on a dark surface. Rich, tactile, warm."      },
              { scene: "02", title: "The Grinding Process",  timing: "3 – 6s",   desc: "Close-up of a burr grinder, powder blooming outward in slow motion."    },
              { scene: "03", title: "Espresso Extraction",   timing: "6 – 9s",   desc: "The first golden shot pulls — syrupy, honey-colored crema flows."       },
              { scene: "04", title: "Latte Art Close-up",    timing: "9 – 12s",  desc: "Barista pours a tulip pattern. Steam rises softly against matte black." },
              { scene: "05", title: "Logo Reveal",           timing: "12 – 15s", desc: "\"Third Wave Coffee\" fades in on matte black — gold letterforms."      },
            ].map(({ scene, title, timing, desc }, i) => (
              <div
                key={scene}
                className="shrink-0 flex flex-col justify-between p-8"
                style={{
                  minWidth: 240,
                  width: "20%",
                  minHeight: 340,
                  background: i % 2 === 0 ? "#1B1B1B" : "#231917",
                  border: "0.5px solid rgba(199,161,122,0.15)",
                }}
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-primary font-mono text-[10px]">{scene}</span>
                    <span
                      className="text-muted-foreground font-mono text-[8px] px-2 py-1"
                      style={{ border: "0.5px solid rgba(199,161,122,0.2)" }}
                    >
                      {timing}
                    </span>
                  </div>
                  <div
                    className="w-full mb-5 flex items-center justify-center"
                    style={{
                      aspectRatio: "16/9",
                      background: "rgba(199,161,122,0.05)",
                      border: "0.5px solid rgba(199,161,122,0.15)",
                    }}
                  >
                    <span className="text-muted-foreground text-[8px] tracking-widest uppercase">
                      Frame {scene}
                    </span>
                  </div>
                </div>
                <div>
                  <p className="text-foreground font-semibold text-sm mb-2">{title}</p>
                  <p className="text-muted-foreground text-xs leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-12 border-l-2 border-primary pl-8">
            <p
              className="text-2xl lg:text-3xl italic"
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                color: "rgba(245,230,211,0.65)",
              }}
            >
              "Crafted with Precision. Served with Passion.<br />
              <em style={{ color: "#C7A17A" }}>Third Wave Coffee.</em>"
            </p>
          </div>
        </div>
      </section>

      {/* ── 09 MENU ────────────────────────────────────────────────────────── */}
      <section id="menu" className="max-w-screen-xl mx-auto px-6 py-32">
        <SectionLabel number="09" label="Café Menu" />
        <div className="grid lg:grid-cols-2 gap-x-16 gap-y-14">
          {[
            {
              category: "Espresso",
              items: [
                { name: "Single Origin Espresso",  price: "₹180", desc: "Ethiopia Yirgacheffe — bright & floral"     },
                { name: "Flat White",               price: "₹220", desc: "Double ristretto, silky micro-foam"          },
                { name: "Cortado",                  price: "₹200", desc: "Equal espresso and steamed milk"             },
                { name: "Macchiato",                price: "₹190", desc: "Espresso marked with a dot of foam"          },
              ],
            },
            {
              category: "Pour Over",
              items: [
                { name: "V60 Single Cup",           price: "₹280", desc: "Hand-poured, 4-minute brew, crisp finish"   },
                { name: "Chemex Batch",             price: "₹320", desc: "Clean & balanced, serves two"               },
                { name: "AeroPress",                price: "₹260", desc: "Concentrated, bold, full-bodied"            },
                { name: "Kalita Wave",              price: "₹290", desc: "Even extraction, smooth mouthfeel"          },
              ],
            },
            {
              category: "Cold Brew",
              items: [
                { name: "Classic Cold Brew",        price: "₹240", desc: "18-hour steep — smooth & low acidity"       },
                { name: "Nitro Cold Brew",          price: "₹280", desc: "Nitrogen-infused, silky cascade"            },
                { name: "Cold Brew Tonic",          price: "₹270", desc: "Indian tonic water & citrus zest"           },
                { name: "Iced Cortado",             price: "₹250", desc: "Espresso over crystal clear ice"            },
              ],
            },
            {
              category: "Signature Drinks",
              items: [
                { name: "Third Wave Signature",     price: "₹320", desc: "Espresso, oat milk, cardamom, date syrup"   },
                { name: "Cherry Bloom Latte",       price: "₹300", desc: "Seasonal — cold brew, cherry, cream"        },
                { name: "Gold Rush",                price: "₹340", desc: "Turmeric, honey, double-shot espresso"      },
                { name: "Midnight Mocha",           price: "₹310", desc: "Dark cacao, espresso, smoked salt"          },
              ],
            },
          ].map(({ category, items }) => (
            <div key={category}>
              <h3
                className="text-2xl mb-6 text-primary"
                style={{ fontFamily: "'Playfair Display', Georgia, serif", fontStyle: "italic" }}
              >
                {category}
              </h3>
              <div className="flex flex-col gap-0.5" style={{ background: "rgba(199,161,122,0.1)" }}>
                {items.map(({ name, price, desc }) => (
                  <div
                    key={name}
                    className="bg-background px-6 py-4 flex items-start justify-between gap-4 hover:bg-card transition-colors cursor-default"
                  >
                    <div>
                      <p className="text-foreground font-medium text-sm">{name}</p>
                      <p className="text-muted-foreground text-xs mt-0.5">{desc}</p>
                    </div>
                    <span className="text-primary font-mono text-sm shrink-0">{price}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── 10 WEBSITE ─────────────────────────────────────────────────────── */}
      <section id="website" className="bg-card">
        <div className="max-w-screen-xl mx-auto px-6 py-32">
          <SectionLabel number="10" label="Website UI Design" />
          <p className="text-muted-foreground mb-12 max-w-lg leading-relaxed">
            A conceptual landing page — dark-mode first, with smooth scroll animations, hover
            interactions, and deliberate typographic hierarchy across 6 sections.
          </p>

          {/* Browser mockup */}
          <div style={{ border: "1px solid rgba(199,161,122,0.2)" }}>
            {/* Browser chrome */}
            <div
              className="px-4 py-3 flex items-center gap-3"
              style={{
                background: "#161412",
                borderBottom: "1px solid rgba(199,161,122,0.12)",
              }}
            >
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full" style={{ background: "rgba(255,255,255,0.12)" }} />
                <div className="w-2.5 h-2.5 rounded-full" style={{ background: "rgba(255,255,255,0.12)" }} />
                <div className="w-2.5 h-2.5 rounded-full" style={{ background: "rgba(255,255,255,0.12)" }} />
              </div>
              <div
                className="flex-1 px-3 py-1"
                style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}
              >
                <span className="font-mono text-[9px]" style={{ color: "#9A7D6E" }}>
                  thirdwavecoffee.in
                </span>
              </div>
            </div>

            {/* Page preview */}
            <div style={{ background: "#111010" }}>
              {/* Hero preview */}
              <div
                className="relative flex items-end overflow-hidden"
                style={{
                  height: 200,
                  background: "linear-gradient(135deg, #1B1B1B 50%, #3A2220 100%)",
                }}
              >
                <img
                  src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500&h=200&fit=crop&auto=format"
                  alt="Hero coffee"
                  className="absolute right-0 top-0 h-full object-cover"
                  style={{ width: "45%", opacity: 0.28 }}
                />
                <div className="relative z-10 px-8 pb-8">
                  <p className="text-[8px] tracking-[0.4em] uppercase mb-2" style={{ color: "#C7A17A" }}>
                    Specialty Coffee
                  </p>
                  <p
                    className="font-bold"
                    style={{
                      fontFamily: "'Playfair Display', Georgia, serif",
                      fontSize: "clamp(1.4rem, 4vw, 2.5rem)",
                      lineHeight: 0.95,
                      color: "#F5E6D3",
                    }}
                  >
                    Where Every<br />
                    <em style={{ color: "#C7A17A" }}>Cup</em> Tells a Story
                  </p>
                </div>
              </div>

              {/* Featured coffees */}
              <div
                className="p-6"
                style={{ borderTop: "1px solid rgba(199,161,122,0.1)" }}
              >
                <p className="text-[8px] tracking-[0.35em] uppercase mb-4" style={{ color: "#C7A17A" }}>
                  Featured Coffees
                </p>
                <div className="grid grid-cols-3 gap-3">
                  {["Ethiopia Yirgacheffe", "Colombia Huila", "Guatemala Antigua"].map((name) => (
                    <div
                      key={name}
                      className="p-3"
                      style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(199,161,122,0.1)" }}
                    >
                      <div className="h-10 mb-2" style={{ background: "rgba(255,255,255,0.04)" }} />
                      <p className="text-[9px] font-medium" style={{ color: "#F5E6D3" }}>{name}</p>
                      <p className="text-[8px] mt-0.5" style={{ color: "#C7A17A" }}>₹580 / 250g</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Nav sections */}
              <div
                className="px-6 pb-6 grid grid-cols-5 gap-2 pt-4"
                style={{ borderTop: "1px solid rgba(199,161,122,0.08)" }}
              >
                {["Brewing Process", "Store Locations", "Rewards Program", "Our Story", "Shop Now"].map((s) => (
                  <div key={s} className="text-center py-2">
                    <div
                      className="w-8 h-8 mx-auto mb-1.5"
                      style={{ background: "rgba(199,161,122,0.08)", border: "1px solid rgba(199,161,122,0.12)" }}
                    />
                    <p className="text-[7px]" style={{ color: "#9A7D6E" }}>{s}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-0.5" style={{ background: "rgba(199,161,122,0.1)" }}>
            {[
              ["Dark Mode First",     "Espresso palette as the default ground treatment"],
              ["Scroll Animations",   "Parallax hero, staggered section fade-ins"],
              ["Hover Interactions",  "Gold highlight on all interactive elements"],
            ].map(([t, d]) => (
              <div key={t} className="bg-card p-6">
                <p className="text-foreground font-semibold text-sm mb-1">{t}</p>
                <p className="text-muted-foreground text-sm">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 11 LEARNINGS ───────────────────────────────────────────────────── */}
      <section id="learnings" className="max-w-screen-xl mx-auto px-6 py-32">
        <SectionLabel number="11" label="Key Learnings" />
        <div className="grid lg:grid-cols-2 gap-16 mb-24">
          <div>
            <h2
              className="text-4xl lg:text-5xl leading-[1.1] mb-8"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              What This Project Taught Me
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-5">
              Designing a brand across multiple touchpoints — from a paper sleeve to a digital landing
              page — demands strict adherence to a visual system. Inconsistency in even one element
              erodes the sense of premium quality.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              The most impactful discovery: coffee branding lives in texture and restraint. The temptation
              to add more is constant, but the work that resonates is the work that holds back and lets
              the product speak.
            </p>
          </div>
          <div className="flex flex-col gap-0.5" style={{ background: "rgba(199,161,122,0.1)" }}>
            {[
              { n: "01", insight: "System before execution",   detail: "Establish tokens, type, and color before touching a single mockup." },
              { n: "02", insight: "Photography is the brand",  detail: "No amount of good typography rescues a weak or mismatched image."  },
              { n: "03", insight: "Packaging is brand memory", detail: "The bag someone carries becomes a moving billboard — own that moment." },
              { n: "04", insight: "Social needs a narrative",  detail: "Individual posts are scenes; the grid is the story. Plan the story first." },
              { n: "05", insight: "Motion earns attention",    detail: "Even 15 seconds requires a clear beginning, middle, and branded end." },
            ].map(({ n, insight, detail }) => (
              <div
                key={n}
                className="bg-background px-6 py-5 flex gap-5 hover:bg-card transition-colors cursor-default"
              >
                <span className="text-primary font-mono text-[10px] shrink-0 mt-0.5">{n}</span>
                <div>
                  <p className="text-foreground font-semibold text-sm mb-0.5">{insight}</p>
                  <p className="text-muted-foreground text-sm">{detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div
          className="pt-16 flex flex-col lg:flex-row items-start lg:items-end justify-between gap-8"
          style={{ borderTop: "1px solid rgba(199,161,122,0.2)" }}
        >
          <div>
            <p
              className="font-bold"
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: "clamp(2.5rem,6vw,5rem)",
                color: "rgba(245,230,211,0.12)",
                lineHeight: 1,
              }}
            >
              Third Wave Coffee
            </p>
            <p className="text-muted-foreground text-sm mt-3">Brand Identity Expansion — Portfolio Case Study</p>
          </div>
        </div>
      </section>
    </div>
  );
}
