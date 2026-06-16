"use client";
import { useState, useMemo } from "react";

const products = [
  // Single Burner
  {
    id: 1, name: "Solo Flame", brand: "Sunflame", category: "Single Burner",
    type: "Domestic", price: 1299, rating: 4.3, reviews: 128,
    color: "#FF9B51", badge: "Compact",
    specs: { ignition: "Manual", material: "Toughened Glass", warranty: "1 Year", BTU: "1800 BTU", dimensions: "26×26 cm" },
    desc: "Ideal for small kitchens and bachelors. Lightweight, easy to clean toughened glass top.",
    tags: ["Portable", "Easy Clean"],
  },
  {
    id: 2, name: "QuickHeat 1B", brand: "Prestige", category: "Single Burner",
    type: "Domestic", price: 1599, rating: 4.5, reviews: 210,
    color: "#BFC9D1", badge: "Best Value",
    specs: { ignition: "Auto", material: "SS Body", warranty: "2 Years", BTU: "2000 BTU", dimensions: "27×27 cm" },
    desc: "Auto ignition single burner with stainless steel body. Perfect for everyday use.",
    tags: ["Auto Ignition", "Rust-Free"],
  },
  {
    id: 3, name: "Slim Spark", brand: "Butterfly", category: "Single Burner",
    type: "Domestic", price: 1099, rating: 4.1, reviews: 87,
    color: "#EAEFEF", badge: "Budget Pick",
    specs: { ignition: "Manual", material: "Mild Steel", warranty: "1 Year", BTU: "1600 BTU", dimensions: "25×25 cm" },
    desc: "No-fuss single burner for quick boiling and heating tasks.",
    tags: ["Lightweight", "Affordable"],
  },
  // Double Burner
  {
    id: 4, name: "DuoFlame Pro", brand: "Sunflame", category: "Double Burner",
    type: "Domestic", price: 2799, rating: 4.6, reviews: 342,
    color: "#FF9B51", badge: "Top Seller",
    specs: { ignition: "Auto", material: "Toughened Glass", warranty: "2 Years", BTU: "3600 BTU", dimensions: "72×38 cm" },
    desc: "India's favourite double burner. Spill-proof design with heavy brass burners.",
    tags: ["Spill-Proof", "Brass Burner"],
  },
  {
    id: 5, name: "Twin Turbo", brand: "Prestige", category: "Double Burner",
    type: "Domestic", price: 3199, rating: 4.7, reviews: 518,
    color: "#25343F", badge: "Premium",
    specs: { ignition: "Auto", material: "SS + Glass", warranty: "3 Years", BTU: "4000 BTU", dimensions: "74×40 cm" },
    desc: "Premium 2-burner with high flame and low flame burner combo for versatile cooking.",
    tags: ["High Flame", "Versatile"],
  },
  {
    id: 6, name: "ClassicDuo", brand: "Butterfly", category: "Double Burner",
    type: "Domestic", price: 2199, rating: 4.2, reviews: 195,
    color: "#BFC9D1", badge: "Family Pick",
    specs: { ignition: "Manual", material: "Toughened Glass", warranty: "2 Years", BTU: "3200 BTU", dimensions: "70×37 cm" },
    desc: "Trusted double burner with elegant black glass and silver finish.",
    tags: ["Classic Design"],
  },
  {
    id: 7, name: "Steel Duo", brand: "Glen", category: "Double Burner",
    type: "Domestic", price: 3599, rating: 4.5, reviews: 221,
    color: "#FF9B51", badge: "Durable",
    specs: { ignition: "Auto", material: "Full SS", warranty: "3 Years", BTU: "3800 BTU", dimensions: "73×39 cm" },
    desc: "All-stainless body for longevity. Ideal for heavy daily cooking.",
    tags: ["All-Steel", "Long Life"],
  },
  // Triple Burner
  {
    id: 8, name: "TriBlaze", brand: "Prestige", category: "Triple Burner",
    type: "Domestic", price: 4599, rating: 4.8, reviews: 276,
    color: "#FF9B51", badge: "Most Loved",
    specs: { ignition: "Auto", material: "Toughened Glass", warranty: "2 Years", BTU: "6000 BTU", dimensions: "82×42 cm" },
    desc: "Triple the convenience. One large + one medium + one small burner for complete kitchen control.",
    tags: ["3 Burners", "Auto Ignition"],
  },
  {
    id: 9, name: "TrioChef", brand: "Sunflame", category: "Triple Burner",
    type: "Domestic", price: 5199, rating: 4.7, reviews: 188,
    color: "#25343F", badge: "Chef's Choice",
    specs: { ignition: "Auto", material: "SS + Glass", warranty: "3 Years", BTU: "6500 BTU", dimensions: "84×43 cm" },
    desc: "Designed for home chefs who multitask. Tri-ring power burner included.",
    tags: ["Power Burner", "Multitask"],
  },
  {
    id: 10, name: "TurboTrio", brand: "Glen", category: "Triple Burner",
    type: "Domestic", price: 4999, rating: 4.6, reviews: 143,
    color: "#BFC9D1", badge: "Heavy Duty",
    specs: { ignition: "Auto", material: "Full SS", warranty: "3 Years", BTU: "7000 BTU", dimensions: "85×44 cm" },
    desc: "Robust triple burner with heavy cast iron pan supports. Built for Indian cooking.",
    tags: ["Cast Iron", "Robust"],
  },
  // Four Burner
  {
    id: 11, name: "QuadMaster", brand: "Prestige", category: "Four Burner",
    type: "Domestic", price: 7499, rating: 4.9, reviews: 312,
    color: "#FF9B51", badge: "Flagship",
    specs: { ignition: "Auto", material: "Toughened Glass", warranty: "3 Years", BTU: "9000 BTU", dimensions: "95×52 cm" },
    desc: "The ultimate home cooking station. Four burners of varying sizes for any pot or pan.",
    tags: ["4 Burners", "Ultimate"],
  },
  {
    id: 12, name: "Grand Flame 4B", brand: "Sunflame", category: "Four Burner",
    type: "Domestic", price: 8299, rating: 4.8, reviews: 198,
    color: "#25343F", badge: "Premium 4B",
    specs: { ignition: "Auto", material: "SS + Glass", warranty: "4 Years", BTU: "10000 BTU", dimensions: "97×53 cm" },
    desc: "Wide platform, auto ignition for all 4 burners. The pro's choice at home.",
    tags: ["Wide Platform", "Auto×4"],
  },
  {
    id: 13, name: "Steel Giant 4", brand: "Glen", category: "Four Burner",
    type: "Domestic", price: 9199, rating: 4.7, reviews: 167,
    color: "#BFC9D1", badge: "Steel Beast",
    specs: { ignition: "Auto", material: "Full SS", warranty: "4 Years", BTU: "11000 BTU", dimensions: "99×54 cm" },
    desc: "Full SS quad burner with European-style pan supports. Premium finish.",
    tags: ["European Style", "Full SS"],
  },
  // Commercial
  {
    id: 14, name: "HotelPro 2B", brand: "Esquire", category: "Commercial",
    type: "Commercial", price: 14999, rating: 4.7, reviews: 88,
    color: "#FF9B51", badge: "Hotel Grade",
    specs: { ignition: "Manual", material: "Heavy SS", warranty: "1 Year (Commercial)", BTU: "25000 BTU", dimensions: "60×60 cm" },
    desc: "Built for continuous hotel kitchen operations. Robust frame, removable grates.",
    tags: ["Hotel Grade", "Heavy Duty"],
  },
  {
    id: 15, name: "RestoPower 4B", brand: "Esquire", category: "Commercial",
    type: "Commercial", price: 24999, rating: 4.8, reviews: 54,
    color: "#25343F", badge: "Restaurant Pro",
    specs: { ignition: "Pilot", material: "Heavy SS", warranty: "1 Year (Commercial)", BTU: "60000 BTU", dimensions: "90×60 cm" },
    desc: "4-burner commercial giant for restaurant kitchens. High-pressure burners with pilot ignition.",
    tags: ["High Pressure", "Restaurant"],
  },
  {
    id: 16, name: "IndustrialRange 6B", brand: "Fuego", category: "Commercial",
    type: "Commercial", price: 42999, rating: 4.9, reviews: 31,
    color: "#BFC9D1", badge: "Industrial",
    specs: { ignition: "Pilot", material: "Cast Iron + SS", warranty: "2 Years (Commercial)", BTU: "120000 BTU", dimensions: "180×65 cm" },
    desc: "6-burner industrial range for large-scale catering. Cast iron body, massive output.",
    tags: ["6 Burners", "Catering"],
  },
  {
    id: 17, name: "CafeBlaze 2B", brand: "Fuego", category: "Commercial",
    type: "Commercial", price: 18999, rating: 4.6, reviews: 62,
    color: "#FF9B51", badge: "Cafe Fit",
    specs: { ignition: "Manual", material: "SS 304", warranty: "1 Year (Commercial)", BTU: "30000 BTU", dimensions: "60×60 cm" },
    desc: "Perfect for cafes and small eateries. Compact frame, easy to clean.",
    tags: ["Compact", "SS 304"],
  },
  // Gas Geysers
  {
    id: 18, name: "AquaHeat 6L", brand: "Bajaj", category: "Gas Geyser",
    type: "Geyser", price: 4999, rating: 4.4, reviews: 234,
    color: "#BFC9D1", badge: "Quick Heat",
    specs: { capacity: "6 Litres", ignition: "Manual", warranty: "2 Years", flowRate: "6 L/min", finish: "White" },
    desc: "Compact 6L instant gas geyser for small bathrooms. Low gas consumption.",
    tags: ["Instant Hot", "Low Gas"],
  },
  {
    id: 19, name: "HotStream 10L", brand: "Racold", category: "Gas Geyser",
    type: "Geyser", price: 6799, rating: 4.6, reviews: 312,
    color: "#FF9B51", badge: "Popular",
    specs: { capacity: "10 Litres", ignition: "Auto", warranty: "3 Years", flowRate: "10 L/min", finish: "White/Silver" },
    desc: "10L auto ignition gas geyser. Suitable for family bathrooms with high demand.",
    tags: ["High Flow", "Family"],
  },
  {
    id: 20, name: "FlameShower 6L", brand: "Jaquar", category: "Gas Geyser",
    type: "Geyser", price: 7499, rating: 4.7, reviews: 189,
    color: "#25343F", badge: "Premium Geyser",
    specs: { capacity: "6 Litres", ignition: "Auto", warranty: "3 Years", flowRate: "7 L/min", finish: "Graphite" },
    desc: "Premium look with graphite finish. Auto ignition, safety valve included.",
    tags: ["Safety Valve", "Auto Ignition"],
  },
  {
    id: 21, name: "ThermoJet 12L", brand: "Racold", category: "Gas Geyser",
    type: "Geyser", price: 8999, rating: 4.8, reviews: 145,
    color: "#FF9B51", badge: "High Capacity",
    specs: { capacity: "12 Litres", ignition: "Auto", warranty: "3 Years", flowRate: "12 L/min", finish: "White" },
    desc: "High capacity 12L for large families or two simultaneous uses.",
    tags: ["12 Litre", "Large Family"],
  },
  {
    id: 22, name: "EcoHeat 6L", brand: "Bajaj", category: "Gas Geyser",
    type: "Geyser", price: 4499, rating: 4.3, reviews: 278,
    color: "#BFC9D1", badge: "Eco Choice",
    specs: { capacity: "6 Litres", ignition: "Manual", warranty: "2 Years", flowRate: "6 L/min", finish: "White" },
    desc: "Energy-efficient geyser. Designed to minimise gas usage without compromising output.",
    tags: ["Eco", "Efficient"],
  },
];

