"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";

/* ═══════════════════════════════════════════
   DATA
   To use your own images, replace the `image` field with a path like "/images/stove.jpg"
   Leave `image: null` to fall back to the emoji icon.
═══════════════════════════════════════════ */
const PRODUCTS = [
  {
    image: null,          // ← swap with: "/images/gas-stove.jpg"
    emoji: "🔥",
    title: "Domestic Gas Stoves",
    desc: "2-burner to 4-burner stoves for everyday home cooking. ISI-marked, durable, easy to maintain.",
    brands: ["Sunflame", "Prestige", "Elica"],
    tag: "Household",
    slug: "domestic-gas-stoves",
  },
  {
    image: null,          // ← swap with: "/images/commercial-burner.jpg"
    emoji: "🍳",
    title: "Commercial Burners",
    desc: "Heavy-duty high-pressure burners for hotel kitchens, restaurants and professional caterers.",
    brands: ["Commercial Grade", "Heavy Duty"],
    tag: "Commercial",
    slug: "commercial-burners",
  },
  {
    image: null,          // ← swap with: "/images/gas-geyser.jpg"
    emoji: "🚿",
    title: "Gas Geysers",
    desc: "Instant and storage gas water heaters for homes and hotels. Fast, energy-efficient.",
    brands: ["Racold", "Bajaj", "Venus"],
    tag: "Household",
    slug: "gas-geysers",
  },
  {
    image: null,          // ← swap with: "/images/pipeline.jpg"
    emoji: "🔧",
    title: "Gas Pipeline Systems",
    desc: "Full pipeline design, supply and installation for large hotels, restaurants and housing societies.",
    brands: ["Residential", "Commercial"],
    tag: "Installation",
    slug: "gas-pipeline-systems",
  },
];

const SERVICES = [
  {
    image: null,          // ← swap with: "/images/stove-repair.jpg"
    icon: "🔥",
    title: "Gas Stove Repair",
    desc: "Burner cleaning, ignition fixes, regulator replacement, valve servicing — all stove models covered.",
  },
  {
    image: null,          // ← swap with: "/images/geyser-service.jpg"
    icon: "🚿",
    title: "Geyser Servicing",
    desc: "Pilot light repair, thermostat calibration, pipe fitting, and annual maintenance contracts.",
  },
  {
    image: null,          // ← swap with: "/images/pipeline-install.jpg"
    icon: "🏗️",
    title: "Pipeline Installation",
    desc: "End-to-end gas pipeline work for hotels and residential complexes — planning to pressure testing.",
  },
  {
    image: null,          // ← swap with: "/images/maintenance.jpg"
    icon: "📋",
    title: "Annual Maintenance",
    desc: "Scheduled checkups and safety audits for commercial kitchens. Stay safe and compliant.",
  },
];

const STATS = [
  { val: "15+",  label: "Years in Business" },
  { val: "500+", label: "Homes Served" },
  { val: "80+",  label: "Hotels & Restaurants" },
  { val: "24h",  label: "Service Response" },
];

const ABOUT_FEATURES = [
  { title: "ISI Certified Products",   text: "Every stove, geyser and fitting we stock meets BIS/ISI standards." },
  { title: "Licensed Pipeline Work",   text: "Certified engineers handle all domestic and commercial installations." },
  { title: "Same-Day Repair Service",  text: "Fast response for urgent repairs — most jobs completed the same day." },
  { title: "Full After-Sales Support", text: "We stand behind every product we sell with complete service support." },
];

/* ═══════════════════════════════════════════
   HERO IMAGE SWITCHER
   Set HERO_IMAGE to use a real photo instead of the canvas burner.
   e.g.  const HERO_IMAGE = "/images/showroom.jpg";
═══════════════════════════════════════════ */
const HERO_IMAGE = null;

