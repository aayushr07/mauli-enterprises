"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  /* smooth-scroll only on the homepage */
  const handleAnchor = (e, anchor) => {
    if (isHome) {
      e.preventDefault();
      setMenuOpen(false);
      document.querySelector(anchor)?.scrollIntoView({ behavior: "smooth" });
    } else {
      setMenuOpen(false);
    }
  };

  const NAV_LINKS = [
    { label: "Home",     href: "/",           anchor: "#home"     },
    { label: "Products", href: "/products",   anchor: null        },
    { label: "Services", href: "/#services",  anchor: "#services" },
    { label: "About",    href: "/#about",     anchor: "#about"    },
    { label: "Contact",  href: "/contactus",  anchor: null        },
  ];

  return (
    <>
      <style>{`
        .nav-root {
          position: fixed; top: 0; left: 0; right: 0; z-index: 200;
          transition: background 0.35s ease, backdrop-filter 0.35s ease,
                      border-color 0.35s ease, box-shadow 0.35s ease;
          padding: 0 28px;
        }
          
        .nav-root.scrolled {
          background: rgba(234,239,239,0.94);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-bottom: 1px solid rgba(191,201,209,0.5);
          box-shadow: 0 2px 20px rgba(37,52,63,0.06);
        }
        .nav-inner {
          max-width: 1160px; margin: 0 auto;
          display: flex; align-items: center; justify-content: space-between;
          height: 72px;
        }
        /* Logo */
        .nav-logo {
          display: flex; align-items: center; gap: 10px;
          text-decoration: none; flex-shrink: 0;
        }
        .nav-logo-img {
          width: 38px; height: 38px; object-fit: contain;
          border-radius: 10px;
        }
        .nav-logo-img-fallback {
          width: 38px; height: 38px; background: #FF9B51;
          border-radius: 10px; display: flex; align-items: center;
          justify-content: center; font-size: 20px; flex-shrink: 0;
        }
        .nav-logo-text {
          font-family: 'Georgia', serif; font-weight: 900;
          font-size: 19px; color: #25343F; letter-spacing: -0.01em;
          line-height: 1;
        }
        .nav-logo-text span { color: #FF9B51; }

        /* Desktop links */
        .nav-links {
          display: flex; align-items: center; gap: 2px;
        }
        .nav-link {
          font-size: 14px; font-weight: 600; color: #25343F;
          padding: 8px 17px; border-radius: 100px;
          text-decoration: none; transition: background 0.2s, color 0.2s;
          white-space: nowrap;
        }
        .nav-link:hover {
          background: rgba(37,52,63,0.07); color: #25343F;
        }
        .nav-link.active {
          color: #FF9B51;
        }
        .nav-cta {
          margin-left: 10px;
          background: #FF9B51; color: #fff !important;
          padding: 10px 24px !important;
          border-radius: 100px;
          font-size: 14px; font-weight: 700;
          text-decoration: none; white-space: nowrap;
          box-shadow: 0 4px 18px rgba(255,155,81,0.38);
          transition: transform 0.18s, box-shadow 0.18s !important;
        }
        .nav-cta:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 28px rgba(255,155,81,0.5) !important;
          background: #FF9B51 !important;
        }

        /* Hamburger */
        .nav-ham {
          display: none; background: none; border: none;
          cursor: pointer; padding: 8px; color: #25343F;
          font-size: 24px; line-height: 1;
        }

        /* Mobile drawer */
        .nav-drawer {
          display: none;
          position: fixed; top: 72px; left: 0; right: 0;
          background: rgba(234,239,239,0.98);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(191,201,209,0.4);
          padding: 12px 28px 24px;
          z-index: 199;
          box-shadow: 0 8px 32px rgba(37,52,63,0.1);
        }
        .nav-drawer.open { display: block; }
        .nav-drawer-link {
          display: block; padding: 13px 0;
          font-size: 16px; font-weight: 600; color: #25343F;
          border-bottom: 1px solid rgba(191,201,209,0.3);
          text-decoration: none; transition: color 0.2s;
        }
        .nav-drawer-link:hover { color: #FF9B51; }
        .nav-drawer-link:last-child { border-bottom: none; }
        .nav-drawer-cta {
          display: block; margin-top: 14px;
          background: #FF9B51; color: #fff;
          text-align: center; padding: 13px;
          border-radius: 100px; font-size: 15px; font-weight: 700;
          text-decoration: none;
          box-shadow: 0 4px 16px rgba(255,155,81,0.35);
        }

        @media (max-width: 820px) {
          .nav-links { display: none; }
          .nav-ham { display: block; }
        }
        @media (min-width: 821px) {
          .nav-drawer { display: none !important; }
        }
      `}</style>

      <nav className={`nav-root${scrolled ? " scrolled" : ""}`}>
        <div className="nav-inner">

          {/* Logo */}
          <Link href="/" className="nav-logo">
            <div className="nav-logo-img-fallback">🔥</div>
            <div className="nav-logo-text">
              Mauli <span>Enterprises</span>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="nav-links">
            {NAV_LINKS.map((l) => {
              const isActive = pathname === l.href ||
                (l.href !== "/" && pathname.startsWith(l.href.split("#")[0]) && l.href.split("#")[0] !== "/");
              if (l.label === "Contact") {
                return (
                  <Link key={l.label} href={l.href} className="nav-link nav-cta">
                    Book Service
                  </Link>
                );
              }
              return (
                <Link
                  key={l.label}
                  href={l.href}
                  className={`nav-link${isActive ? " active" : ""}`}
                  onClick={l.anchor ? (e) => handleAnchor(e, l.anchor) : () => setMenuOpen(false)}
                >
                  {l.label}
                </Link>
              );
            })}
          </div>

          {/* Hamburger */}
          <button
            className="nav-ham"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div className={`nav-drawer${menuOpen ? " open" : ""}`}>
        {NAV_LINKS.map((l) => (
          <Link
            key={l.label}
            href={l.href}
            className="nav-drawer-link"
            onClick={l.anchor ? (e) => handleAnchor(e, l.anchor) : () => setMenuOpen(false)}
          >
            {l.label}
          </Link>
        ))}
        <Link href="/contactus" className="nav-drawer-cta" onClick={() => setMenuOpen(false)}>
          Book a Service →
        </Link>
      </div>
    </>
  );
}