const categories = ["All", "Single Burner", "Double Burner", "Triple Burner", "Four Burner", "Commercial", "Gas Geyser"];
const brands = ["All Brands", ...Array.from(new Set(products.map(p => p.brand)))];
const types = ["All Types", "Domestic", "Commercial", "Geyser"];

// Simple SVG flame icon for domestic, gear for commercial, droplet for geyser
const CategoryIcon = ({ type, size = 20 }) => {
  if (type === "Geyser") return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M12 2C12 2 6 9 6 14a6 6 0 0012 0C18 9 12 2 12 2z" fill="#BFC9D1" stroke="#25343F" strokeWidth="1.5"/>
      <path d="M12 10c0 0-3 3.5-3 6a3 3 0 006 0c0-2.5-3-6-3-6z" fill="#FF9B51"/>
    </svg>
  );
  if (type === "Commercial") return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <rect x="3" y="6" width="18" height="12" rx="2" fill="#BFC9D1" stroke="#25343F" strokeWidth="1.5"/>
      <circle cx="8" cy="12" r="2.5" fill="#FF9B51"/>
      <circle cx="16" cy="12" r="2.5" fill="#FF9B51"/>
    </svg>
  );
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <rect x="2" y="8" width="20" height="10" rx="2" fill="#BFC9D1" stroke="#25343F" strokeWidth="1.5"/>
      <ellipse cx="9" cy="8" rx="3" ry="1.5" fill="#FF9B51"/>
      <ellipse cx="15" cy="8" rx="3" ry="1.5" fill="#FF9B51"/>
    </svg>
  );
};

