"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";

/* ─── REVEAL HOOK ─── */
function useReveal() {
  const refs = useRef([]);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("vis"); io.unobserve(e.target); }
      }),
      { threshold: 0.07 }
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);
  return (i) => (el) => { refs.current[i] = el; };
}

/* ─── CONTACT CHANNELS ─── */
const CHANNELS = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.46 9.06a19.79 19.79 0 01-3.07-8.67A2 2 0 012.37 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.6 9.62a16 16 0 006.29 6.29l.88-.88a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
      </svg>
    ),
    label: "Call Us Directly",
    value: "+91 98XXX XXXXX",
    sub: "Mon – Sat, 9 AM – 7 PM",
    href: "tel:+919800000000",
    cta: "Call Now",
    color: "#FF9B51",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>
      </svg>
    ),
    label: "WhatsApp",
    value: "+91 98XXX XXXXX",
    sub: "Usually replies within 1 hour",
    href: "https://wa.me/919800000000",
    cta: "Chat on WhatsApp",
    color: "#25a244",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
      </svg>
    ),
    label: "Email Us",
    value: "mauli@example.com",
    sub: "We respond within 24 hours",
    href: "mailto:mauli@example.com",
    cta: "Send Email",
    color: "#BFC9D1",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
      </svg>
    ),
    label: "Visit Our Shop",
    value: "Chiplun, Ratnagiri",
    sub: "Maharashtra 415605",
    href: "https://maps.google.com/?q=Chiplun,Maharashtra",
    cta: "Get Directions",
    color: "#FF9B51",
  },
];

const SERVICES = [
  "Gas Stove Repair & Servicing",
  "Geyser Installation & Repair",
  "Gas Pipeline Installation",
  "Annual Maintenance Contract",
  "New Product Purchase",
  "Commercial Kitchen Setup",
  "Emergency Repair",
  "Other / General Enquiry",
];

