"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";

function useReveal() {
  const refs = useRef([]);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add("vis"); io.unobserve(e.target); }
      }),
      { threshold: 0.07 }
    );
    refs.current.forEach(el => el && io.observe(el));
    return () => io.disconnect();
  }, []);
  return (i) => (el) => { refs.current[i] = el; };
}

function AnimatedNumber({ target, suffix = "" }) {
  const ref = useRef(null);
  const [val, setVal] = useState(0);
  const done = useRef(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !done.current) {
        done.current = true;
        let s = 0;
        const step = ts => {
          if (!s) s = ts;
          const p = Math.min((ts - s) / 1400, 1);
          const ease = 1 - Math.pow(1 - p, 3);
          setVal(Math.floor(ease * target));
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }
    }, { threshold: 0.5 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, [target]);
  return <span ref={ref}>{val}{suffix}</span>;
}

const TIMELINE = [
  { year: "2009", title: "Founded in Chiplun", desc: "Started as a one-man gas stove repair and supply operation serving homes in Chiplun. Built on a simple promise: honest work, fair prices, and showing up when called." },
  { year: "2012", title: "Expanded to Geysers", desc: "Added gas geyser supply and servicing to our portfolio as demand from hotels and larger homes grew along the Konkan coast." },
  { year: "2015", title: "Commercial Clients", desc: "Began serving hotel and restaurant kitchens with heavy-duty commercial burners and pipeline installation — a turning point that defined the business." },
  { year: "2018", title: "Pipeline Division", desc: "Launched a dedicated gas pipeline installation team with certified engineers, handling full residential and commercial projects from planning to pressure testing." },
  { year: "2021", title: "500+ Homes Milestone", desc: "Crossed 500 residential customers and 60 commercial clients. By now, Mauli Enterprises had become synonymous with gas solutions in Ratnagiri district." },
  { year: "2024", title: "Still Growing", desc: "Today we serve over 500 homes and 80+ hotels and restaurants, with the same values that started us: reliability, craftsmanship, and always picking up the phone." },
];

const VALUES = [
  { icon: "🏅", title: "No Compromise on Safety", text: "Every product we stock is BIS/ISI certified. Every pipeline we install is pressure-tested. Safety is the job, not a checkbox." },
  { icon: "🤝", title: "Honest Pricing", text: "We quote upfront and stick to it. No hidden charges, no upselling parts you don't need. What we say is what you pay." },
  { icon: "⚡", title: "We Show Up Fast", text: "Most repairs are done the same day you call. A gas problem isn't something you can wait a week to fix — and we know that." },
  { icon: "📐", title: "Certified Craftsmanship", text: "Licensed engineers for all installation work. Commercial kitchens, residential pipelines, every project done to spec." },
  { icon: "📞", title: "Always Reachable", text: "Six days a week, 9 AM to 7 PM. Emergency line always on. We don't disappear after the sale." },
  { icon: "🧰", title: "Genuine Parts Only", text: "We source directly from authorised distributors of Sunflame, Prestige, Racold and others. No grey market components." },
];

const WHAT_WE_DO = [
  {
    num: "01",
    title: "Domestic Gas Stoves",
    text: "2-burner to 4-burner stoves for everyday home cooking. We carry ISI-certified models from Sunflame, Prestige and Elica — glass tops, auto ignition, heavy brass burners.",
    img: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80&auto=format&fit=crop",
  },
  {
    num: "02",
    title: "Commercial Burners & Ranges",
    text: "High-pressure commercial burners for hotel kitchens, restaurant stoves and catering operations. Rated for continuous heavy-duty use.",
    img: "https://images.unsplash.com/photo-1590794056226-79ef3a8147e1?w=600&q=80&auto=format&fit=crop",
  },
  {
    num: "03",
    title: "Gas Geysers",
    text: "Instant and storage gas water heaters for homes and hotels. 6L to 25L range from Racold, Bajaj and Venus — fast heating, energy efficient.",
    img: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=600&q=80&auto=format&fit=crop",
  },
  {
    num: "04",
    title: "Gas Pipeline Systems",
    text: "End-to-end pipeline design, material supply and certified installation for residential societies, hotels and commercial properties across Ratnagiri.",
    img: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=600&q=80&auto=format&fit=crop",
  },
  {
    num: "05",
    title: "Repair & Servicing",
    text: "Burner cleaning, ignition repair, regulator replacement, geyser thermostat calibration, valve servicing — all models, all brands, most jobs same-day.",
    img: "https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=600&q=80&auto=format&fit=crop",
  },
  {
    num: "06",
    title: "Annual Maintenance Contracts",
    text: "Scheduled safety audits for commercial kitchens. Stay compliant, stay safe, avoid costly emergency breakdowns.",
    img: "https://images.unsplash.com/photo-1581092334651-ddf19d979b2c?w=600&q=80&auto=format&fit=crop",
  },
];