const StarRating = ({ rating }) => {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  return (
    <span style={{ display: "inline-flex", gap: 1, alignItems: "center" }}>
      {[...Array(5)].map((_, i) => (
        <svg key={i} width="10" height="10" viewBox="0 0 24 24" fill={i < full ? "#FF9B51" : (i === full && half ? "url(#half)" : "#BFC9D1")}>
          <defs>
            <linearGradient id="half">
              <stop offset="50%" stopColor="#FF9B51"/>
              <stop offset="50%" stopColor="#BFC9D1"/>
            </linearGradient>
          </defs>
          <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
        </svg>
      ))}
    </span>
  );
};

export default function ProductsPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeBrand, setActiveBrand] = useState("All Brands");
  const [activeType, setActiveType] = useState("All Types");
  const [expandedId, setExpandedId] = useState(null);
  const [sort, setSort] = useState("popular");

  const filtered = useMemo(() => {
    let list = products;
    if (activeCategory !== "All") list = list.filter(p => p.category === activeCategory);
    if (activeBrand !== "All Brands") list = list.filter(p => p.brand === activeBrand);
    if (activeType !== "All Types") list = list.filter(p => p.type === activeType);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tags.some(t => t.toLowerCase().includes(q))
      );
    }
    if (sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "rating") list = [...list].sort((a, b) => b.rating - a.rating);
    if (sort === "popular") list = [...list].sort((a, b) => b.reviews - a.reviews);
    return list;
  }, [search, activeCategory, activeBrand, activeType, sort]);

  return (
    <div style={styles.root}>
      {/* Header */}
      <header style={styles.header}>
        <div style={styles.headerInner}>
          <div>
            <div style={styles.headerEyebrow}></div>
            <h1 style={styles.headerTitle}>Our Products</h1>
            <p style={styles.headerSub}>Gas Stoves · Commercial Ranges · Gas Geysers</p>
          </div>
          <div style={styles.headerStats}>
            {[["22+", "Products"], ["6", "Brands"], ["3", "Categories"]].map(([n, l]) => (
              <div key={l} style={styles.stat}>
                <span style={styles.statNum}>{n}</span>
                <span style={styles.statLabel}>{l}</span>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* Controls */}
      <div style={styles.controls}>
        {/* Search */}
        <div style={styles.searchWrap}>
          <svg style={styles.searchIcon} viewBox="0 0 24 24" fill="none" stroke="#BFC9D1" strokeWidth="2">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input
            style={styles.searchInput}
            placeholder="Search stoves, geysers, brands…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          {search && (
            <button style={styles.clearBtn} onClick={() => setSearch("")}>×</button>
          )}
        </div>

        {/* Category Pills */}
        <div style={styles.pillRow}>
          {categories.map(cat => (
            <button
              key={cat}
              style={{ ...styles.pill, ...(activeCategory === cat ? styles.pillActive : {}) }}
              onClick={() => setActiveCategory(cat)}
            >{cat}</button>
          ))}
        </div>

        {/* Filters + Sort row */}
        <div style={styles.filterRow}>
          <div style={styles.filterGroup}>
            <label style={styles.filterLabel}>Brand</label>
            <select style={styles.select} value={activeBrand} onChange={e => setActiveBrand(e.target.value)}>
              {brands.map(b => <option key={b}>{b}</option>)}
            </select>
          </div>
          <div style={styles.filterGroup}>
            <label style={styles.filterLabel}>Type</label>
            <select style={styles.select} value={activeType} onChange={e => setActiveType(e.target.value)}>
              {types.map(t => <option key={t}>{t}</option>)}
            </select>
          </div>
          <div style={styles.filterGroup}>
            <label style={styles.filterLabel}>Sort by</label>
            <select style={styles.select} value={sort} onChange={e => setSort(e.target.value)}>
              <option value="popular">Most Popular</option>
              <option value="rating">Top Rated</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
          <div style={styles.resultCount}>{filtered.length} product{filtered.length !== 1 ? "s" : ""}</div>
        </div>
      </div>

      {/* Grid */}
      <main style={styles.grid}>
        {filtered.length === 0 ? (
          <div style={styles.empty}>
            <div style={{ fontSize: 40 }}>🔍</div>
            <div style={{ marginTop: 8, color: "#25343F", fontWeight: 600 }}>No products found</div>
            <div style={{ color: "#BFC9D1", fontSize: 13 }}>Try adjusting your filters or search term</div>
          </div>
        ) : filtered.map(product => {
          const isExpanded = expandedId === product.id;
          return (
            <div
              key={product.id}
              style={{
                ...styles.card,
                ...(isExpanded ? styles.cardExpanded : {}),
                gridColumn: isExpanded ? "span 2" : "span 1",
              }}
            >
              {/* Badge */}
              <div style={styles.badge}>{product.badge}</div>

              {/* Image placeholder */}
              <div style={{ ...styles.imagePlaceholder, background: `linear-gradient(135deg, ${product.color}22, #BFC9D130)` }}>
                <CategoryIcon type={product.type} size={isExpanded ? 48 : 36} />
                <div style={styles.imageBrand}>{product.brand}</div>
              </div>

              {/* Card body */}
              <div style={styles.cardBody}>
                <div style={styles.cardTop}>
                  <div style={styles.categoryTag}>{product.category}</div>
                  <div style={styles.priceTag}>₹{product.price.toLocaleString("en-IN")}</div>
                </div>

                <h3 style={styles.productName}>{product.name}</h3>

                <div style={styles.ratingRow}>
                  <StarRating rating={product.rating} />
                  <span style={styles.ratingNum}>{product.rating}</span>
                  <span style={styles.reviewCount}>({product.reviews})</span>
                </div>

                {/* Tags */}
                <div style={styles.tagRow}>
                  {product.tags.map(t => (
                    <span key={t} style={styles.tag}>{t}</span>
                  ))}
                </div>

                {/* Expanded section */}
                {isExpanded && (
                  <div style={styles.expandedSection}>
                    <p style={styles.expandedDesc}>{product.desc}</p>
                    <div style={styles.specsGrid}>
                      {Object.entries(product.specs).map(([k, v]) => (
                        <div key={k} style={styles.specItem}>
                          <span style={styles.specKey}>{k.charAt(0).toUpperCase() + k.slice(1)}</span>
                          <span style={styles.specVal}>{v}</span>
                        </div>
                      ))}
                    </div>
                    <div style={styles.ctaRow}>
                      <button style={styles.btnPrimary}>Get Quote</button>
                      <button style={styles.btnSecondary}>📞 Call Us</button>
                    </div>
                  </div>
                )}

                {/* Toggle button */}
                <button
                  style={{ ...styles.moreBtn, ...(isExpanded ? styles.moreBtnActive : {}) }}
                  onClick={() => setExpandedId(isExpanded ? null : product.id)}
                >
                  {isExpanded ? "Show Less ↑" : "Details ↓"}
                </button>
              </div>
            </div>
          );
        })}
      </main>

      {/* Footer note */}
      <div style={styles.footerNote}>
        All prices are indicative. Contact us for bulk or commercial pricing.
      </div>
    </div>
  );
}