/* ═══════════════════════════════════════════
   CANVAS BURNER  (shown when HERO_IMAGE is null)
═══════════════════════════════════════════ */
function GasBurner() {
  const canvasRef = useRef(null);
  const rafRef    = useRef(null);
  const tRef      = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const W = 300, H = 300;
    canvas.width = W; canvas.height = H;
    const cx = W / 2, cy = H / 2;
    const PI2 = Math.PI * 2;
    const lerp = (a, b, t) => a + (b - a) * t;

    class Flame {
      constructor(ox, oy, baseAngle) {
        this.ox = ox; this.oy = oy; this.baseAngle = baseAngle;
        this.reset();
      }
      reset() {
        this.life   = Math.random() * 0.4;
        this.maxL   = 0.5 + Math.random() * 0.5;
        this.h      = 16 + Math.random() * 12;
        this.wobble = (Math.random() - 0.5) * 0.35;
      }
      draw(t) {
        this.life += 0.022;
        if (this.life > this.maxL) this.reset();
        const p    = this.life / this.maxL;
        const fade = p < 0.2 ? p / 0.2 : 1 - (p - 0.2) / 0.8;
        const h    = this.h * Math.sin(p * Math.PI);
        const wob  = Math.sin(t * 4 + this.wobble * 20) * 2.5 * (1 - p);
        const angle = this.baseAngle + wob * 0.04;
        const tx = this.ox + Math.cos(angle) * h;
        const ty = this.oy + Math.sin(angle) * h;
        const grad = ctx.createLinearGradient(this.ox, this.oy, tx, ty);
        grad.addColorStop(0,   `rgba(255,200,80,${0.95 * fade})`);
        grad.addColorStop(0.4, `rgba(255,130,30,${0.85 * fade})`);
        grad.addColorStop(1,   `rgba(255,80,0,0)`);
        ctx.save();
        ctx.strokeStyle = grad;
        ctx.lineWidth   = lerp(3.5, 1, p);
        ctx.lineCap     = "round";
        ctx.beginPath();
        ctx.moveTo(this.ox, this.oy);
        ctx.quadraticCurveTo(
          this.ox + Math.cos(angle + 0.3) * h * 0.5,
          this.oy + Math.sin(angle + 0.3) * h * 0.5,
          tx, ty
        );
        ctx.stroke();
        ctx.restore();
      }
    }

    const FLAMES = [];
    const R1 = 88, R2 = 50, N1 = 16, N2 = 10;
    for (let i = 0; i < N1; i++) {
      const a = (i / N1) * PI2 - Math.PI / 2;
      const fx = cx + R1 * Math.cos(a), fy = cy + R1 * Math.sin(a);
      FLAMES.push(new Flame(fx, fy, a - Math.PI / 2));
      FLAMES.push(new Flame(fx, fy, a - Math.PI / 2));
    }
    for (let i = 0; i < N2; i++) {
      const a = (i / N2) * PI2 - Math.PI / 2;
      const fx = cx + R2 * Math.cos(a), fy = cy + R2 * Math.sin(a);
      FLAMES.push(new Flame(fx, fy, a - Math.PI / 2));
    }

    function drawPlate() {
      ctx.beginPath(); ctx.arc(cx, cy, R1 + 11, 0, PI2); ctx.fillStyle = "#c8cdd6"; ctx.fill();
      ctx.beginPath(); ctx.arc(cx, cy, R1 + 7, 0, PI2);  ctx.fillStyle = "#d4d9e2"; ctx.fill();
      ctx.beginPath(); ctx.arc(cx, cy, R1, 0, PI2);       ctx.fillStyle = "#bbbfc8"; ctx.fill();
      ctx.beginPath(); ctx.arc(cx, cy, R1 - 9, 0, PI2);  ctx.fillStyle = "#cdd1da"; ctx.fill();
      ctx.beginPath(); ctx.arc(cx, cy, R2 + 13, 0, PI2); ctx.fillStyle = "#c2c7d0"; ctx.fill();
      ctx.beginPath(); ctx.arc(cx, cy, R2, 0, PI2);       ctx.fillStyle = "#b8bcc5"; ctx.fill();
      ctx.beginPath(); ctx.arc(cx, cy, R2 - 7, 0, PI2);  ctx.fillStyle = "#cdd1da"; ctx.fill();
      for (let i = 0; i < N1; i++) {
        const a = (i / N1) * PI2;
        ctx.save(); ctx.translate(cx, cy); ctx.rotate(a);
        ctx.beginPath(); ctx.roundRect(R1 - 13, -2.5, 11, 5, 2.5);
        ctx.fillStyle = "#9fa3ac"; ctx.fill(); ctx.restore();
      }
      for (let i = 0; i < N2; i++) {
        const a = (i / N2) * PI2;
        ctx.save(); ctx.translate(cx, cy); ctx.rotate(a);
        ctx.beginPath(); ctx.roundRect(R2 - 9, -2, 8, 4, 2);
        ctx.fillStyle = "#9fa3ac"; ctx.fill(); ctx.restore();
      }
      ctx.beginPath(); ctx.arc(cx, cy, 19, 0, PI2); ctx.fillStyle = "#adb1ba"; ctx.fill();
      ctx.beginPath(); ctx.arc(cx, cy, 12, 0, PI2); ctx.fillStyle = "#c5c9d2"; ctx.fill();
      ctx.beginPath(); ctx.arc(cx, cy, 6, 0, PI2);  ctx.fillStyle = "#a5a9b2"; ctx.fill();
      ctx.beginPath(); ctx.arc(cx, cy, R1 + 4, 0, PI2);
      ctx.strokeStyle = "rgba(0,0,0,0.06)"; ctx.lineWidth = 1; ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, cy, R2 + 3, 0, PI2); ctx.stroke();
    }

    function drawGlow(t) {
      const pulse = 0.75 + 0.25 * Math.sin(t * 3);
      const g1 = ctx.createRadialGradient(cx, cy, R1 - 5, cx, cy, R1 + 20);
      g1.addColorStop(0,   `rgba(255,155,81,${0.20 * pulse})`);
      g1.addColorStop(0.5, `rgba(255,100,20,${0.12 * pulse})`);
      g1.addColorStop(1,   "rgba(255,80,0,0)");
      ctx.beginPath(); ctx.arc(cx, cy, R1 + 20, 0, PI2); ctx.fillStyle = g1; ctx.fill();
      const g2 = ctx.createRadialGradient(cx, cy, R2 - 4, cx, cy, R2 + 14);
      g2.addColorStop(0, `rgba(255,180,60,${0.15 * pulse})`);
      g2.addColorStop(1, "rgba(255,100,0,0)");
      ctx.beginPath(); ctx.arc(cx, cy, R2 + 14, 0, PI2); ctx.fillStyle = g2; ctx.fill();
    }

    function frame() {
      tRef.current += 0.016;
      const t = tRef.current;
      ctx.clearRect(0, 0, W, H);
      ctx.save();
      ctx.shadowColor = "rgba(37,52,63,0.12)";
      ctx.shadowBlur  = 20;
      ctx.beginPath(); ctx.arc(cx, cy, R1 + 11, 0, PI2);
      ctx.fillStyle = "#ccc"; ctx.fill();
      ctx.restore();
      drawGlow(t);
      FLAMES.forEach((f) => f.draw(t));
      drawPlate();
      rafRef.current = requestAnimationFrame(frame);
    }

    rafRef.current = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{ width: 300, height: 300, display: "block", flexShrink: 0 }}
    />
  );
}