const CSS = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; }
  body { background: #EAEFEF; color: #25343F; }

  .rv  { opacity: 0; transform: translateY(28px); transition: opacity .65s cubic-bezier(.4,0,.2,1), transform .65s cubic-bezier(.4,0,.2,1); }
  .rvl { opacity: 0; transform: translateX(-36px); transition: opacity .7s ease, transform .7s ease; }
  .rvr { opacity: 0; transform: translateX(36px);  transition: opacity .7s ease, transform .7s ease; }
  .rv.vis, .rvl.vis, .rvr.vis { opacity: 1; transform: none; }

  /* ── PAGE TOP SPACER (for fixed navbar) ── */
  .ct-page-top { padding-top: 88px; }

  /* ── CHANNELS STRIP ── */
  .channels-strip { background: #fff; border-bottom: 1px solid rgba(191,201,209,0.4); margin-top: 40px; }
  .channels-inner { max-width: 1160px; margin: 0 auto; padding: 0 28px; display: grid; grid-template-columns: repeat(4,1fr); }
  .channel-item {
    padding: 28px 24px; border-right: 1px solid rgba(191,201,209,0.35);
    display: flex; flex-direction: column; gap: 10px;
    transition: background 0.25s;
  }
  .channel-item:last-child { border-right: none; }
  .channel-item:hover { background: #EAEFEF; }
  .channel-icon-wrap {
    width: 46px; height: 46px; border-radius: 16px;
    background: rgba(255,155,81,0.1); border: 1.5px solid rgba(255,155,81,0.2);
    display: flex; align-items: center; justify-content: center;
    color: #FF9B51; flex-shrink: 0;
    transition: background 0.2s, transform 0.2s;
  }
  .channel-item:hover .channel-icon-wrap { background: rgba(255,155,81,0.18); transform: scale(1.06); }
  .channel-label { font-size: 10px; font-weight: 800; text-transform: uppercase; letter-spacing: .1em; color: #BFC9D1; }
  .channel-value { font-size: 15px; font-weight: 800; color: #25343F; line-height: 1.2; }
  .channel-sub { font-size: 12px; color: #8a9aa5; }
  .channel-cta {
    display: inline-flex; align-items: center; gap: 5px;
    font-size: 12px; font-weight: 700; color: #FF9B51;
    text-decoration: none; margin-top: 2px;
    transition: gap 0.18s;
  }
  .channel-cta:hover { gap: 8px; }

  /* ── MAIN LAYOUT ── */
  .ct-main { max-width: 1160px; margin: 0 auto; padding: 72px 28px 100px; display: grid; grid-template-columns: 1fr 1.15fr; gap: 48px; align-items: start; }

  /* ── LEFT PANEL ── */
  .ct-left { display: flex; flex-direction: column; gap: 24px; }
  .ct-info-card {
    background: #25343F; border-radius: 28px; padding: 36px 32px; position: relative; overflow: hidden;
    box-shadow: 0 16px 48px rgba(37,52,63,0.2);
  }
  .ct-info-glow {
    position: absolute; width: 240px; height: 240px;
    border-radius: 50%; background: radial-gradient(ellipse, rgba(255,155,81,0.14) 0%, transparent 70%);
    bottom: -60px; right: -60px; pointer-events: none;
  }
  .ct-info-title { font-size: 20px; font-weight: 900; color: #EAEFEF; font-family: Georgia, serif; margin-bottom: 6px; }
  .ct-info-sub { font-size: 13px; color: rgba(234,239,239,0.4); margin-bottom: 28px; line-height: 1.55; }
  .ct-contact-list { display: flex; flex-direction: column; gap: 0; }
  .ct-contact-row {
    display: flex; align-items: center; gap: 16px;
    padding: 14px 0; border-bottom: 1px solid rgba(255,255,255,0.07);
    text-decoration: none;
    transition: background 0.2s; border-radius: 12px;
    margin: 0 -8px; padding: 14px 8px;
  }
  .ct-contact-row:last-child { border-bottom: none; }
  .ct-contact-row:hover { background: rgba(255,255,255,0.04); }
  .cicon {
    width: 40px; height: 40px; border-radius: 12px; flex-shrink: 0;
    background: rgba(255,155,81,0.12); border: 1px solid rgba(255,155,81,0.2);
    display: flex; align-items: center; justify-content: center; color: #FF9B51;
  }
  .ctext { flex: 1; min-width: 0; }
  .ctext-label { font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: .1em; color: rgba(234,239,239,0.35); margin-bottom: 2px; }
  .ctext-val { font-size: 14px; font-weight: 700; color: #EAEFEF; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .ctext-sub { font-size: 11px; color: rgba(234,239,239,0.35); }
  .ct-arrow { color: rgba(255,155,81,0.5); font-size: 16px; transition: color 0.2s, transform 0.2s; }
  .ct-contact-row:hover .ct-arrow { color: #FF9B51; transform: translateX(3px); }

  /* Hours card */
  .ct-hours-card {
    background: #fff; border: 1.5px solid rgba(191,201,209,0.35);
    border-radius: 24px; padding: 28px 28px; overflow: hidden; position: relative;
  }
  .ct-hours-title { font-size: 15px; font-weight: 800; color: #25343F; margin-bottom: 18px; display: flex; align-items: center; gap: 8px; }
  .ct-hours-dot { width: 8px; height: 8px; background: #4ade80; border-radius: 50%; animation: pulse-dot 2s ease-in-out infinite; }
  @keyframes pulse-dot {
    0%,100% { box-shadow: 0 0 0 0 rgba(74,222,128,0.4); }
    50% { box-shadow: 0 0 0 6px rgba(74,222,128,0); }
  }
  .ct-hours-list { display: flex; flex-direction: column; gap: 8px; }
  .ct-hour-row { display: flex; justify-content: space-between; align-items: center; font-size: 13px; padding: 8px 0; border-bottom: 1px solid rgba(191,201,209,0.25); }
  .ct-hour-row:last-child { border-bottom: none; }
  .ct-hour-day { color: #8a9aa5; font-weight: 500; }
  .ct-hour-time { color: #25343F; font-weight: 700; }
  .ct-hour-closed { color: #BFC9D1; font-weight: 600; }
  .ct-open-badge { display: inline-flex; align-items: center; gap: 5px; background: rgba(74,222,128,0.1); border: 1px solid rgba(74,222,128,0.25); color: #16a34a; font-size: 11px; font-weight: 700; padding: 3px 10px; border-radius: 100px; margin-left: 8px; }

  /* Emergency card */
  .ct-emergency {
    background: linear-gradient(135deg, #FF9B51 0%, #e8833a 100%);
    border-radius: 24px; padding: 26px 28px;
    display: flex; align-items: center; gap: 18px;
    box-shadow: 0 8px 32px rgba(255,155,81,0.35);
    text-decoration: none;
    transition: transform 0.2s, box-shadow 0.2s;
  }
  .ct-emergency:hover { transform: translateY(-3px); box-shadow: 0 14px 40px rgba(255,155,81,0.45); }
  .ct-emergency-icon { font-size: 36px; flex-shrink: 0; }
  .ct-emergency-title { font-size: 16px; font-weight: 800; color: #fff; margin-bottom: 3px; }
  .ct-emergency-sub { font-size: 12px; color: rgba(255,255,255,0.7); }
  .ct-emergency-num { font-size: 20px; font-weight: 900; color: #fff; margin-top: 4px; }

  /* ── RIGHT: FORM ── */
  .ct-form-card {
    background: #fff; border: 1.5px solid rgba(191,201,209,0.3);
    border-radius: 32px; padding: 44px 40px;
    box-shadow: 0 12px 56px rgba(37,52,63,0.07);
    position: sticky; top: 100px;
  }
  .ct-form-top { margin-bottom: 32px; }
  .ct-form-eyebrow { font-size: 10px; font-weight: 800; text-transform: uppercase; letter-spacing: .18em; color: #FF9B51; margin-bottom: 10px; }
  .ct-form-title { font-size: 26px; font-weight: 900; color: #25343F; font-family: Georgia, serif; line-height: 1.2; margin-bottom: 8px; }
  .ct-form-sub { font-size: 14px; color: #8a9aa5; line-height: 1.6; }
  .ct-form-promise {
    display: flex; align-items: center; gap: 10px; margin-top: 14px;
    background: rgba(255,155,81,0.06); border: 1px solid rgba(255,155,81,0.15);
    border-radius: 14px; padding: 10px 14px;
  }
  .ct-form-promise-icon { font-size: 18px; flex-shrink: 0; }
  .ct-form-promise-text { font-size: 12px; color: #8a9aa5; line-height: 1.4; }
  .ct-form-promise-text strong { color: #FF9B51; }

  /* Form fields */
  .frow { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-bottom: 14px; }
  .frow-full { margin-bottom: 14px; }
  .flabel { display: block; font-size: 10px; font-weight: 800; color: #BFC9D1; text-transform: uppercase; letter-spacing: .1em; margin-bottom: 7px; }
  .finput {
    width: 100%; background: #EAEFEF; border: 1.5px solid rgba(191,201,209,0.5);
    border-radius: 16px; padding: 13px 16px; font-size: 14px; color: #25343F;
    outline: none; transition: border-color .2s, box-shadow .2s, background .2s;
    font-family: inherit; appearance: none;
  }
  .finput:focus { border-color: #FF9B51; box-shadow: 0 0 0 4px rgba(255,155,81,0.1); background: #fff; }
  .finput::placeholder { color: #BFC9D1; }
  textarea.finput { resize: none; min-height: 100px; }
  select.finput { cursor: pointer; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%23BFC9D1' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E"); background-repeat: no-repeat; background-position: right 16px center; padding-right: 40px; }

  /* Service chips */
  .service-chips { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 4px; }
  .s-chip {
    padding: 7px 14px; border-radius: 100px; border: 1.5px solid rgba(191,201,209,0.5);
    background: #EAEFEF; font-size: 12px; font-weight: 600; color: #8a9aa5;
    cursor: pointer; transition: all 0.18s; white-space: nowrap;
  }
  .s-chip.active { background: #FF9B51; border-color: #FF9B51; color: #fff; }
  .s-chip:hover:not(.active) { border-color: #FF9B51; color: #FF9B51; }

  /* Submit */
  .fsub-wrap { margin-top: 24px; }
  .fsub {
    width: 100%; background: #25343F; color: #fff; border: none;
    border-radius: 18px; padding: 17px; font-size: 15px; font-weight: 700;
    cursor: pointer; font-family: inherit;
    display: flex; align-items: center; justify-content: center; gap: 10px;
    box-shadow: 0 8px 28px rgba(37,52,63,0.25);
    transition: transform .18s, box-shadow .18s, background .18s;
    position: relative; overflow: hidden;
  }
  .fsub:hover { transform: translateY(-2px); box-shadow: 0 14px 36px rgba(37,52,63,0.3); background: #1a252f; }
  .fsub-accent {
    position: absolute; right: 20px; top: 50%; transform: translateY(-50%);
    width: 36px; height: 36px; background: rgba(255,155,81,0.2); border-radius: 10px;
    display: flex; align-items: center; justify-content: center; font-size: 18px;
  }
  .fdisclaim { text-align: center; font-size: 11px; color: #BFC9D1; margin-top: 14px; line-height: 1.6; }

  /* Success state */
  .fsuccess {
    text-align: center; padding: 48px 20px;
    animation: fadeUp .5s ease;
  }
  @keyframes fadeUp { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:none; } }
  .fsuccess-ring {
    width: 80px; height: 80px; background: rgba(255,155,81,0.1);
    border: 2px solid rgba(255,155,81,0.3); border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 36px; margin: 0 auto 20px;
    animation: scaleIn .4s cubic-bezier(.34,1.56,.64,1);
  }
  @keyframes scaleIn { from { transform:scale(0); } to { transform:scale(1); } }
  .fsuccess h3 { font-size: 24px; font-weight: 900; color: #25343F; margin-bottom: 8px; font-family: Georgia, serif; }
  .fsuccess p { font-size: 14px; color: #8a9aa5; line-height: 1.65; }
  .fsuccess-info { margin-top: 24px; background: #EAEFEF; border-radius: 18px; padding: 18px 20px; text-align: left; }
  .fsuccess-info-row { display: flex; align-items: center; gap: 10px; font-size: 13px; color: #25343F; padding: 6px 0; }
  .fsuccess-info-dot { width: 6px; height: 6px; background: #FF9B51; border-radius: 50%; flex-shrink: 0; }

  /* ── MAP ── */
  .ct-map-sec { background: #fff; padding: 72px 0 0; border-top: 1px solid rgba(191,201,209,0.3); }
  .ct-map-inner { max-width: 1160px; margin: 0 auto; padding: 0 28px; }
  .ct-map-head { display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 32px; flex-wrap: wrap; gap: 16px; }
  .ct-map-title { font-size: clamp(24px,3vw,36px); font-weight: 900; color: #25343F; font-family: Georgia, serif; }
  .ct-map-sub { font-size: 14px; color: #8a9aa5; margin-top: 6px; }
  .map-frame { border-radius: 28px; overflow: hidden; border: 1.5px solid rgba(191,201,209,0.35); box-shadow: 0 8px 40px rgba(37,52,63,0.08); position: relative; }
  .map-overlay-badge {
    position: absolute; top: 18px; left: 18px; z-index: 10;
    background: rgba(234,239,239,0.97); backdrop-filter: blur(10px);
    border: 1px solid rgba(191,201,209,0.5); border-radius: 18px;
    padding: 14px 18px; box-shadow: 0 4px 20px rgba(37,52,63,0.12);
  }
  .mob-name { font-size: 14px; font-weight: 800; color: #25343F; }
  .mob-addr { font-size: 12px; color: #8a9aa5; margin-top: 3px; }
  .mob-cta { display: inline-flex; align-items: center; gap: 5px; font-size: 12px; font-weight: 700; color: #FF9B51; text-decoration: none; margin-top: 6px; }

  /* ── FOOTER ── */
  footer { background: #25343F; padding: 48px 28px 32px; margin-top: 0; }
  .foot-w { max-width: 1160px; margin: 0 auto; text-align: center; }
  .foot-logo { font-size: 22px; font-weight: 900; color: #fff; font-family: Georgia, serif; margin-bottom: 6px; }
  .foot-logo span { color: #FF9B51; }
  .foot-tag { font-size: 13px; color: rgba(255,255,255,.3); margin-bottom: 28px; }
  .foot-links { display: flex; justify-content: center; flex-wrap: wrap; gap: 4px; margin-bottom: 28px; }
  .foot-links a { color: rgba(255,255,255,.35); text-decoration: none; font-size: 13px; padding: 5px 14px; border-radius: 100px; transition: color .2s; }
  .foot-links a:hover { color: #FF9B51; }
  .foot-div { height: 1px; background: rgba(255,255,255,.07); margin: 0 0 18px; }
  .foot-copy { font-size: 12px; color: rgba(255,255,255,.18); }

  /* ── RESPONSIVE ── */
  @media (max-width: 960px) {
    .ct-main { grid-template-columns: 1fr; gap: 40px; }
    .ct-form-card { position: static; padding: 32px 28px; }
    .channels-inner { grid-template-columns: 1fr 1fr; }
    .channel-item:nth-child(2) { border-right: none; }
    .channel-item:nth-child(1), .channel-item:nth-child(2) { border-bottom: 1px solid rgba(191,201,209,0.35); }

  }
  @media (max-width: 600px) {

    .channels-inner { grid-template-columns: 1fr; }
    .channel-item { border-right: none; border-bottom: 1px solid rgba(191,201,209,0.3); }
    .frow { grid-template-columns: 1fr; }
    .ct-form-card { padding: 24px 20px; }
    .ct-info-card { padding: 28px 22px; }
  }
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { animation-duration:.01ms!important; transition-duration:.01ms!important; }
    .rv,.rvl,.rvr { opacity:1; transform:none; }
  }
`;

export default function ContactPage() {
  const ref = useReveal();
  const [activeService, setActiveService] = useState("");
  const [form, setForm] = useState({ name:"", phone:"", email:"", time:"", msg:"", sent:false, loading:false });

  const set = (k, v) => setForm(s => ({ ...s, [k]: v }));

  const handleSubmit = () => {
    if (!form.name || !form.phone) return;
    set("loading", true);
    setTimeout(() => set("sent", true), 1200);
  };

  return (
    <>
      <style>{CSS}</style>

      <div className="ct-page-top">

        {/* ── CHANNELS ── */}
        <div className="channels-strip">
          <div className="channels-inner">
            {CHANNELS.map((c, i) => (
              <div className="channel-item rv" ref={ref(i + 2)} key={i} style={{ transitionDelay: `${i * .07}s` }}>
                <div className="channel-icon-wrap" style={{ borderColor:`${c.color}33`, background:`${c.color}15`, color:c.color }}>
                  {c.icon}
                </div>
                <div className="channel-label">{c.label}</div>
                <div className="channel-value">{c.value}</div>
                <div className="channel-sub">{c.sub}</div>
                <a className="channel-cta" href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
                  {c.cta} →
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* ── MAIN ── */}
        <div className="ct-main">

          {/* LEFT */}
          <div className="ct-left">

            {/* Dark info card */}
            <div className="ct-info-card rvl" ref={ref(10)}>
              <div className="ct-info-glow" />
              <div className="ct-info-title">Reach Us Directly</div>
              <div className="ct-info-sub">All channels are monitored during business hours. For emergencies, call us any time.</div>
              <div className="ct-contact-list">
                {[
                  { icon:"📞", label:"Primary Number",   val:"+91 98XXX XXXXX", sub:"Call or WhatsApp",  href:"tel:+919800000000" },
                  { icon:"📞", label:"Secondary Number", val:"+91 97XXX XXXXX", sub:"Alternative line",  href:"tel:+919700000000" },
                  { icon:"💬", label:"WhatsApp Only",    val:"+91 98XXX XXXXX", sub:"Message anytime",   href:"https://wa.me/919800000000" },
                  { icon:"✉️", label:"Email",            val:"mauli@example.com", sub:"24h response",    href:"mailto:mauli@example.com" },
                  { icon:"📍", label:"Shop Address",     val:"Chiplun, Ratnagiri", sub:"Maharashtra 415605", href:"https://maps.google.com/?q=Chiplun" },
                ].map((c, i) => (
                  <a className="ct-contact-row" href={c.href} key={i} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
                    <div className="cicon"><span style={{ fontSize:18 }}>{c.icon}</span></div>
                    <div className="ctext">
                      <div className="ctext-label">{c.label}</div>
                      <div className="ctext-val">{c.val}</div>
                      <div className="ctext-sub">{c.sub}</div>
                    </div>
                    <span className="ct-arrow">›</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Hours */}
            <div className="ct-hours-card rv" ref={ref(11)}>
              <div className="ct-hours-title">
                <span className="ct-hours-dot" />
                Business Hours
                <span className="ct-open-badge">● Open Now</span>
              </div>
              <div className="ct-hours-list">
                {[
                  { day:"Monday – Friday", time:"9:00 AM – 7:00 PM" },
                  { day:"Saturday",        time:"9:00 AM – 6:00 PM" },
                  { day:"Sunday",          time: null },
                ].map((h, i) => (
                  <div className="ct-hour-row" key={i}>
                    <span className="ct-hour-day">{h.day}</span>
                    {h.time
                      ? <span className="ct-hour-time">{h.time}</span>
                      : <span className="ct-hour-closed">Closed</span>
                    }
                  </div>
                ))}
              </div>
            </div>

            {/* Emergency CTA */}
            <a className="ct-emergency rv" ref={ref(12)} href="tel:+919800000000">
              <span className="ct-emergency-icon">🚨</span>
              <div>
                <div className="ct-emergency-title">Gas Emergency?</div>
                <div className="ct-emergency-sub">Smell gas or urgent repair? Call us immediately.</div>
                <div className="ct-emergency-num">+91 98XXX XXXXX</div>
              </div>
            </a>
          </div>

          {/* RIGHT: FORM */}
          <div className="ct-form-card rvr" ref={ref(20)}>
            {form.sent ? (
              <div className="fsuccess">
                <div className="fsuccess-ring">✓</div>
                <h3>We've Got Your Request!</h3>
                <p>Our team will call you back within 2 hours during business hours. You'll receive a WhatsApp confirmation shortly.</p>
                <div className="fsuccess-info">
                  {[
                    "Our technician will call you back",
                    "We'll confirm your service appointment",
                    "Same-day service available in most cases",
                  ].map((t, i) => (
                    <div className="fsuccess-info-row" key={i}>
                      <span className="fsuccess-info-dot" />
                      <span style={{ fontSize:13, color:"#25343F" }}>{t}</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <>
                <div className="ct-form-top">
                  <div className="ct-form-eyebrow">Request a Callback</div>
                  <div className="ct-form-title">Tell us what you need — we'll come to you</div>
                  <div className="ct-form-sub">Fill in your details and we'll call you back within 2 hours.</div>
                  <div className="ct-form-promise">
                    <span className="ct-form-promise-icon">⚡</span>
                    <span className="ct-form-promise-text">
                      <strong>We call back within 2 hours.</strong> No waiting, no follow-ups needed.
                    </span>
                  </div>
                </div>

                <div className="frow">
                  <div>
                    <label className="flabel">Your Name *</label>
                    <input className="finput" type="text" placeholder="Ramesh Patil" value={form.name} onChange={e => set("name", e.target.value)} />
                  </div>
                  <div>
                    <label className="flabel">Phone Number *</label>
                    <input className="finput" type="tel" placeholder="+91 98765 43210" value={form.phone} onChange={e => set("phone", e.target.value)} />
                  </div>
                </div>

                <div className="frow">
                  <div>
                    <label className="flabel">Email (optional)</label>
                    <input className="finput" type="email" placeholder="your@email.com" value={form.email} onChange={e => set("email", e.target.value)} />
                  </div>
                  <div>
                    <label className="flabel">Best Time to Call</label>
                    <select className="finput" value={form.time} onChange={e => set("time", e.target.value)}>
                      <option value="">Any time</option>
                      <option>9 AM – 11 AM</option>
                      <option>11 AM – 1 PM</option>
                      <option>1 PM – 3 PM</option>
                      <option>3 PM – 5 PM</option>
                      <option>5 PM – 7 PM</option>
                    </select>
                  </div>
                </div>

                <div className="frow-full">
                  <label className="flabel">What do you need? (select one)</label>
                  <div className="service-chips">
                    {SERVICES.map(s => (
                      <button
                        key={s}
                        className={`s-chip${activeService === s ? " active" : ""}`}
                        onClick={() => setActiveService(activeService === s ? "" : s)}
                        type="button"
                      >{s}</button>
                    ))}
                  </div>
                </div>

                <div className="frow-full">
                  <label className="flabel">Additional Details</label>
                  <textarea className="finput" placeholder="Describe your issue or requirement — model, location, or anything else that helps…" value={form.msg} onChange={e => set("msg", e.target.value)} />
                </div>

                <div className="fsub-wrap">
                  <button className="fsub" onClick={handleSubmit} disabled={form.loading}>
                    {form.loading ? "Sending your request…" : "Request a Callback"}
                    {!form.loading && <span className="fsub-accent">📞</span>}
                  </button>
                </div>
                <div className="fdisclaim">
                  By submitting, you agree to be contacted by our team. We never share your details with third parties.
                </div>
              </>
            )}
          </div>
        </div>

        {/* ── MAP ── */}
        <div className="ct-map-sec">
          <div className="ct-map-inner">
            <div className="ct-map-head rv" ref={ref(30)}>
              <div>
                <div className="ct-map-title">Find Our Shop</div>
                <div className="ct-map-sub">Walk in for product demos, purchases, or to speak with our team directly.</div>
              </div>
              <a
                href="https://maps.google.com/?q=Chiplun,Maharashtra"
                target="_blank" rel="noopener noreferrer"
                style={{ display:"inline-flex", alignItems:"center", gap:6, background:"#FF9B51", color:"#fff", padding:"10px 22px", borderRadius:100, fontSize:13, fontWeight:700, textDecoration:"none", flexShrink:0, boxShadow:"0 4px 16px rgba(255,155,81,0.35)" }}
              >
                Open in Maps →
              </a>
            </div>
            <div className="map-frame rv" ref={ref(31)}>
              <div className="map-overlay-badge">
                <div className="mob-name">🔥 Mauli Enterprises</div>
                <div className="mob-addr">Chiplun, Ratnagiri, MH 415605</div>
                <a className="mob-cta" href="https://maps.google.com/?q=Chiplun,Maharashtra" target="_blank" rel="noopener noreferrer">
                  Get Directions →
                </a>
              </div>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d30411.38!2d73.5210!3d17.5313!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be80f16a99ed6af%3A0x8b54dfd3d14fd8fd!2sChiplun%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%" height="420"
                style={{ border:0, display:"block" }}
                allowFullScreen="" loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Mauli Enterprises location"
              />
            </div>
          </div>
        </div>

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

      </div>
    </>
  );
}