const styles = {
  root: {
    minHeight: "100vh",
    background: "#EAEFEF",
    fontFamily: "'Inter', 'Segoe UI', sans-serif",
    color: "#25343F",
  },
  header: {
    background: "#25343F",
    padding: "50px 32px 28px",
    borderRadius: "0 0 28px 28px",
  },
  headerInner: {
    maxWidth: 1280,
    margin: "0 auto",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-end",
  },
  headerEyebrow: {
    fontSize: 10,
    letterSpacing: "0.2em",
    color: "#FF9B51",
    fontWeight: 600,
    marginBottom: 6,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 700,
    color: "#EAEFEF",
    margin: 0,
    letterSpacing: "-0.5px",
  },
  headerSub: {
    fontSize: 12,
    color: "#BFC9D1",
    margin: "4px 0 0",
  },
  headerStats: {
    display: "flex",
    gap: 28,
  },
  stat: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  statNum: {
    fontSize: 22,
    fontWeight: 700,
    color: "#FF9B51",
    lineHeight: 1,
  },
  statLabel: {
    fontSize: 10,
    color: "#BFC9D1",
    letterSpacing: "0.1em",
    marginTop: 2,
  },
  controls: {
    maxWidth: 1280,
    margin: "24px auto 0",
    padding: "0 24px",
    display: "flex",
    flexDirection: "column",
    gap: 14,
  },
  searchWrap: {
    position: "relative",
    display: "flex",
    alignItems: "center",
  },
  searchIcon: {
    position: "absolute",
    left: 14,
    width: 16,
    height: 16,
    pointerEvents: "none",
  },
  searchInput: {
    width: "100%",
    padding: "10px 40px 10px 40px",
    borderRadius: 999,
    border: "1.5px solid #BFC9D1",
    background: "#fff",
    fontSize: 13,
    color: "#25343F",
    outline: "none",
    boxSizing: "border-box",
    transition: "border-color 0.2s",
  },
  clearBtn: {
    position: "absolute",
    right: 14,
    background: "none",
    border: "none",
    fontSize: 18,
    color: "#BFC9D1",
    cursor: "pointer",
    lineHeight: 1,
    padding: 0,
  },
  pillRow: {
    display: "flex",
    gap: 8,
    flexWrap: "wrap",
  },
  pill: {
    padding: "6px 14px",
    borderRadius: 999,
    border: "1.5px solid #BFC9D1",
    background: "#fff",
    fontSize: 12,
    fontWeight: 500,
    color: "#25343F",
    cursor: "pointer",
    transition: "all 0.18s",
    whiteSpace: "nowrap",
  },
  pillActive: {
    background: "#25343F",
    color: "#EAEFEF",
    border: "1.5px solid #25343F",
  },
  filterRow: {
    display: "flex",
    gap: 12,
    alignItems: "center",
    flexWrap: "wrap",
  },
  filterGroup: {
    display: "flex",
    alignItems: "center",
    gap: 6,
  },
  filterLabel: {
    fontSize: 11,
    color: "#BFC9D1",
    fontWeight: 500,
    whiteSpace: "nowrap",
  },
  select: {
    padding: "5px 10px",
    borderRadius: 10,
    border: "1.5px solid #BFC9D1",
    background: "#fff",
    fontSize: 12,
    color: "#25343F",
    outline: "none",
    cursor: "pointer",
  },
  resultCount: {
    marginLeft: "auto",
    fontSize: 12,
    color: "#BFC9D1",
    fontWeight: 500,
  },
  grid: {
    maxWidth: 1280,
    margin: "24px auto 0",
    padding: "0 24px 48px",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
    gap: 16,
    alignItems: "start",
  },
  card: {
    background: "#fff",
    borderRadius: 20,
    overflow: "hidden",
    boxShadow: "0 2px 12px rgba(37,52,63,0.07)",
    position: "relative",
    transition: "all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
    gridColumn: "span 1",
  },
  cardExpanded: {
    boxShadow: "0 8px 40px rgba(37,52,63,0.14)",
    zIndex: 2,
  },
  badge: {
    position: "absolute",
    top: 12,
    right: 12,
    background: "#FF9B51",
    color: "#fff",
    fontSize: 9,
    fontWeight: 700,
    letterSpacing: "0.08em",
    padding: "3px 8px",
    borderRadius: 999,
    textTransform: "uppercase",
    zIndex: 2,
  },
  imagePlaceholder: {
    height: 110,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    borderRadius: "12px 12px 0 0",
  },
  imageBrand: {
    fontSize: 10,
    fontWeight: 700,
    letterSpacing: "0.12em",
    color: "#25343F",
    textTransform: "uppercase",
    opacity: 0.5,
  },
  cardBody: {
    padding: "12px 14px 14px",
    display: "flex",
    flexDirection: "column",
    gap: 7,
  },
  cardTop: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  categoryTag: {
    fontSize: 10,
    color: "#BFC9D1",
    fontWeight: 600,
    letterSpacing: "0.05em",
    textTransform: "uppercase",
  },
  priceTag: {
    fontSize: 14,
    fontWeight: 700,
    color: "#25343F",
    letterSpacing: "-0.3px",
  },
  productName: {
    margin: 0,
    fontSize: 15,
    fontWeight: 700,
    color: "#25343F",
    lineHeight: 1.3,
    letterSpacing: "-0.3px",
  },
  ratingRow: {
    display: "flex",
    alignItems: "center",
    gap: 4,
  },
  ratingNum: {
    fontSize: 11,
    fontWeight: 700,
    color: "#25343F",
  },
  reviewCount: {
    fontSize: 10,
    color: "#BFC9D1",
  },
  tagRow: {
    display: "flex",
    flexWrap: "wrap",
    gap: 4,
  },
  tag: {
    fontSize: 10,
    padding: "2px 7px",
    borderRadius: 999,
    background: "#EAEFEF",
    color: "#25343F",
    fontWeight: 500,
  },
  moreBtn: {
    alignSelf: "flex-start",
    marginTop: 4,
    padding: "5px 12px",
    borderRadius: 999,
    border: "1.5px solid #BFC9D1",
    background: "transparent",
    fontSize: 11,
    fontWeight: 600,
    color: "#25343F",
    cursor: "pointer",
    transition: "all 0.18s",
  },
  moreBtnActive: {
    background: "#25343F",
    color: "#EAEFEF",
    border: "1.5px solid #25343F",
  },
  expandedSection: {
    display: "flex",
    flexDirection: "column",
    gap: 12,
    paddingTop: 4,
    borderTop: "1px solid #EAEFEF",
    marginTop: 4,
    animation: "fadeIn 0.25s ease",
  },
  expandedDesc: {
    margin: 0,
    fontSize: 12,
    color: "#25343F",
    lineHeight: 1.6,
    opacity: 0.8,
  },
  specsGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "6px 12px",
  },
  specItem: {
    display: "flex",
    flexDirection: "column",
    background: "#EAEFEF",
    borderRadius: 10,
    padding: "6px 10px",
  },
  specKey: {
    fontSize: 9,
    color: "#BFC9D1",
    fontWeight: 600,
    letterSpacing: "0.05em",
    textTransform: "uppercase",
  },
  specVal: {
    fontSize: 12,
    color: "#25343F",
    fontWeight: 600,
    marginTop: 1,
  },
  ctaRow: {
    display: "flex",
    gap: 8,
  },
  btnPrimary: {
    flex: 1,
    padding: "8px 0",
    borderRadius: 12,
    background: "#FF9B51",
    color: "#fff",
    border: "none",
    fontSize: 12,
    fontWeight: 700,
    cursor: "pointer",
    letterSpacing: "0.03em",
    transition: "opacity 0.15s",
  },
  btnSecondary: {
    flex: 1,
    padding: "8px 0",
    borderRadius: 12,
    background: "#EAEFEF",
    color: "#25343F",
    border: "none",
    fontSize: 12,
    fontWeight: 700,
    cursor: "pointer",
    transition: "background 0.15s",
  },
  empty: {
    gridColumn: "1 / -1",
    textAlign: "center",
    padding: "80px 0",
    color: "#BFC9D1",
  },
  footerNote: {
    textAlign: "center",
    fontSize: 11,
    color: "#BFC9D1",
    padding: "0 0 32px",
    letterSpacing: "0.04em",
  },
};