/* ═══════════════════════════════════════════
   HERO VISUAL — canvas or image
═══════════════════════════════════════════ */
function HeroVisual() {
  if (HERO_IMAGE) {
    return (
      <img
        src={HERO_IMAGE}
        alt="Mauli Enterprises showroom"
        style={{
          width: "100%", height: "100%",
          objectFit: "cover", display: "block",
          borderRadius: "inherit",
        }}
      />
    );
  }
  return <GasBurner />;
}

/* ═══════════════════════════════════════════
   PRODUCT MEDIA — image or emoji
═══════════════════════════════════════════ */
function ProductMedia({ image, emoji, title }) {
  if (image) {
    return (
      <div className="prod-img-wrap">
        <img src={image} alt={title} className="prod-img" />
      </div>
    );
  }
  return <span className="prod-emoji">{emoji}</span>;
}

/* ═══════════════════════════════════════════
   SERVICE MEDIA — image or icon
═══════════════════════════════════════════ */
function ServiceMedia({ image, icon, title }) {
  if (image) {
    return (
      <div className="svc-img-wrap">
        <img src={image} alt={title} className="svc-img" />
      </div>
    );
  }
  return <span className="svc-icon">{icon}</span>;
}

/* ═══════════════════════════════════════════
   SCROLL REVEAL
═══════════════════════════════════════════ */
function useReveal() {
  const refs = useRef([]);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("vis"); io.unobserve(e.target); }
      }),
      { threshold: 0.1 }
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);
  return (i) => (el) => { refs.current[i] = el; };
}