const AREA_BRANDS = ["Sunflame", "Prestige", "Elica", "Glen", "Racold", "Bajaj", "Venus"];

const CSS = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; }
  body { background: #EAEFEF; color: #25343F; }

  .rv  { opacity:0; transform:translateY(28px); transition:opacity .65s cubic-bezier(.4,0,.2,1), transform .65s cubic-bezier(.4,0,.2,1); }
  .rvl { opacity:0; transform:translateX(-36px); transition:opacity .7s ease, transform .7s ease; }
  .rvr { opacity:0; transform:translateX(36px);  transition:opacity .7s ease, transform .7s ease; }
  .rv.vis, .rvl.vis, .rvr.vis { opacity:1; transform:none; }

  /* ── HEADER ── */
  .ab-header {
    background: #25343F;
    min-height: 72vh; display: flex; align-items: center;
    position: relative; overflow: hidden; padding: 140px 28px 100px;
  }
  .ab-header-grid {
    max-width: 1160px; margin: 0 auto; width: 100%;
    display: grid; grid-template-columns: 1fr 1fr; gap: 64px; align-items: center;
  }
  .ab-blob {
    position: absolute; border-radius: 50%; pointer-events: none;
    background: radial-gradient(ellipse, rgba(255,155,81,0.1) 0%, transparent 70%);
  }
  .ab-blob-1 { width: 600px; height: 600px; top: -200px; right: -100px; }
  .ab-blob-2 { width: 350px; height: 350px; bottom: -80px; left: 100px; }
  .ab-eyebrow {
    display: inline-flex; align-items: center; gap: 8px;
    background: rgba(255,155,81,0.12); border: 1px solid rgba(255,155,81,0.25);
    color: #FF9B51; font-size: 10px; font-weight: 800;
    letter-spacing: .18em; text-transform: uppercase;
    padding: 6px 14px; border-radius: 100px; margin-bottom: 24px;
  }
  .ab-h1 {
    font-size: clamp(36px, 5vw, 60px); font-weight: 900;
    color: #EAEFEF; font-family: Georgia, serif;
    line-height: 1.08; letter-spacing: -0.02em; margin-bottom: 20px;
  }
  .ab-h1 em { font-style: normal; color: #FF9B51; }
  .ab-lead { font-size: 17px; color: rgba(234,239,239,0.55); line-height: 1.75; margin-bottom: 32px; }
  .ab-header-cta {
    display: inline-flex; align-items: center; gap: 8px;
    background: #FF9B51; color: #fff; padding: 14px 28px;
    border-radius: 100px; font-size: 14px; font-weight: 700;
    text-decoration: none; box-shadow: 0 6px 24px rgba(255,155,81,0.4);
    transition: transform .2s, box-shadow .2s;
  }
  .ab-header-cta:hover { transform: translateY(-2px); box-shadow: 0 10px 32px rgba(255,155,81,0.5); }

  /* Header image mosaic */
  .ab-header-visual { display: grid; grid-template-columns: 1fr 1fr; grid-template-rows: auto auto; gap: 12px; position: relative; z-index: 2; }
  .ab-vis-main { grid-column: 1/3; height: 220px; border-radius: 22px; overflow: hidden; }
  .ab-vis-sm { height: 140px; border-radius: 18px; overflow: hidden; }
  .ab-vis-img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .ab-est-badge {
    position: absolute; bottom: -14px; right: 14px;
    background: #FF9B51; color: #fff;
    font-size: 12px; font-weight: 800; padding: 10px 18px; border-radius: 18px;
    box-shadow: 0 6px 20px rgba(255,155,81,0.45);
  }

  /* ── STATS BAR ── */
  .ab-stats { background: #fff; border-bottom: 1px solid rgba(191,201,209,0.35); }
  .ab-stats-inner { max-width: 1160px; margin: 0 auto; padding: 0 28px; display: grid; grid-template-columns: repeat(4,1fr); }
  .ab-stat { text-align: center; padding: 36px 20px; border-right: 1px solid rgba(191,201,209,0.4); }
  .ab-stat:last-child { border-right: none; }
  .ab-stat-num { font-size: 48px; font-weight: 900; color: #FF9B51; font-family: Georgia, serif; line-height: 1; display: block; }
  .ab-stat-lbl { font-size: 13px; color: #8a9aa5; margin-top: 6px; }

  /* ── SEC ── */
  .sec { padding: 96px 0; }
  .sec-alt { background: #fff; }
  .sec-w { max-width: 1160px; margin: 0 auto; padding: 0 28px; }
  .eyebrow {
    font-size: 10px; font-weight: 800; letter-spacing: .18em; text-transform: uppercase;
    color: #FF9B51; display: flex; align-items: center; gap: 10px; margin-bottom: 12px;
  }
  .eyebrow::before { content:''; display:block; width:18px; height:2px; background:#FF9B51; border-radius:2px; }
  .sec-h2 {
    font-size: clamp(26px, 3.8vw, 42px); font-weight: 900; color: #25343F;
    font-family: Georgia, serif; line-height: 1.12; margin-bottom: 14px; letter-spacing: -0.02em;
  }
  .sec-sub { font-size: 16px; color: #8a9aa5; line-height: 1.65; max-width: 480px; }

  /* ── STORY ── */
  .story-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 72px; align-items: start; }
  .story-body p { font-size: 16px; color: #5a6e78; line-height: 1.8; margin-bottom: 18px; }
  .story-body p:last-child { margin-bottom: 0; }
  .story-pull {
    background: #25343F; border-radius: 24px; padding: 32px 28px; margin-top: 28px;
    position: relative; overflow: hidden;
  }
  .story-pull-glow { position: absolute; width: 200px; height: 200px; border-radius:50%; background: radial-gradient(ellipse, rgba(255,155,81,0.15) 0%, transparent 70%); bottom:-60px; right:-40px; pointer-events:none; }
  .story-pull-quote { font-size: 18px; font-weight: 700; color: #EAEFEF; font-family: Georgia, serif; line-height: 1.5; font-style: italic; position: relative; z-index:2; }
  .story-pull-attr { font-size: 12px; color: rgba(234,239,239,0.4); margin-top: 14px; font-weight: 600; text-transform: uppercase; letter-spacing: .1em; position:relative; z-index:2; }
  .story-img-col { display: flex; flex-direction: column; gap: 12px; }
  .story-img-main { height: 280px; border-radius: 24px; overflow: hidden; box-shadow: 0 12px 40px rgba(37,52,63,0.12); }
  .story-img-sm { height: 160px; border-radius: 18px; overflow: hidden; box-shadow: 0 6px 20px rgba(37,52,63,0.08); }
  .story-img-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
  .story-img { width:100%; height:100%; object-fit:cover; display:block; transition:transform .4s ease; }
  .story-img-main:hover .story-img, .story-img-sm:hover .story-img { transform:scale(1.04); }

  /* ── VALUES ── */
  .values-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 20px; }
  .value-card {
    background: #fff; border: 1.5px solid rgba(191,201,209,0.35);
    border-radius: 24px; padding: 28px 24px;
    transition: transform .3s ease, box-shadow .3s ease, border-color .3s;
    position: relative; overflow: hidden;
  }
  .value-card::before {
    content:''; position:absolute; top:0; left:0; right:0; height:3px;
    background: linear-gradient(90deg, #FF9B51, transparent);
    border-radius: 24px 24px 0 0; opacity:0; transition: opacity .3s;
  }
  .value-card:hover { transform:translateY(-5px); box-shadow:0 16px 44px rgba(37,52,63,0.09); border-color:rgba(255,155,81,0.25); }
  .value-card:hover::before { opacity:1; }
  .value-icon { font-size: 28px; margin-bottom: 14px; display:block; }
  .value-title { font-size: 15px; font-weight: 800; color: #25343F; margin-bottom: 8px; font-family: Georgia, serif; }
  .value-text { font-size: 13px; color: #8a9aa5; line-height: 1.65; }

  /* ── TIMELINE ── */
  .timeline { position: relative; padding: 8px 0; }
  .timeline::before {
    content:''; position:absolute; left: 31px; top:0; bottom:0; width:2px;
    background: linear-gradient(to bottom, rgba(255,155,81,0.6), rgba(191,201,209,0.2));
    border-radius: 2px;
  }
  .tl-item {
    display: flex; gap: 28px; margin-bottom: 40px; position: relative;
  }
  .tl-item:last-child { margin-bottom: 0; }
  .tl-dot-wrap { flex-shrink:0; display:flex; flex-direction:column; align-items:center; }
  .tl-dot {
    width: 16px; height: 16px; border-radius: 50%;
    background: #FF9B51; border: 3px solid #EAEFEF;
    box-shadow: 0 0 0 3px rgba(255,155,81,0.25);
    margin-top: 4px; flex-shrink:0; position:relative; z-index:2;
    transition: transform .25s;
  }
  .tl-item:hover .tl-dot { transform: scale(1.3); }
  .tl-spacer { flex: 1; }
  .tl-year {
    font-size: 11px; font-weight: 800; color: #FF9B51; letter-spacing:.12em;
    text-transform: uppercase; margin-bottom: 5px;
  }
  .tl-title { font-size: 16px; font-weight: 800; color: #25343F; margin-bottom: 6px; font-family: Georgia, serif; }
  .tl-desc { font-size: 13.5px; color: #8a9aa5; line-height: 1.65; }
  .tl-content {
    background: #fff; border: 1.5px solid rgba(191,201,209,0.35);
    border-radius: 20px; padding: 20px 22px; flex:1;
    transition: border-color .25s, box-shadow .25s;
  }
  .tl-item:hover .tl-content { border-color: rgba(255,155,81,0.3); box-shadow: 0 4px 20px rgba(37,52,63,0.06); }

  /* ── WHAT WE DO ── */
  .wwd-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 22px; }
  .wwd-card {
    background: #EAEFEF; border: 1.5px solid rgba(191,201,209,0.3);
    border-radius: 24px; overflow:hidden;
    transition: transform .3s ease, box-shadow .3s ease, background .3s;
  }
  .wwd-card:hover { transform:translateY(-5px); box-shadow:0 18px 44px rgba(37,52,63,0.1); background:#fff; }
  .wwd-img-wrap { height: 160px; overflow:hidden; position:relative; }
  .wwd-img { width:100%; height:100%; object-fit:cover; display:block; transition:transform .5s ease; }
  .wwd-card:hover .wwd-img { transform:scale(1.06); }
  .wwd-num {
    position:absolute; top:12px; left:12px;
    font-size:11px; font-weight:800; letter-spacing:.1em;
    background:rgba(37,52,63,0.72); backdrop-filter:blur(6px);
    color:#EAEFEF; padding:3px 10px; border-radius:100px;
  }
  .wwd-body { padding:20px 20px 24px; }
  .wwd-title { font-size:15px; font-weight:800; color:#25343F; margin-bottom:6px; font-family:Georgia,serif; }
  .wwd-text { font-size:13px; color:#8a9aa5; line-height:1.65; }

  /* ── BRANDS ── */
  .brands-sec { background: #25343F; padding: 64px 28px; }
  .brands-inner { max-width: 1160px; margin:0 auto; text-align:center; }
  .brands-title { font-size: 13px; font-weight:700; color:rgba(234,239,239,0.35); text-transform:uppercase; letter-spacing:.18em; margin-bottom:36px; }
  .brands-row { display:flex; flex-wrap:wrap; justify-content:center; gap:12px; }
  .brand-badge {
    background:rgba(255,255,255,0.06); border:1px solid rgba(255,255,255,0.1);
    color:rgba(234,239,239,0.6); font-size:14px; font-weight:700;
    padding:12px 26px; border-radius:100px;
    transition:background .2s, color .2s, border-color .2s;
  }
  .brand-badge:hover { background:rgba(255,155,81,0.12); border-color:rgba(255,155,81,0.3); color:#FF9B51; }

  /* ── COVERAGE ── */
  .coverage-grid { display:grid; grid-template-columns:1fr 1fr; gap:48px; align-items:center; }
  .coverage-list { display:flex; flex-direction:column; gap:10px; margin-top:24px; }
  .coverage-item {
    display:flex; align-items:center; gap:12px;
    background:#EAEFEF; border-radius:14px; padding:12px 16px;
    transition:background .2s;
  }
  .coverage-item:hover { background:#fff; }
  .cov-dot { width:8px; height:8px; background:#FF9B51; border-radius:50%; flex-shrink:0; }
  .cov-name { font-size:14px; font-weight:600; color:#25343F; }
  .cov-tag { margin-left:auto; font-size:10px; font-weight:700; text-transform:uppercase; letter-spacing:.08em; background:rgba(255,155,81,0.1); color:#FF9B51; padding:2px 9px; border-radius:100px; }
  .coverage-map { border-radius:28px; overflow:hidden; border:1.5px solid rgba(191,201,209,0.35); box-shadow:0 8px 40px rgba(37,52,63,0.08); }

  /* ── CTA SECTION ── */
  .cta-sec {
    background: linear-gradient(135deg, #25343F 0%, #1a252f 100%);
    padding: 96px 28px; text-align:center; position:relative; overflow:hidden;
  }
  .cta-blob { position:absolute; border-radius:50%; background:radial-gradient(ellipse, rgba(255,155,81,0.12) 0%, transparent 70%); pointer-events:none; }
  .cta-blob-1 { width:400px; height:400px; top:-100px; right:-100px; }
  .cta-blob-2 { width:300px; height:300px; bottom:-80px; left:50px; }
  .cta-inner { max-width:640px; margin:0 auto; position:relative; z-index:2; }
  .cta-pill { display:inline-flex; align-items:center; gap:8px; background:rgba(255,155,81,0.12); border:1px solid rgba(255,155,81,0.25); color:#FF9B51; font-size:10px; font-weight:800; letter-spacing:.18em; text-transform:uppercase; padding:6px 14px; border-radius:100px; margin-bottom:24px; }
  .cta-h2 { font-size:clamp(28px,4vw,48px); font-weight:900; color:#EAEFEF; font-family:Georgia,serif; line-height:1.1; margin-bottom:16px; letter-spacing:-0.02em; }
  .cta-h2 em { font-style:normal; color:#FF9B51; }
  .cta-sub { font-size:16px; color:rgba(234,239,239,0.5); line-height:1.7; margin-bottom:36px; }
  .cta-btns { display:flex; gap:14px; justify-content:center; flex-wrap:wrap; }
  .btn-primary { background:#FF9B51; color:#fff; padding:14px 30px; font-size:15px; font-weight:700; border:none; border-radius:100px; cursor:pointer; text-decoration:none; display:inline-flex; align-items:center; gap:8px; box-shadow:0 6px 24px rgba(255,155,81,0.4); transition:transform .2s, box-shadow .2s; }
  .btn-primary:hover { transform:translateY(-2px); box-shadow:0 10px 32px rgba(255,155,81,0.5); }
  .btn-ghost { background:transparent; color:rgba(234,239,239,0.7); padding:14px 28px; font-size:15px; font-weight:600; border:1.5px solid rgba(255,255,255,0.15); border-radius:100px; text-decoration:none; display:inline-flex; align-items:center; gap:8px; transition:border-color .2s, color .2s; }
  .btn-ghost:hover { border-color:rgba(255,155,81,0.5); color:#FF9B51; }

  /* ── FOOTER ── */
  footer { background:#1a252f; padding:48px 28px 32px; }
  .foot-w { max-width:1160px; margin:0 auto; text-align:center; }
  .foot-logo { font-size:22px; font-weight:900; color:#fff; font-family:Georgia,serif; margin-bottom:6px; }
  .foot-logo span { color:#FF9B51; }
  .foot-tag { font-size:13px; color:rgba(255,255,255,.3); margin-bottom:28px; }
  .foot-links { display:flex; justify-content:center; flex-wrap:wrap; gap:4px; margin-bottom:28px; }
  .foot-links a { color:rgba(255,255,255,.35); text-decoration:none; font-size:13px; padding:5px 14px; border-radius:100px; transition:color .2s; }
  .foot-links a:hover { color:#FF9B51; }
  .foot-div { height:1px; background:rgba(255,255,255,.07); margin:0 0 18px; }
  .foot-copy { font-size:12px; color:rgba(255,255,255,.18); }

  /* ── RESPONSIVE ── */
  @media (max-width:1000px) {
    .values-grid, .wwd-grid { grid-template-columns:1fr 1fr; }
  }
  @media (max-width:860px) {
    .ab-header-grid, .story-grid, .coverage-grid { grid-template-columns:1fr; gap:40px; }
    .ab-stats-inner, .ab-stats-inner { grid-template-columns:repeat(2,1fr); }
    .ab-stat:nth-child(2) { border-right:none; }
    .ab-stat:nth-child(1), .ab-stat:nth-child(2) { border-bottom:1px solid rgba(191,201,209,0.35); }
    .ab-header { min-height:auto; }
  }
  @media (max-width:600px) {
    .values-grid, .wwd-grid { grid-template-columns:1fr; }
    .story-img-row { grid-template-columns:1fr; }
    .cta-btns { flex-direction:column; align-items:center; }
    .sec { padding:72px 0; }
  }
  @media (prefers-reduced-motion:reduce) {
    *, *::before, *::after { animation-duration:.01ms!important; transition-duration:.01ms!important; }
    .rv,.rvl,.rvr { opacity:1; transform:none; }
  }
`;

export default function AboutPage() {
  const ref = useReveal();

  return (
    <>
      <style>{CSS}</style>

      {/* ── HEADER ── */}
      <section className="ab-header">
        <div className="ab-blob ab-blob-1" />
        <div className="ab-blob ab-blob-2" />
        <div className="ab-header-grid">
          <div className="rvl" ref={ref(0)}>
            <div className="ab-eyebrow">Est. 2009 · Chiplun, Maharashtra</div>
            <h1 className="ab-h1">
              Chiplun's most<br />trusted <em>gas experts</em>
            </h1>
            <p className="ab-lead">
              Fifteen years of showing up, doing the job right, and never taking shortcuts. From a single burner stove to a full hotel pipeline — we handle it all, with the same care every time.
            </p>
            <div style={{ display:"flex", gap:12, flexWrap:"wrap" }}>
              <Link className="ab-header-cta" href="/contactus">Book a Service →</Link>
              <Link href="/products" style={{ display:"inline-flex", alignItems:"center", gap:8, color:"rgba(234,239,239,0.6)", fontSize:14, fontWeight:600, textDecoration:"none", padding:"14px 0" }}>
                View Products →
              </Link>
            </div>
          </div>
          <div className="ab-header-visual rvr" ref={ref(1)}>
            <div className="ab-vis-main">
              <img className="ab-vis-img" src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80&auto=format&fit=crop" alt="Gas stove cooking" />
            </div>
            <div className="ab-vis-sm">
              <img className="ab-vis-img" src="https://images.unsplash.com/photo-1590794056226-79ef3a8147e1?w=400&q=80&auto=format&fit=crop" alt="Commercial kitchen" />
            </div>
            <div className="ab-vis-sm" style={{ position:"relative" }}>
              <img className="ab-vis-img" src="https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=400&q=80&auto=format&fit=crop" alt="Repair work" />
              <div className="ab-est-badge">Est. 2009 · Chiplun</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <div className="ab-stats">
        <div className="ab-stats-inner">
          {[
            { n:15,  s:"+", l:"Years of Experience"    },
            { n:500, s:"+", l:"Homes Served"           },
            { n:80,  s:"+", l:"Hotels & Restaurants"   },
            { n:100, s:"%", l:"ISI Certified Products" },
          ].map((s,i) => (
            <div className="ab-stat" key={i}>
              <span className="ab-stat-num">
                <AnimatedNumber target={s.n} suffix={s.s} />
              </span>
              <div className="ab-stat-lbl">{s.l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── OUR STORY ── */}
      <section className="sec sec-alt">
        <div className="sec-w">
          <div className="story-grid">
            <div className="rvl" ref={ref(10)}>
              <div className="eyebrow">Our Story</div>
              <h2 className="sec-h2">Started small.<br />Built on trust.</h2>
              <div className="story-body">
                <p>Mauli Enterprises began in 2009 as a small repair and supply operation in Chiplun — one man, a toolkit, and a phone that he always answered. The idea was simple: give people in Chiplun reliable gas solutions without the runaround.</p>
                <p>Word spread fast. What started as a neighbourhood repair service grew into the go-to supplier for gas stoves, geysers and pipeline work across Ratnagiri district. Hotels called. Restaurants called. Housing societies called. Each job done the same way — properly, on time, with no hidden charges.</p>
                <p>Today we're a team serving 500+ homes and 80+ commercial establishments, but the way we work hasn't changed. Same attention to detail, same direct phone number, same promise of showing up when you need us.</p>
              </div>
              <div className="story-pull">
                <div className="story-pull-glow" />
                <div className="story-pull-quote">"We never turned away a call. If someone's gas wasn't working, that was our problem to solve — not theirs to wait for."</div>
                <div className="story-pull-attr">— Founder, Mauli Enterprises · Chiplun</div>
              </div>
            </div>
            <div className="story-img-col rvr" ref={ref(11)}>
              <div className="story-img-main">
                <img className="story-img" src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80&auto=format&fit=crop" alt="Service work" />
              </div>
              <div className="story-img-row">
                <div className="story-img-sm">
                  <img className="story-img" src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=400&q=80&auto=format&fit=crop" alt="Pipeline" />
                </div>
                <div className="story-img-sm">
                  <img className="story-img" src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=400&q=80&auto=format&fit=crop" alt="Geyser" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── OUR VALUES ── */}
      <section className="sec">
        <div className="sec-w">
          <div style={{ textAlign:"center", marginBottom:52 }} className="rv" ref={ref(20)}>
            <div className="eyebrow" style={{ justifyContent:"center" }}>How We Work</div>
            <h2 className="sec-h2" style={{ textAlign:"center" }}>Values we've never compromised on</h2>
            <p className="sec-sub" style={{ margin:"0 auto", textAlign:"center" }}>These aren't mission-statement words. They're how we've stayed in business for 15 years.</p>
          </div>
          <div className="values-grid">
            {VALUES.map((v,i) => (
              <div className="value-card rv" ref={ref(21+i)} key={i} style={{ transitionDelay:`${i*.08}s` }}>
                <span className="value-icon">{v.icon}</span>
                <div className="value-title">{v.title}</div>
                <p className="value-text">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHAT WE DO ── */}
      <section className="sec sec-alt">
        <div className="sec-w">
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-end", flexWrap:"wrap", gap:16, marginBottom:52 }} className="rv" ref={ref(30)}>
            <div>
              <div className="eyebrow">Our Services</div>
              <h2 className="sec-h2">Everything gas.<br />Under one roof.</h2>
              <p className="sec-sub">Supply, installation, repair and maintenance — we do it all so you don't have to call six different people.</p>
            </div>
            <Link href="/products" style={{ display:"inline-flex", alignItems:"center", gap:6, background:"transparent", color:"#25343F", padding:"11px 24px", border:"1.5px solid #BFC9D1", borderRadius:100, fontSize:14, fontWeight:700, textDecoration:"none", flexShrink:0, transition:"border-color .2s, color .2s" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor="#FF9B51"; e.currentTarget.style.color="#FF9B51"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor="#BFC9D1"; e.currentTarget.style.color="#25343F"; }}
            >
              See All Products →
            </Link>
          </div>
          <div className="wwd-grid">
            {WHAT_WE_DO.map((w,i) => (
              <div className="wwd-card rv" ref={ref(31+i)} key={i} style={{ transitionDelay:`${i*.07}s` }}>
                <div className="wwd-img-wrap">
                  <img className="wwd-img" src={w.img} alt={w.title} loading="lazy" />
                  <div className="wwd-num">{w.num}</div>
                </div>
                <div className="wwd-body">
                  <div className="wwd-title">{w.title}</div>
                  <p className="wwd-text">{w.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TIMELINE ── */}
      <section className="sec">
        <div className="sec-w">
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1.2fr", gap:72, alignItems:"start" }}>
            <div className="rvl" ref={ref(40)}>
              <div className="eyebrow">Our Journey</div>
              <h2 className="sec-h2">15 years,<br />one city,<br />one standard.</h2>
              <p style={{ fontSize:16, color:"#8a9aa5", lineHeight:1.75, marginTop:16 }}>
                From a single repair call in 2009 to serving the entire Ratnagiri district — here's how Mauli Enterprises grew.
              </p>
              <div style={{ marginTop:32, background:"#fff", border:"1.5px solid rgba(191,201,209,0.35)", borderRadius:24, padding:"24px 28px" }}>
                <div style={{ fontSize:13, fontWeight:700, color:"#25343F", marginBottom:14 }}>Authorised Dealer For</div>
                <div style={{ display:"flex", flexWrap:"wrap", gap:8 }}>
                  {AREA_BRANDS.map(b => (
                    <span key={b} style={{ fontSize:12, fontWeight:600, color:"#8a9aa5", background:"#EAEFEF", border:"1px solid #BFC9D1", padding:"4px 12px", borderRadius:100 }}>{b}</span>
                  ))}
                </div>
              </div>
            </div>
            <div className="rvr" ref={ref(41)}>
              <div className="timeline">
                {TIMELINE.map((t,i) => (
                  <div className="tl-item rv" ref={ref(42+i)} key={i} style={{ transitionDelay:`${i*.1}s` }}>
                    <div className="tl-dot-wrap">
                      <div className="tl-dot" />
                      <div className="tl-spacer" />
                    </div>
                    <div className="tl-content">
                      <div className="tl-year">{t.year}</div>
                      <div className="tl-title">{t.title}</div>
                      <div className="tl-desc">{t.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── BRANDS ── */}
      <div className="brands-sec">
        <div className="brands-inner rv" ref={ref(50)}>
          <div className="brands-title">Authorised dealer for leading brands</div>
          <div className="brands-row">
            {AREA_BRANDS.map(b => (
              <div className="brand-badge" key={b}>{b}</div>
            ))}
          </div>
        </div>
      </div>

      {/* ── COVERAGE ── */}
      <section className="sec sec-alt">
        <div className="sec-w">
          <div className="coverage-grid">
            <div className="rvl" ref={ref(60)}>
              <div className="eyebrow">Where We Serve</div>
              <h2 className="sec-h2">Serving Chiplun and the Konkan coast</h2>
              <p style={{ fontSize:16, color:"#8a9aa5", lineHeight:1.75 }}>
                Our team covers Chiplun and surrounding areas across Ratnagiri district. For large commercial or pipeline projects, we travel further — just call us.
              </p>
              <div className="coverage-list">
                {[
                  { name:"Chiplun", tag:"HQ" },
                  { name:"Ratnagiri", tag:"Regular" },
                  { name:"Sangameshwar", tag:"Regular" },
                  { name:"Lanja", tag:"Regular" },
                  { name:"Guhagar", tag:"On Request" },
                  { name:"Dapoli", tag:"On Request" },
                ].map((a,i) => (
                  <div className="coverage-item" key={i}>
                    <span className="cov-dot" />
                    <span className="cov-name">{a.name}</span>
                    <span className="cov-tag">{a.tag}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="rvr" ref={ref(61)}>
              <div className="coverage-map">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d30411.38!2d73.5210!3d17.5313!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be80f16a99ed6af%3A0x8b54dfd3d14fd8fd!2sChiplun%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                  width="100%" height="420"
                  style={{ border:0, display:"block" }}
                  allowFullScreen="" loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Service area map"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="cta-sec">
        <div className="cta-blob cta-blob-1" />
        <div className="cta-blob cta-blob-2" />
        <div className="cta-inner rv" ref={ref(70)}>
          <div className="cta-pill">Ready to get started?</div>
          <h2 className="cta-h2">Need gas work done <em>right</em>?</h2>
          <p className="cta-sub">Call us, WhatsApp us, or leave your number and we'll call you back — usually within 2 hours.</p>
          <div className="cta-btns">
            <Link className="btn-primary" href="/contactus">Book a Service →</Link>
            <Link className="btn-ghost" href="/products">View Products</Link>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer>
        <div className="foot-w">
          <div className="foot-logo">Mauli <span>Enterprises</span></div>
          <div className="foot-tag">Gas Stoves · Geysers · Pipelines · Repairs — Chiplun, Maharashtra</div>
          <div className="foot-links">
            {[{l:"Home",href:"/"},{l:"Products",href:"/products"},{l:"About",href:"/aboutus"},{l:"Contact",href:"/contactus"}].map(x => (
              <Link key={x.l} href={x.href}>{x.l}</Link>
            ))}
          </div>
          <div className="foot-div" />
          <div className="foot-copy">© {new Date().getFullYear()} Mauli Enterprises, Chiplun. All rights reserved.</div>
        </div>
      </footer>
    </>
  );
}