/* ═══════════════════════════════════════════
   COUNTER ANIMATION
═══════════════════════════════════════════ */
function AnimatedStat({ val, label }) {
  const ref = useRef(null);
  const [displayed, setDisplayed] = useState("0");
  const animated = useRef(false);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !animated.current) {
        animated.current = true;
        const numeric = parseInt(val);
        if (isNaN(numeric)) { setDisplayed(val); return; }
        const suffix = val.replace(String(numeric), "");
        let start = 0;
        const duration = 1200;
        const step = (ts) => {
          if (!start) start = ts;
          const progress = Math.min((ts - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplayed(Math.floor(eased * numeric) + suffix);
          if (progress < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }
    }, { threshold: 0.5 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, [val]);

  return (
    <div ref={ref} style={{ textAlign: "center", padding: "36px 20px" }}>
      <div style={{
        fontSize: "clamp(36px,5vw,52px)", fontWeight: 900,
        color: "#FF9B51", fontFamily: "Georgia, serif",
        lineHeight: 1, marginBottom: 6,
      }}>{displayed}</div>
      <div style={{ fontSize: 13, color: "#8a9aa5", fontWeight: 500 }}>{label}</div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   CSS
═══════════════════════════════════════════ */
const CSS = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; }
  body { background: #EAEFEF; color: #25343F; }

  .rv  { opacity: 0; transform: translateY(32px);  transition: opacity .7s  cubic-bezier(.4,0,.2,1), transform .7s  cubic-bezier(.4,0,.2,1); }
  .rvl { opacity: 0; transform: translateX(-40px); transition: opacity .75s cubic-bezier(.4,0,.2,1), transform .75s cubic-bezier(.4,0,.2,1); }
  .rvr { opacity: 0; transform: translateX(40px);  transition: opacity .75s cubic-bezier(.4,0,.2,1), transform .75s cubic-bezier(.4,0,.2,1); }
  .rv.vis, .rvl.vis, .rvr.vis { opacity: 1; transform: none; }

  .desktop-nav { display: flex; }
  .mobile-menu-btn { display: none; }
  .mobile-menu { display: none; }
  @media (max-width: 768px) {
    .desktop-nav { display: none !important; }
    .mobile-menu-btn { display: block !important; }
    .mobile-menu { display: block !important; }
  }

  /* ── Hero ── */
  .hero {
    min-height: 100vh;
    background: linear-gradient(160deg, #EAEFEF 0%, #dde5e8 50%, #e4ecef 100%);
    display: flex; align-items: center; overflow: hidden; position: relative;
    padding-top: 68px;
  }
  .hero-blob-1 {
    position: absolute; width: 600px; height: 600px;
    border-radius: 60% 40% 55% 45% / 50% 60% 40% 50%;
    background: radial-gradient(ellipse, rgba(255,155,81,0.12) 0%, transparent 70%);
    top: -100px; right: -100px; pointer-events: none;
    animation: morphBlob 12s ease-in-out infinite;
  }
  .hero-blob-2 {
    position: absolute; width: 400px; height: 400px;
    border-radius: 45% 55% 40% 60% / 60% 40% 55% 45%;
    background: radial-gradient(ellipse, rgba(191,201,209,0.3) 0%, transparent 70%);
    bottom: 60px; left: -80px; pointer-events: none;
    animation: morphBlob 16s ease-in-out infinite reverse;
  }
  @keyframes morphBlob {
    0%,100% { border-radius: 60% 40% 55% 45% / 50% 60% 40% 50%; }
    33%      { border-radius: 40% 60% 45% 55% / 60% 40% 55% 45%; }
    66%      { border-radius: 55% 45% 60% 40% / 45% 55% 40% 60%; }
  }
  .hero-inner {
    max-width: 1100px; margin: 0 auto; padding: 80px 24px;
    display: flex; align-items: center; justify-content: space-between;
    gap: 48px; width: 100%; position: relative; z-index: 2;
  }
  .hero-left { max-width: 540px; }

  /* Refined location label — no marketing copy */
  .hero-location {
    display: inline-flex; align-items: center; gap: 10px;
    background: rgba(37,52,63,0.05); border: 1px solid rgba(37,52,63,0.1);
    color: #4e6270; font-size: 12px; font-weight: 600; letter-spacing: .05em;
    padding: 8px 18px; border-radius: 100px; margin-bottom: 28px;
  }
  .hero-loc-dot {
    width: 5px; height: 5px; border-radius: 50%; background: #FF9B51; flex-shrink: 0;
  }

  .hero-h1 {
    font-size: clamp(44px, 6.5vw, 76px); font-weight: 900; line-height: 1.0;
    color: #25343F; font-family: Georgia, serif; margin-bottom: 8px;
    letter-spacing: -0.02em;
  }
  .hero-h1 em { font-style: normal; color: #FF9B51; display: block; }

  /* Subtle ruled divider tagline */
  .hero-tagline {
    display: flex; align-items: center; gap: 12px;
    font-size: 11px; font-weight: 700; letter-spacing: .14em; text-transform: uppercase;
    color: #9aadb8; margin-bottom: 24px;
  }
  .hero-tagline::before, .hero-tagline::after {
    content: ''; flex: 1; max-width: 28px; height: 1px; background: #BFC9D1;
  }

  .hero-p {
    font-size: 17px; line-height: 1.72; color: #5a6e78; margin-bottom: 40px; max-width: 460px;
  }
  .hero-btns { display: flex; gap: 14px; flex-wrap: wrap; margin-bottom: 40px; }

  .btn-primary {
    background: #FF9B51; color: #fff; padding: 14px 30px;
    font-size: 15px; font-weight: 700; border: none; border-radius: 100px;
    cursor: pointer; text-decoration: none; display: inline-flex; align-items: center; gap: 8px;
    box-shadow: 0 6px 24px rgba(255,155,81,0.4);
    transition: transform .2s, box-shadow .2s;
  }
  .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 10px 32px rgba(255,155,81,0.5); }
  .btn-outline {
    background: transparent; color: #25343F;
    padding: 14px 28px; font-size: 15px; font-weight: 600;
    border: 1.5px solid #BFC9D1; border-radius: 100px;
    cursor: pointer; text-decoration: none; display: inline-flex; align-items: center; gap: 8px;
    transition: border-color .2s, background .2s, color .2s;
  }
  .btn-outline:hover { border-color: #FF9B51; color: #FF9B51; background: rgba(255,155,81,0.05); }

  /* Trust bar — numbers only, no marketing phrasing */
  .hero-trust {
    display: flex; align-items: stretch;
    background: rgba(255,255,255,0.65); border: 1px solid rgba(191,201,209,0.5);
    border-radius: 20px; overflow: hidden; backdrop-filter: blur(6px);
  }
  .trust-cell {
    flex: 1; display: flex; flex-direction: column;
    align-items: center; justify-content: center;
    padding: 16px 12px; border-right: 1px solid rgba(191,201,209,0.4);
  }
  .trust-cell:last-child { border-right: none; }
  .trust-val  { font-size: 18px; font-weight: 900; color: #25343F; font-family: Georgia, serif; line-height: 1; }
  .trust-lbl  { font-size: 10px; color: #8a9aa5; font-weight: 600; margin-top: 3px; text-align: center; }

  /* Hero visual */
  .hero-canvas-wrap { position: relative; flex-shrink: 0; }
  .hero-canvas-bg {
    width: 340px; height: 340px;
    background: linear-gradient(145deg, #fff 0%, #f0f4f5 100%);
    border-radius: 42% 58% 46% 54% / 50% 44% 56% 50%;
    display: flex; align-items: center; justify-content: center;
    box-shadow: 0 20px 60px rgba(37,52,63,0.1), 0 4px 16px rgba(37,52,63,0.06);
    animation: blobSpin 18s ease-in-out infinite; overflow: hidden;
  }
  @keyframes blobSpin {
    0%,100% { border-radius: 42% 58% 46% 54% / 50% 44% 56% 50%; }
    25%      { border-radius: 50% 50% 58% 42% / 44% 56% 44% 56%; }
    50%      { border-radius: 58% 42% 50% 50% / 56% 44% 56% 44%; }
    75%      { border-radius: 46% 54% 42% 58% / 44% 50% 56% 50%; }
  }
  /* Dark, restrained badge — no orange */
  .hero-badge {
    position: absolute; bottom: 10px; right: -10px;
    background: #25343F; color: #fff;
    font-size: 12px; font-weight: 700; letter-spacing: .04em;
    padding: 10px 18px; border-radius: 20px;
  }
  .hero-badge span { color: #FF9B51; }

  /* ── Stats ── */
  .stats-strip { background: #fff; border-top: 1px solid rgba(191,201,209,0.4); border-bottom: 1px solid rgba(191,201,209,0.4); }
  .stats-grid  { max-width: 1100px; margin: 0 auto; padding: 0 24px; display: grid; grid-template-columns: repeat(4,1fr); }
  .stat-divider { border-right: 1px solid rgba(191,201,209,0.5); }
  .stat-divider:last-child { border-right: none; }

  /* ── Sections ── */
  .sec { padding: 100px 0; }
  .sec-alt { background: #fff; }
  .sec-w { max-width: 1100px; margin: 0 auto; padding: 0 24px; }
  .sec-eyebrow {
    font-size: 11px; font-weight: 800; letter-spacing: .18em; text-transform: uppercase;
    color: #FF9B51; display: flex; align-items: center; gap: 10px; margin-bottom: 12px;
  }
  .sec-eyebrow::before { content:''; display:block; width:20px; height:2px; background:#FF9B51; border-radius:2px; }
  .sec-h2 {
    font-size: clamp(28px,4vw,44px); font-weight: 900; color: #25343F;
    font-family: Georgia, serif; line-height: 1.12; margin-bottom: 14px; letter-spacing: -0.02em;
  }
  .sec-sub { font-size: 16px; color: #8a9aa5; line-height: 1.65; max-width: 480px; }
  .sec-head { margin-bottom: 56px; }

  /* ── Products ── */
  .prod-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px,1fr)); gap: 20px; }
  .prod-card {
    background: #fff; border: 1.5px solid rgba(191,201,209,0.4);
    border-radius: 28px; padding: 30px 24px;
    position: relative; overflow: hidden; text-decoration: none; color: inherit; display: block;
    transition: transform .35s cubic-bezier(.4,0,.2,1), box-shadow .35s, border-color .35s;
  }
  .prod-card:hover { transform: translateY(-6px); box-shadow: 0 20px 50px rgba(37,52,63,0.1); border-color: rgba(255,155,81,0.3); }
  .prod-card::before {
    content:''; position:absolute; top:0; left:0; right:0; height:4px;
    background: linear-gradient(90deg, #FF9B51, rgba(255,155,81,0));
    border-radius: 28px 28px 0 0; opacity:0; transition: opacity .35s;
  }
  .prod-card:hover::before { opacity: 1; }

  /* Image or emoji media */
  .prod-img-wrap {
    width: 100%; height: 160px; border-radius: 16px; overflow: hidden;
    margin-bottom: 18px; background: #EAEFEF;
  }
  .prod-img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .prod-emoji { font-size: 40px; display: block; margin-bottom: 14px; }

  .prod-tag {
    display: inline-block; font-size: 10px; font-weight: 800; letter-spacing: .1em;
    text-transform: uppercase; padding: 4px 12px; border-radius: 100px; margin-bottom: 18px;
    background: rgba(255,155,81,0.1); color: #c97030;
  }
  .prod-title { font-size: 18px; font-weight: 800; color: #25343F; margin-bottom: 10px; font-family: Georgia, serif; }
  .prod-desc  { font-size: 14px; color: #8a9aa5; line-height: 1.65; margin-bottom: 18px; }
  .prod-brands { display: flex; gap: 6px; flex-wrap: wrap; }
  .brand-pill {
    font-size: 11px; font-weight: 600; color: #8a9aa5;
    background: #EAEFEF; border: 1px solid #BFC9D1; padding: 3px 10px; border-radius: 100px;
  }
  /* Animated arrow on hover */
  .prod-arrow {
    position: absolute; bottom: 24px; right: 24px;
    width: 30px; height: 30px; border-radius: 50%;
    background: rgba(255,155,81,0.1); border: 1.5px solid rgba(255,155,81,0.25);
    display: flex; align-items: center; justify-content: center;
    font-size: 13px; color: #FF9B51;
    opacity: 0; transform: translateX(-6px);
    transition: opacity .25s, transform .25s;
  }
  .prod-card:hover .prod-arrow { opacity: 1; transform: translateX(0); }

  /* ── Services ── */
  .svc-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px,1fr)); gap: 20px; }
  .svc-card {
    background: #EAEFEF; border: 1.5px solid rgba(191,201,209,0.4);
    border-radius: 28px; padding: 36px 26px; position: relative; overflow: hidden;
    text-decoration: none; color: inherit; display: block;
    transition: transform .35s cubic-bezier(.4,0,.2,1), box-shadow .35s, background .35s;
  }
  .svc-card:hover { transform: translateY(-5px); box-shadow: 0 16px 44px rgba(37,52,63,0.09); background: #fff; }
  .svc-num {
    position: absolute; top: 18px; right: 22px;
    font-size: 60px; font-weight: 900; color: rgba(191,201,209,0.35);
    font-family: Georgia, serif; line-height: 1; pointer-events: none; user-select: none;
  }
  .svc-img-wrap {
    width: 100%; height: 140px; border-radius: 14px; overflow: hidden;
    margin-bottom: 20px; background: #dde3e7;
  }
  .svc-img  { width: 100%; height: 100%; object-fit: cover; display: block; }
  .svc-icon { font-size: 32px; display: block; margin-bottom: 20px; }
  .svc-title { font-size: 18px; font-weight: 800; color: #25343F; margin-bottom: 10px; font-family: Georgia, serif; }
  .svc-desc  { font-size: 14px; color: #8a9aa5; line-height: 1.65; }
  .svc-accent { display: block; width: 28px; height: 3px; background: #FF9B51; border-radius: 2px; margin-bottom: 18px; }
  .svc-cta {
    display: inline-flex; align-items: center; gap: 6px;
    font-size: 13px; font-weight: 700; color: #FF9B51;
    margin-top: 16px; transition: gap .2s;
  }
  .svc-card:hover .svc-cta { gap: 10px; }

  /* ── About ── */
  .about-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 72px; align-items: center; }
  .about-visual {
    background: linear-gradient(145deg, #fff 0%, #edf2f4 100%);
    border: 1.5px solid rgba(191,201,209,0.4); border-radius: 36px; aspect-ratio: 1/1;
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    position: relative; overflow: hidden; gap: 10px;
  }
  .about-visual-emoji { font-size: 72px; }
  .about-visual-title { font-size: 16px; font-weight: 800; color: #25343F; font-family: Georgia, serif; }
  .about-visual-sub   { font-size: 13px; color: #8a9aa5; }
  .about-badge {
    position: absolute; bottom: 22px; right: 22px;
    background: #FF9B51; color: #fff; font-size: 13px; font-weight: 700;
    padding: 10px 18px; border-radius: 20px; box-shadow: 0 6px 20px rgba(255,155,81,0.4);
  }
  .about-feats { margin-top: 28px; display: flex; flex-direction: column; gap: 12px; }
  .about-feat {
    display: flex; align-items: flex-start; gap: 14px;
    border: 1.5px solid rgba(191,201,209,0.4); background: #fff;
    border-radius: 20px; padding: 16px 18px;
    transition: border-color .25s, box-shadow .25s;
  }
  .about-feat:hover { border-color: rgba(255,155,81,0.4); box-shadow: 0 4px 16px rgba(255,155,81,0.08); }
  .feat-dot   { width: 8px; height: 8px; background: #FF9B51; border-radius: 50%; flex-shrink: 0; margin-top: 5px; }
  .feat-title { font-size: 14px; font-weight: 700; color: #25343F; margin-bottom: 3px; }
  .feat-text  { font-size: 13px; color: #8a9aa5; line-height: 1.55; }

  /* ── Contact ── */
  .contact-grid { display: grid; grid-template-columns: 1fr 1.15fr; gap: 56px; align-items: start; }
  .cinfo-items  { margin-top: 32px; display: flex; flex-direction: column; gap: 16px; }
  .cinfo-item   { display: flex; align-items: flex-start; gap: 14px; }
  .cinfo-icon {
    width: 44px; height: 44px; background: rgba(255,155,81,0.1);
    border: 1.5px solid rgba(255,155,81,0.2); border-radius: 14px;
    display: flex; align-items: center; justify-content: center; font-size: 20px; flex-shrink: 0;
  }
  .cinfo-label { font-size: 10px; font-weight: 800; color: #FF9B51; text-transform: uppercase; letter-spacing: .1em; margin-bottom: 4px; }
  .cinfo-val   { font-size: 15px; font-weight: 600; color: #25343F; }
  .cform-box {
    background: #fff; border: 1.5px solid rgba(191,201,209,0.4);
    border-radius: 32px; padding: 40px 36px; box-shadow: 0 8px 40px rgba(37,52,63,0.06);
  }
  .cform-title { font-size: 22px; font-weight: 900; color: #25343F; margin-bottom: 6px; font-family: Georgia, serif; }
  .cform-sub   { font-size: 14px; color: #8a9aa5; margin-bottom: 28px; }
  .fgroup { margin-bottom: 16px; }
  .flabel {
    display: block; font-size: 11px; font-weight: 700; color: #8a9aa5;
    text-transform: uppercase; letter-spacing: .08em; margin-bottom: 7px;
  }
  .finput {
    width: 100%; background: #EAEFEF; border: 1.5px solid rgba(191,201,209,0.5);
    border-radius: 16px; padding: 13px 16px; font-size: 15px; color: #25343F;
    outline: none; transition: border-color .2s, box-shadow .2s, background .2s; font-family: inherit;
  }
  .finput:focus { border-color: #FF9B51; box-shadow: 0 0 0 3px rgba(255,155,81,0.12); background: #fff; }
  .finput::placeholder { color: #BFC9D1; }
  textarea.finput { resize: vertical; min-height: 108px; }
  .fsub {
    width: 100%; background: #FF9B51; color: #fff; border: none;
    border-radius: 100px; padding: 15px; font-size: 15px; font-weight: 700;
    cursor: pointer; font-family: inherit; margin-top: 6px;
    box-shadow: 0 6px 24px rgba(255,155,81,0.4);
    transition: transform .15s, box-shadow .15s;
  }
  .fsub:hover { transform: translateY(-1px); box-shadow: 0 10px 32px rgba(255,155,81,0.5); }
  .fsuccess { text-align: center; padding: 48px 20px; }
  .fsuccess-icon { font-size: 52px; display: block; margin-bottom: 16px; }
  .fsuccess h3 { font-size: 22px; font-weight: 900; color: #25343F; margin-bottom: 8px; font-family: Georgia, serif; }
  .fsuccess p  { font-size: 15px; color: #8a9aa5; }

  /* ── Map ── */
  .map-sec { padding: 80px 0 0; background: #fff; }
  .map-frame {
    border-radius: 28px; overflow: hidden;
    border: 1.5px solid rgba(191,201,209,0.4);
    box-shadow: 0 8px 40px rgba(37,52,63,0.08); position: relative;
  }
  .map-badge {
    position: absolute; top: 18px; left: 18px; z-index: 10;
    background: rgba(234,239,239,0.96); backdrop-filter: blur(8px);
    border: 1px solid rgba(191,201,209,0.5); border-radius: 18px; padding: 12px 18px;
    box-shadow: 0 4px 16px rgba(37,52,63,0.1);
  }
  .map-badge-name { font-size: 14px; font-weight: 800; color: #25343F; }
  .map-badge-addr { font-size: 12px; color: #8a9aa5; margin-top: 2px; }

  /* ── Footer ── */
  footer { background: #25343F; padding: 56px 24px 36px; }
  .foot-w { max-width: 1100px; margin: 0 auto; text-align: center; }
  .foot-logo { font-size: 24px; font-weight: 900; color: #fff; font-family: Georgia, serif; margin-bottom: 8px; }
  .foot-logo span { color: #FF9B51; }
  .foot-tag { font-size: 13px; color: rgba(255,255,255,.35); margin-bottom: 32px; }
  .foot-links { display: flex; justify-content: center; flex-wrap: wrap; gap: 4px; margin-bottom: 32px; }
  .foot-links a { color: rgba(255,255,255,.4); text-decoration: none; font-size: 14px; padding: 6px 16px; border-radius: 100px; transition: color .2s, background .2s; }
  .foot-links a:hover { color: #FF9B51; background: rgba(255,155,81,0.08); }
  .foot-div  { height: 1px; background: rgba(255,255,255,.08); margin: 0 0 20px; }
  .foot-copy { font-size: 12px; color: rgba(255,255,255,.2); }

  /* ── Responsive ── */
  @media (max-width: 900px) {
    .about-grid, .contact-grid { grid-template-columns: 1fr; gap: 40px; }
    .stats-grid { grid-template-columns: repeat(2,1fr); }
    .stat-divider:nth-child(2) { border-right: none; }
    .stat-divider:nth-child(1), .stat-divider:nth-child(2) { border-bottom: 1px solid rgba(191,201,209,0.4); }
  }
  @media (max-width: 680px) {
    .hero-inner  { flex-direction: column; text-align: center; padding: 48px 24px 64px; }
    .hero-left   { max-width: 100%; }
    .hero-p      { max-width: 100%; }
    .hero-btns   { justify-content: center; }
    .hero-trust  { border-radius: 16px; }
    .trust-cell  { padding: 12px 8px; }
    .trust-val   { font-size: 15px; }
    .trust-lbl   { font-size: 9px; }
    .hero-canvas-bg { width: 260px; height: 260px; }
    .cform-box   { padding: 28px 20px; }
    .sec         { padding: 72px 0; }
  }
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
    .rv, .rvl, .rvr { opacity: 1; transform: none; }
  }
`;

/* ═══════════════════════════════════════════
   PAGE
═══════════════════════════════════════════ */
export default function Home() {
  const ref = useReveal();
  const [form, setForm] = useState({ name: "", phone: "", msg: "", sent: false });

  const go = (e, id) => {
    e.preventDefault();
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <style>{CSS}</style>

      {/* ═══ HERO ═══ */}
      <section className="hero" id="home">
        <div className="hero-blob-1" />
        <div className="hero-blob-2" />
        <div className="hero-inner">

          <div className="hero-left rvl" ref={ref(0)}>
            {/* Clean location label — professional, no marketing tagline */}
            <div className="hero-location">
              <span className="hero-loc-dot" />
              Chiplun, Ratnagiri · Maharashtra
            </div>

            <h1 className="hero-h1">
              Mauli
              <em>Enterprises</em>
            </h1>

            {/* Ruled divider tagline */}
            <div className="hero-tagline">Gas Appliances &amp; Services</div>

            <p className="hero-p">
              From a single kitchen stove to full hotel gas pipeline systems — we supply, install and service every gas need in one place. Serving homes, hotels and restaurants across Chiplun and the Konkan coast.
            </p>

            <div className="hero-btns">
              <a className="btn-primary" href="#products" onClick={(e) => go(e, "#products")}>
                Explore Products →
              </a>
              <a className="btn-outline" href="#contact" onClick={(e) => go(e, "#contact")}>
                Book a Service
              </a>
            </div>

            {/* Trust bar — metrics only */}
            <div className="hero-trust">
              {[
                { val: "500+", lbl: "Homes Served" },
                { val: "80+",  lbl: "Restaurants" },
                { val: "15 yr", lbl: "In Business" },
                { val: "ISI",  lbl: "Certified" },
              ].map((t) => (
                <div className="trust-cell" key={t.val}>
                  <span className="trust-val">{t.val}</span>
                  <span className="trust-lbl">{t.lbl}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-canvas-wrap rvr" ref={ref(1)}>
            <div className="hero-canvas-bg">
              <HeroVisual />
            </div>
            <div className="hero-badge">Est. <span>2009</span> · Chiplun</div>
          </div>

        </div>
      </section>

      {/* ═══ STATS ═══ */}
      <div className="stats-strip">
        <div className="stats-grid">
          {STATS.map((s, i) => (
            <div className="stat-divider" key={i}>
              <AnimatedStat val={s.val} label={s.label} />
            </div>
          ))}
        </div>
      </div>

      {/* ═══ PRODUCTS — each card links to /products/[slug] ═══ */}
      <section className="sec" id="products">
        <div className="sec-w">
          <div className="sec-head rv" ref={ref(20)}>
            <div className="sec-eyebrow">Products</div>
            <h2 className="sec-h2">Gas Appliances for Every Need</h2>
            <p className="sec-sub">Quality gas appliances for your home, kitchen, or entire hotel — we stock it all.</p>
          </div>
          <div className="prod-grid">
            {PRODUCTS.map((p, i) => (
              <Link
                href={`/products/${p.slug}`}
                className="prod-card rv"
                ref={ref(30 + i)}
                key={i}
                style={{ transitionDelay: `${i * 0.1}s` }}
              >
                <span className="prod-tag">{p.tag}</span>
                <ProductMedia image={p.image} emoji={p.emoji} title={p.title} />
                <div className="prod-title">{p.title}</div>
                <p className="prod-desc">{p.desc}</p>
                <div className="prod-brands">
                  {p.brands.map((b) => <span className="brand-pill" key={b}>{b}</span>)}
                </div>
                <div className="prod-arrow">→</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ SERVICES — each card routes to #contact ═══ */}
      <section className="sec sec-alt" id="services">
        <div className="sec-w">
          <div className="sec-head rv" ref={ref(40)}>
            <div className="sec-eyebrow">Services</div>
            <h2 className="sec-h2">Repair &amp; Maintenance</h2>
            <p className="sec-sub">Fast turnaround, genuine parts, experienced technicians — we keep your gas systems running safely.</p>
          </div>
          <div className="svc-grid">
            {SERVICES.map((s, i) => (
              <a
                href="#contact"
                onClick={(e) => go(e, "#contact")}
                className="svc-card rv"
                ref={ref(50 + i)}
                key={i}
                style={{ transitionDelay: `${i * 0.1}s` }}
              >
                <div className="svc-num">0{i + 1}</div>
                <span className="svc-accent" />
                <ServiceMedia image={s.image} icon={s.icon} title={s.title} />
                <div className="svc-title">{s.title}</div>
                <p className="svc-desc">{s.desc}</p>
                <span className="svc-cta">Book this service →</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ ABOUT ═══ */}
      <section className="sec" id="about">
        <div className="sec-w">
          <div className="about-grid">
            <div className="about-visual rvl" ref={ref(60)}>
              <span className="about-visual-emoji">🔥</span>
              <span className="about-visual-title">Mauli Enterprises</span>
              <span className="about-visual-sub">Chiplun · Est. 2009</span>
              <div className="about-badge">Konkan's Trusted Name</div>
            </div>
            <div className="rvr" ref={ref(61)}>
              <div className="sec-eyebrow">About</div>
              <h2 className="sec-h2">Built on Trust,<br />Backed by Experience</h2>
              <p style={{ fontSize: 16, color: "#8a9aa5", lineHeight: 1.7, marginBottom: 0 }}>
                Mauli Enterprises has been the go-to name for gas appliances and services in Chiplun for over 15 years. From supplying ISI-certified stoves to engineering complete pipeline systems for hotels, our work stands on reliability and professional standards.
              </p>
              <div className="about-feats">
                {ABOUT_FEATURES.map((f, i) => (
                  <div className="about-feat" key={i}>
                    <span className="feat-dot" />
                    <div>
                      <div className="feat-title">{f.title}</div>
                      <div className="feat-text">{f.text}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ CONTACT ═══ */}
      <section className="sec sec-alt" id="contact">
        <div className="sec-w">
          <div className="contact-grid">
            <div className="rvl" ref={ref(70)}>
              <div className="sec-eyebrow">Contact</div>
              <h2 className="sec-h2">We're Here<br />to Help</h2>
              <p style={{ fontSize: 16, color: "#8a9aa5", lineHeight: 1.7, marginBottom: 0 }}>
                Reach out for product enquiries, installation quotes, or emergency repairs. Our team is available 6 days a week.
              </p>
              <div className="cinfo-items">
                {[
                  { icon: "📍", label: "Location",        val: "Chiplun, Ratnagiri District, Maharashtra" },
                  { icon: "📞", label: "Phone",            val: "+91 XXXXX XXXXX" },
                  { icon: "⏰", label: "Working Hours",    val: "Mon – Sat: 9:00 AM – 7:00 PM" },
                  { icon: "🔧", label: "Emergency Repair", val: "Same-day response on call" },
                ].map((c, i) => (
                  <div className="cinfo-item" key={i}>
                    <div className="cinfo-icon">{c.icon}</div>
                    <div>
                      <div className="cinfo-label">{c.label}</div>
                      <div className="cinfo-val">{c.val}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rvr" ref={ref(71)}>
              <div className="cform-box">
                {form.sent ? (
                  <div className="fsuccess">
                    <span className="fsuccess-icon">✅</span>
                    <h3>Message Received!</h3>
                    <p>We'll get back to you shortly. Thank you for reaching out to Mauli Enterprises.</p>
                  </div>
                ) : (
                  <>
                    <div className="cform-title">Send Us a Message</div>
                    <div className="cform-sub">For quotes, repairs, or product enquiries</div>
                    <div className="fgroup">
                      <label className="flabel">Your Name</label>
                      <input className="finput" type="text" placeholder="Ramesh Patil"
                        value={form.name} onChange={(e) => setForm(s => ({ ...s, name: e.target.value }))} />
                    </div>
                    <div className="fgroup">
                      <label className="flabel">Phone Number</label>
                      <input className="finput" type="tel" placeholder="+91 98765 43210"
                        value={form.phone} onChange={(e) => setForm(s => ({ ...s, phone: e.target.value }))} />
                    </div>
                    <div className="fgroup">
                      <label className="flabel">Message</label>
                      <textarea className="finput" placeholder="I need a gas stove installed at my restaurant…"
                        value={form.msg} onChange={(e) => setForm(s => ({ ...s, msg: e.target.value }))} />
                    </div>
                    <button className="fsub" onClick={() => setForm(s => ({ ...s, sent: true }))}>
                      Send Message →
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ MAP ═══ */}
      <div className="map-sec">
        <div className="sec-w">
          <div style={{ textAlign: "center", marginBottom: 40 }} className="rv" ref={ref(80)}>
            <div className="sec-eyebrow" style={{ justifyContent: "center" }}>Location</div>
            <h2 className="sec-h2" style={{ textAlign: "center" }}>Visit Us in Chiplun</h2>
          </div>
          <div className="map-frame rv" ref={ref(81)}>
            <div className="map-badge">
              <div className="map-badge-name">🔥 Mauli Enterprises</div>
              <div className="map-badge-addr">Chiplun, Ratnagiri, Maharashtra</div>
            </div>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d30411.38!2d73.5210!3d17.5313!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be80f16a99ed6af%3A0x8b54dfd3d14fd8fd!2sChiplun%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%" height="400"
              style={{ border: 0, display: "block" }}
              allowFullScreen="" loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Mauli Enterprises — Chiplun, Maharashtra"
            />
          </div>
        </div>
      </div>

      {/* ═══ FOOTER ═══ */}
      <footer>
        <div className="foot-w">
          <div className="foot-logo">Mauli <span>Enterprises</span></div>
          <div className="foot-tag">Gas Stoves · Geysers · Pipelines · Repairs — Chiplun, Maharashtra</div>
          <div className="foot-links">
            {["home", "products", "services", "about", "contact"].map((l) => (
              <a key={l} href={`#${l}`} onClick={(e) => go(e, `#${l}`)}>
                {l.charAt(0).toUpperCase() + l.slice(1)}
              </a>
            ))}
          </div>
          <div className="foot-div" />
          <div className="foot-copy">© {new Date().getFullYear()} Mauli Enterprises, Chiplun. All rights reserved.</div>
        </div>
      </footer>
    </>
  );
}