"use client";

"use client";
import { useState, useEffect, useRef } from "react";

const COLORS = {
  primary: "#0F172A",
  accent: "#6366F1",
  accentLight: "#818CF8",
  accentDark: "#4F46E5",
  surface: "#F8FAFC",
  surfaceAlt: "#F1F5F9",
  border: "#E2E8F0",
  text: "#0F172A",
  textMuted: "#64748B",
  textLight: "#94A3B8",
  success: "#10B981",
  warning: "#F59E0B",
  danger: "#EF4444",
  white: "#FFFFFF",
};

const BOOKS = [
  { id: 1, title: "Deep Learning Fundamentals", author: "Dr. Sarah Chen", price: 29.99, rating: 4.8, reviews: 1240, category: "AI", tag: "Bestseller", cover: "#6366F1", icon: "🧠", type: "ebook" },
  { id: 2, title: "Bioinformatics & Genomics", author: "Prof. James Okafor", price: 34.99, rating: 4.7, reviews: 867, category: "Bioinformatics", tag: "New", cover: "#10B981", icon: "🔬", type: "ebook" },
  { id: 3, title: "Clinical Research Methods", author: "Dr. Maria Santos", price: 24.99, rating: 4.9, reviews: 2100, category: "Healthcare", tag: "Top Rated", cover: "#F59E0B", icon: "🏥", type: "ebook" },
  { id: 4, title: "Python for Data Science", author: "Alex Thompson", price: 19.99, rating: 4.6, reviews: 3420, category: "Programming", tag: "Popular", cover: "#EF4444", icon: "🐍", type: "ebook" },
  { id: 5, title: "Machine Learning Systems", author: "Dr. Liu Wei", price: 39.99, rating: 4.8, reviews: 985, category: "ML", tag: "Advanced", cover: "#8B5CF6", icon: "⚙️", type: "ebook" },
  { id: 6, title: "Financial Analytics", author: "Emma Williams", price: 27.99, rating: 4.5, reviews: 654, category: "Finance", tag: "", cover: "#0EA5E9", icon: "📈", type: "ebook" },
];

const COURSES = [
  { id: 7, title: "Complete AI Engineering Bootcamp", author: "Dr. Sarah Chen", price: 99.99, rating: 4.9, reviews: 5600, category: "AI", tag: "Bestseller", cover: "#6366F1", icon: "🤖", lessons: 120, hours: 48, type: "course" },
  { id: 8, title: "Full-Stack Development Mastery", author: "Alex Thompson", price: 79.99, rating: 4.7, reviews: 4200, category: "Programming", tag: "Popular", cover: "#0EA5E9", icon: "💻", lessons: 95, hours: 36, type: "course" },
  { id: 9, title: "Healthcare Data Analytics", author: "Dr. Maria Santos", price: 89.99, rating: 4.8, reviews: 2800, category: "Healthcare", tag: "New", cover: "#10B981", icon: "💊", lessons: 80, hours: 32, type: "course" },
  { id: 10, title: "Advanced Deep Learning", author: "Dr. Liu Wei", price: 119.99, rating: 4.9, reviews: 1900, category: "ML", tag: "Advanced", cover: "#8B5CF6", icon: "🔮", lessons: 140, hours: 56, type: "course" },
];

const CATEGORIES = ["All", "AI", "ML", "Bioinformatics", "Healthcare", "Programming", "Data Science", "Finance"];

const PLANS = [
  { name: "Free", price: 0, period: "forever", features: ["5 free downloads/month", "Access to free courses", "Community forum", "Basic analytics"], cta: "Get Started", highlight: false },
  { name: "Premium", price: 29, period: "per month", features: ["Unlimited downloads", "All courses & books", "AI chatbot assistant", "Priority support", "Certificates", "Offline reading"], cta: "Start Free Trial", highlight: true },
  { name: "Enterprise", price: 99, period: "per month", features: ["Everything in Premium", "Team management", "Custom LMS portal", "API access", "Dedicated support", "White-labeling"], cta: "Contact Sales", highlight: false },
];

const STATS = [
  { value: "120K+", label: "Active Learners" },
  { value: "2,400+", label: "Courses & Books" },
  { value: "98%", label: "Satisfaction Rate" },
  { value: "180+", label: "Countries Served" },
];

const TESTIMONIALS = [
  { name: "Priya Nair", role: "ML Engineer @ Google", text: "The deep learning courses completely transformed my career. Best investment I've made in my professional development.", avatar: "PN", color: "#6366F1" },
  { name: "Carlos Mendoza", role: "Research Scientist", text: "Outstanding quality content. The bioinformatics resources are on par with top university courses but way more practical.", avatar: "CM", color: "#10B981" },
  { name: "Aiko Tanaka", role: "Data Analyst", text: "The AI chatbot helped me find exactly what I needed. The platform UX is incredibly intuitive and the content is superb.", avatar: "AT", color: "#F59E0B" },
];

const Nav = ({ page, setPage, cartCount, setShowCart }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled ? "rgba(255,255,255,0.96)" : "transparent",
      backdropFilter: scrolled ? "blur(12px)" : "none",
      borderBottom: scrolled ? `1px solid ${COLORS.border}` : "none",
      transition: "all 0.3s ease",
    }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 2rem", display: "flex", alignItems: "center", height: 68, justifyContent: "space-between" }}>
        <div onClick={() => setPage("home")} style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: COLORS.accent, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>✦</div>
          <span style={{ fontSize: 20, fontWeight: 700, color: COLORS.primary, fontFamily: "'Georgia', serif", letterSpacing: "-0.5px" }}>LearnAI</span>
        </div>

        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          {["home", "books", "courses", "pricing", "blog"].map(p => (
            <button key={p} onClick={() => setPage(p)} style={{
              background: "none", border: "none", cursor: "pointer",
              padding: "6px 14px", borderRadius: 8,
              color: page === p ? COLORS.accent : COLORS.textMuted,
              fontWeight: page === p ? 600 : 400, fontSize: 14,
              textTransform: "capitalize",
              transition: "all 0.2s",
            }}>{p === "home" ? "Home" : p.charAt(0).toUpperCase() + p.slice(1)}</button>
          ))}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <button onClick={() => setShowCart(true)} style={{
            position: "relative", background: "none", border: `1px solid ${COLORS.border}`,
            borderRadius: 10, padding: "8px 12px", cursor: "pointer", fontSize: 18, lineHeight: 1,
          }}>
            🛒
            {cartCount > 0 && <span style={{
              position: "absolute", top: -6, right: -6, background: COLORS.accent,
              color: "white", borderRadius: "50%", width: 18, height: 18,
              fontSize: 10, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center",
            }}>{cartCount}</span>}
          </button>
          <button onClick={() => setPage("dashboard")} style={{
            background: COLORS.accent, color: "white", border: "none",
            borderRadius: 10, padding: "9px 20px", cursor: "pointer",
            fontSize: 14, fontWeight: 600,
          }}>Dashboard</button>
        </div>
      </div>
    </nav>
  );
};

const StarRating = ({ rating }) => {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  return (
    <span style={{ color: "#F59E0B", fontSize: 13 }}>
      {"★".repeat(full)}{half ? "½" : ""}{"☆".repeat(5 - full - (half ? 1 : 0))}
      <span style={{ color: COLORS.textMuted, marginLeft: 4 }}>{rating}</span>
    </span>
  );
};

const ProductCard = ({ item, onAddToCart, onView }) => (
  <div onClick={() => onView(item)} style={{
    background: COLORS.white, borderRadius: 16, overflow: "hidden",
    border: `1px solid ${COLORS.border}`, cursor: "pointer",
    transition: "all 0.25s ease",
    boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
  }}
    onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 12px 32px rgba(99,102,241,0.12)"; }}
    onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "0 1px 3px rgba(0,0,0,0.06)"; }}
  >
    <div style={{ height: 160, background: item.cover, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 56, position: "relative" }}>
      {item.icon}
      {item.tag && <span style={{
        position: "absolute", top: 12, right: 12, background: "rgba(255,255,255,0.25)",
        backdropFilter: "blur(8px)", color: "white", fontSize: 11, fontWeight: 700,
        padding: "3px 10px", borderRadius: 20,
      }}>{item.tag}</span>}
      <span style={{
        position: "absolute", bottom: 12, left: 12, background: "rgba(0,0,0,0.35)",
        color: "white", fontSize: 10, fontWeight: 600, padding: "3px 8px", borderRadius: 6,
      }}>{item.type === "course" ? "📹 COURSE" : "📖 EBOOK"}</span>
    </div>
    <div style={{ padding: "1rem 1.1rem 1.2rem" }}>
      <div style={{ fontSize: 11, fontWeight: 600, color: COLORS.accent, marginBottom: 4, textTransform: "uppercase", letterSpacing: "0.05em" }}>{item.category}</div>
      <div style={{ fontWeight: 700, fontSize: 15, color: COLORS.primary, marginBottom: 4, lineHeight: 1.35 }}>{item.title}</div>
      <div style={{ fontSize: 12, color: COLORS.textMuted, marginBottom: 8 }}>by {item.author}</div>
      {item.type === "course" && <div style={{ fontSize: 12, color: COLORS.textMuted, marginBottom: 6 }}>📚 {item.lessons} lessons · ⏱ {item.hours}h</div>}
      <div style={{ marginBottom: 12 }}><StarRating rating={item.rating} /><span style={{ fontSize: 12, color: COLORS.textMuted }}> ({item.reviews.toLocaleString()})</span></div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontSize: 20, fontWeight: 800, color: COLORS.primary }}>${item.price}</span>
        <button onClick={e => { e.stopPropagation(); onAddToCart(item); }} style={{
          background: COLORS.accent, color: "white", border: "none",
          borderRadius: 9, padding: "7px 14px", cursor: "pointer", fontSize: 13, fontWeight: 600,
          transition: "background 0.2s",
        }}
          onMouseEnter={e => e.currentTarget.style.background = COLORS.accentDark}
          onMouseLeave={e => e.currentTarget.style.background = COLORS.accent}
        >Add to Cart</button>
      </div>
    </div>
  </div>
);

const HomePage = ({ onAddToCart, setPage, setSelectedItem }) => {
  const [email, setEmail] = useState("");
  const [subDone, setSubDone] = useState(false);

  return (
    <div>
      {/* Hero */}
      <section style={{
        minHeight: "100vh", display: "flex", alignItems: "center",
        background: "linear-gradient(135deg, #0F172A 0%, #1E1B4B 50%, #0F172A 100%)",
        position: "relative", overflow: "hidden", paddingTop: 68,
      }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(ellipse at 20% 50%, rgba(99,102,241,0.15) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(139,92,246,0.1) 0%, transparent 50%)" }} />
        <div style={{ position: "absolute", top: "15%", left: "10%", width: 400, height: 400, borderRadius: "50%", border: "1px solid rgba(99,102,241,0.15)" }} />
        <div style={{ position: "absolute", top: "25%", left: "15%", width: 250, height: 250, borderRadius: "50%", border: "1px solid rgba(99,102,241,0.1)" }} />

        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 2rem", position: "relative", zIndex: 1, display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "center", width: "100%" }}>
          <div>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(99,102,241,0.15)", border: "1px solid rgba(99,102,241,0.3)", borderRadius: 20, padding: "5px 14px", marginBottom: 24 }}>
              <span style={{ fontSize: 12, color: "#A5B4FC" }}>✦ AI-Powered Learning Platform</span>
            </div>
            <h1 style={{ fontSize: "clamp(2.5rem, 5vw, 3.8rem)", fontWeight: 900, color: "white", lineHeight: 1.1, marginBottom: 20, fontFamily: "'Georgia', serif", letterSpacing: "-1px" }}>
              Learn Smarter<br />
              <span style={{ background: "linear-gradient(90deg, #818CF8, #C084FC)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>With AI</span>
            </h1>
            <p style={{ fontSize: 18, color: "#94A3B8", lineHeight: 1.7, marginBottom: 32, maxWidth: 480 }}>
              Access 2,400+ AI-curated books, courses, and research resources. Learn from industry experts in AI, healthcare, bioinformatics, and data science.
            </p>
            <div style={{ display: "flex", gap: 16, marginBottom: 40, flexWrap: "wrap" }}>
              <button onClick={() => setPage("courses")} style={{
                background: COLORS.accent, color: "white", border: "none",
                borderRadius: 12, padding: "14px 28px", cursor: "pointer",
                fontSize: 16, fontWeight: 700,
              }}>Explore Courses →</button>
              <button onClick={() => setPage("pricing")} style={{
                background: "rgba(255,255,255,0.08)", color: "white",
                border: "1px solid rgba(255,255,255,0.15)", borderRadius: 12,
                padding: "14px 28px", cursor: "pointer", fontSize: 16, fontWeight: 600,
              }}>View Pricing</button>
            </div>
            <div style={{ display: "flex", gap: 32 }}>
              {STATS.map(s => (
                <div key={s.label}>
                  <div style={{ fontSize: 24, fontWeight: 800, color: "white" }}>{s.value}</div>
                  <div style={{ fontSize: 12, color: "#64748B" }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            {BOOKS.slice(0, 4).map((b, i) => (
              <div key={b.id} onClick={() => { setSelectedItem(b); }} style={{
                background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: 14, padding: "1.2rem", cursor: "pointer",
                transition: "all 0.25s",
                animationDelay: `${i * 0.1}s`,
              }}
                onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.1)"; e.currentTarget.style.borderColor = "rgba(99,102,241,0.4)"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.05)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; }}
              >
                <div style={{ fontSize: 32, marginBottom: 8 }}>{b.icon}</div>
                <div style={{ fontSize: 13, fontWeight: 600, color: "white", marginBottom: 4, lineHeight: 1.3 }}>{b.title}</div>
                <div style={{ fontSize: 11, color: "#64748B" }}>{b.category}</div>
                <div style={{ fontSize: 14, fontWeight: 700, color: "#818CF8", marginTop: 8 }}>${b.price}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section style={{ padding: "6rem 0", background: COLORS.white }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 2rem" }}>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: COLORS.accent, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12 }}>FEATURED RESOURCES</div>
            <h2 style={{ fontSize: "2.5rem", fontWeight: 900, color: COLORS.primary, fontFamily: "'Georgia', serif", letterSpacing: "-0.5px" }}>Bestselling Books & Courses</h2>
            <p style={{ color: COLORS.textMuted, fontSize: 17, marginTop: 12 }}>Hand-picked by our AI recommendation engine based on learner outcomes</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 20 }}>
            {[...BOOKS, ...COURSES].slice(0, 6).map(item => (
              <ProductCard key={item.id} item={item} onAddToCart={onAddToCart} onView={i => setSelectedItem(i)} />
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: "3rem" }}>
            <button onClick={() => setPage("books")} style={{
              background: "none", border: `2px solid ${COLORS.accent}`, color: COLORS.accent,
              borderRadius: 12, padding: "12px 32px", cursor: "pointer", fontSize: 15, fontWeight: 700,
              marginRight: 16, transition: "all 0.2s",
            }}>All Books</button>
            <button onClick={() => setPage("courses")} style={{
              background: COLORS.accent, color: "white", border: "none",
              borderRadius: 12, padding: "12px 32px", cursor: "pointer", fontSize: 15, fontWeight: 700,
            }}>All Courses →</button>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section style={{ padding: "5rem 0", background: COLORS.surfaceAlt }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 2rem" }}>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <h2 style={{ fontSize: "2.2rem", fontWeight: 900, color: COLORS.primary, fontFamily: "'Georgia', serif" }}>Browse by Category</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: 14 }}>
            {[
              { name: "AI & ML", icon: "🤖", count: 342 },
              { name: "Bioinformatics", icon: "🔬", count: 128 },
              { name: "Healthcare", icon: "🏥", count: 215 },
              { name: "Programming", icon: "💻", count: 487 },
              { name: "Data Science", icon: "📊", count: 301 },
              { name: "Finance", icon: "💰", count: 189 },
              { name: "Research", icon: "📝", count: 244 },
              { name: "Self Growth", icon: "🚀", count: 156 },
            ].map(cat => (
              <div key={cat.name} style={{
                background: COLORS.white, borderRadius: 14, padding: "1.5rem 1rem",
                textAlign: "center", cursor: "pointer", border: `1px solid ${COLORS.border}`,
                transition: "all 0.22s",
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = COLORS.accent; e.currentTarget.style.transform = "translateY(-3px)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = COLORS.border; e.currentTarget.style.transform = "none"; }}
              >
                <div style={{ fontSize: 36, marginBottom: 10 }}>{cat.icon}</div>
                <div style={{ fontWeight: 700, fontSize: 13, color: COLORS.primary, marginBottom: 4 }}>{cat.name}</div>
                <div style={{ fontSize: 12, color: COLORS.textMuted }}>{cat.count} resources</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ padding: "6rem 0", background: COLORS.white }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 2rem" }}>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <h2 style={{ fontSize: "2.2rem", fontWeight: 900, color: COLORS.primary, fontFamily: "'Georgia', serif" }}>Loved by 120,000+ Learners</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
            {TESTIMONIALS.map(t => (
              <div key={t.name} style={{
                background: COLORS.surfaceAlt, borderRadius: 18, padding: "2rem",
                border: `1px solid ${COLORS.border}`,
              }}>
                <div style={{ fontSize: 20, color: "#F59E0B", marginBottom: 16 }}>★★★★★</div>
                <p style={{ color: COLORS.primary, lineHeight: 1.7, marginBottom: 20, fontStyle: "italic" }}>"{t.text}"</p>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ width: 44, height: 44, borderRadius: "50%", background: t.color, display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 700, fontSize: 14 }}>{t.avatar}</div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 14, color: COLORS.primary }}>{t.name}</div>
                    <div style={{ fontSize: 12, color: COLORS.textMuted }}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section style={{ padding: "5rem 0", background: "linear-gradient(135deg, #1E1B4B, #0F172A)" }}>
        <div style={{ maxWidth: 640, margin: "0 auto", padding: "0 2rem", textAlign: "center" }}>
          <h2 style={{ fontSize: "2rem", fontWeight: 900, color: "white", marginBottom: 12, fontFamily: "'Georgia', serif" }}>Get a Free AI eBook</h2>
          <p style={{ color: "#94A3B8", marginBottom: 28 }}>Join 45,000+ learners. Subscribe and get our "Intro to Deep Learning" guide free.</p>
          {subDone ? (
            <div style={{ background: "rgba(16,185,129,0.15)", border: "1px solid rgba(16,185,129,0.3)", borderRadius: 12, padding: "1rem", color: "#6EE7B7" }}>✓ You're subscribed! Check your email for the free ebook.</div>
          ) : (
            <div style={{ display: "flex", gap: 8 }}>
              <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Enter your email..." style={{
                flex: 1, background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)",
                borderRadius: 10, padding: "12px 16px", color: "white", fontSize: 15, outline: "none",
              }} />
              <button onClick={() => { if (email) setSubDone(true); }} style={{
                background: COLORS.accent, color: "white", border: "none",
                borderRadius: 10, padding: "12px 24px", cursor: "pointer", fontWeight: 700, fontSize: 15,
              }}>Subscribe →</button>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer style={{ background: "#020617", padding: "3rem 0 2rem" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 2rem" }}>
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: "3rem", marginBottom: "3rem" }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                <div style={{ width: 32, height: 32, borderRadius: 9, background: COLORS.accent, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>✦</div>
                <span style={{ fontSize: 18, fontWeight: 700, color: "white", fontFamily: "'Georgia', serif" }}>LearnAI</span>
              </div>
              <p style={{ color: "#475569", fontSize: 14, lineHeight: 1.7 }}>The world's leading AI-powered digital learning marketplace for professionals in tech, healthcare, and research.</p>
            </div>
            {[
              { title: "Platform", links: ["Books", "Courses", "Membership", "Affiliate Program"] },
              { title: "Support", links: ["Help Center", "Contact", "Privacy Policy", "Terms"] },
              { title: "Company", links: ["About Us", "Blog", "Careers", "Press"] },
            ].map(col => (
              <div key={col.title}>
                <div style={{ fontWeight: 700, color: "white", marginBottom: 16, fontSize: 14 }}>{col.title}</div>
                {col.links.map(l => (
                  <div key={l} style={{ color: "#475569", fontSize: 14, marginBottom: 10, cursor: "pointer", transition: "color 0.2s" }}
                    onMouseEnter={e => e.currentTarget.style.color = "#94A3B8"}
                    onMouseLeave={e => e.currentTarget.style.color = "#475569"}
                  >{l}</div>
                ))}
              </div>
            ))}
          </div>
          <div style={{ borderTop: "1px solid #1E293B", paddingTop: "1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ color: "#334155", fontSize: 13 }}>© 2025 LearnAI. All rights reserved.</div>
            <div style={{ color: "#334155", fontSize: 13 }}>Made with ✦ for learners worldwide</div>
          </div>
        </div>
      </footer>
    </div>
  );
};

const CatalogPage = ({ type, onAddToCart, setSelectedItem }) => {
  const [search, setSearch] = useState("");
  const [cat, setCat] = useState("All");
  const [sort, setSort] = useState("popular");
  const items = type === "books" ? BOOKS : COURSES;
  const filtered = items.filter(i =>
    (cat === "All" || i.category === cat) &&
    (i.title.toLowerCase().includes(search.toLowerCase()) || i.author.toLowerCase().includes(search.toLowerCase()))
  ).sort((a, b) => sort === "price-asc" ? a.price - b.price : sort === "price-desc" ? b.price - a.price : b.reviews - a.reviews);

  return (
    <div style={{ paddingTop: 68, minHeight: "100vh", background: COLORS.surface }}>
      <div style={{ background: "linear-gradient(135deg, #0F172A, #1E1B4B)", padding: "4rem 0 3rem" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 2rem" }}>
          <h1 style={{ fontSize: "2.8rem", fontWeight: 900, color: "white", fontFamily: "'Georgia', serif", marginBottom: 12 }}>{type === "books" ? "📚 Digital Books" : "🎓 Video Courses"}</h1>
          <p style={{ color: "#94A3B8", fontSize: 17 }}>Explore our curated collection of {type === "books" ? "ebooks, PDFs, and research papers" : "video courses with certificates"}</p>
        </div>
      </div>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "2rem" }}>
        <div style={{ display: "flex", gap: 12, marginBottom: 24, flexWrap: "wrap", alignItems: "center" }}>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder={`Search ${type}...`} style={{
            flex: "0 0 300px", border: `1px solid ${COLORS.border}`, borderRadius: 10,
            padding: "10px 16px", fontSize: 14, outline: "none", background: "white",
          }} />
          <div style={{ display: "flex", gap: 6, flex: 1, flexWrap: "wrap" }}>
            {CATEGORIES.map(c => (
              <button key={c} onClick={() => setCat(c)} style={{
                background: cat === c ? COLORS.accent : "white",
                color: cat === c ? "white" : COLORS.textMuted,
                border: `1px solid ${cat === c ? COLORS.accent : COLORS.border}`,
                borderRadius: 20, padding: "6px 14px", cursor: "pointer", fontSize: 13, fontWeight: 500,
                transition: "all 0.18s",
              }}>{c}</button>
            ))}
          </div>
          <select value={sort} onChange={e => setSort(e.target.value)} style={{
            border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: "10px 12px",
            fontSize: 13, background: "white", outline: "none", cursor: "pointer",
          }}>
            <option value="popular">Most Popular</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
        <div style={{ marginBottom: 16, color: COLORS.textMuted, fontSize: 14 }}>{filtered.length} {type} found</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 20 }}>
          {filtered.map(item => <ProductCard key={item.id} item={item} onAddToCart={onAddToCart} onView={setSelectedItem} />)}
          {filtered.length === 0 && <div style={{ gridColumn: "1/-1", textAlign: "center", padding: "4rem", color: COLORS.textMuted, fontSize: 16 }}>No results found. Try a different search or category.</div>}
        </div>
      </div>
    </div>
  );
};

const PricingPage = () => (
  <div style={{ paddingTop: 68, minHeight: "100vh", background: COLORS.surface }}>
    <div style={{ background: "linear-gradient(135deg, #0F172A, #1E1B4B)", padding: "5rem 0 4rem", textAlign: "center" }}>
      <h1 style={{ fontSize: "3rem", fontWeight: 900, color: "white", fontFamily: "'Georgia', serif", marginBottom: 16 }}>Simple, Transparent Pricing</h1>
      <p style={{ color: "#94A3B8", fontSize: 18 }}>Start for free. Upgrade when you're ready.</p>
    </div>
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "4rem 2rem" }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
        {PLANS.map(plan => (
          <div key={plan.name} style={{
            background: plan.highlight ? "linear-gradient(135deg, #1E1B4B, #312E81)" : COLORS.white,
            borderRadius: 20, padding: "2.5rem 2rem",
            border: plan.highlight ? "2px solid #6366F1" : `1px solid ${COLORS.border}`,
            position: "relative", boxShadow: plan.highlight ? "0 20px 60px rgba(99,102,241,0.2)" : "none",
            transform: plan.highlight ? "scale(1.04)" : "none",
          }}>
            {plan.highlight && <div style={{ position: "absolute", top: -14, left: "50%", transform: "translateX(-50%)", background: COLORS.accent, color: "white", padding: "4px 16px", borderRadius: 20, fontSize: 12, fontWeight: 700 }}>MOST POPULAR</div>}
            <div style={{ fontSize: 14, fontWeight: 700, color: plan.highlight ? "#A5B4FC" : COLORS.accent, marginBottom: 12, textTransform: "uppercase", letterSpacing: "0.05em" }}>{plan.name}</div>
            <div style={{ fontSize: 48, fontWeight: 900, color: plan.highlight ? "white" : COLORS.primary, marginBottom: 4 }}>${plan.price}</div>
            <div style={{ color: plan.highlight ? "#94A3B8" : COLORS.textMuted, marginBottom: 28, fontSize: 14 }}>{plan.period}</div>
            <div style={{ marginBottom: 28 }}>
              {plan.features.map(f => (
                <div key={f} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12, fontSize: 14, color: plan.highlight ? "#CBD5E1" : COLORS.primary }}>
                  <span style={{ color: plan.highlight ? "#818CF8" : COLORS.success, fontWeight: 700 }}>✓</span> {f}
                </div>
              ))}
            </div>
            <button style={{
              width: "100%", padding: "13px", borderRadius: 12,
              background: plan.highlight ? "white" : COLORS.accent,
              color: plan.highlight ? COLORS.accentDark : "white",
              border: "none", cursor: "pointer", fontSize: 15, fontWeight: 700,
              transition: "all 0.2s",
            }}>{plan.cta}</button>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const BlogPage = () => {
  const posts = [
    { title: "The Future of AI in Healthcare: 2025 Outlook", date: "May 28, 2025", category: "Healthcare", readTime: "8 min", excerpt: "Exploring how machine learning is transforming clinical diagnostics and drug discovery.", icon: "🏥" },
    { title: "Top 10 Python Libraries for Data Scientists in 2025", date: "May 20, 2025", category: "Programming", readTime: "12 min", excerpt: "A comprehensive guide to the most powerful tools for modern data science workflows.", icon: "🐍" },
    { title: "Getting Started with Large Language Models", date: "May 15, 2025", category: "AI", readTime: "10 min", excerpt: "A beginner-friendly introduction to understanding and working with LLMs.", icon: "🤖" },
    { title: "Bioinformatics Career Roadmap for 2025", date: "May 8, 2025", category: "Bioinformatics", readTime: "15 min", excerpt: "How to build a successful career at the intersection of biology and computation.", icon: "🔬" },
    { title: "Machine Learning Model Deployment Best Practices", date: "May 1, 2025", category: "ML", readTime: "11 min", excerpt: "Production-ready strategies for deploying and monitoring ML models at scale.", icon: "⚙️" },
    { title: "Financial Modeling with Python: A Complete Guide", date: "Apr 24, 2025", category: "Finance", readTime: "14 min", excerpt: "Step-by-step tutorial for building robust financial models using Python and pandas.", icon: "📈" },
  ];
  return (
    <div style={{ paddingTop: 68, minHeight: "100vh", background: COLORS.surface }}>
      <div style={{ background: "linear-gradient(135deg, #0F172A, #1E1B4B)", padding: "4rem 0 3rem" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 2rem" }}>
          <h1 style={{ fontSize: "2.8rem", fontWeight: 900, color: "white", fontFamily: "'Georgia', serif", marginBottom: 12 }}>✍️ Learning Blog</h1>
          <p style={{ color: "#94A3B8", fontSize: 17 }}>Expert articles, tutorials, and insights from our instructor community</p>
        </div>
      </div>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "3rem 2rem" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 24 }}>
          {posts.map(post => (
            <div key={post.title} style={{
              background: COLORS.white, borderRadius: 18, overflow: "hidden",
              border: `1px solid ${COLORS.border}`, cursor: "pointer",
              transition: "all 0.22s",
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 12px 32px rgba(0,0,0,0.08)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}
            >
              <div style={{ height: 140, background: "linear-gradient(135deg, #0F172A, #1E1B4B)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 56 }}>{post.icon}</div>
              <div style={{ padding: "1.4rem" }}>
                <div style={{ display: "flex", gap: 8, marginBottom: 10, alignItems: "center" }}>
                  <span style={{ fontSize: 11, fontWeight: 700, color: COLORS.accent, background: "rgba(99,102,241,0.08)", padding: "2px 10px", borderRadius: 20 }}>{post.category}</span>
                  <span style={{ fontSize: 11, color: COLORS.textMuted }}>· {post.readTime} read</span>
                </div>
                <h3 style={{ fontSize: 17, fontWeight: 700, color: COLORS.primary, marginBottom: 8, lineHeight: 1.35 }}>{post.title}</h3>
                <p style={{ fontSize: 13, color: COLORS.textMuted, lineHeight: 1.6, marginBottom: 14 }}>{post.excerpt}</p>
                <div style={{ fontSize: 12, color: COLORS.textLight }}>{post.date}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const Dashboard = ({ cart }) => {
  const [activeTab, setActiveTab] = useState("overview");
  const tabs = ["overview", "courses", "books", "certificates", "account"];
  const purchasedItems = [...BOOKS.slice(0, 2), ...COURSES.slice(0, 2)];

  return (
    <div style={{ paddingTop: 68, minHeight: "100vh", background: COLORS.surfaceAlt, display: "flex" }}>
      <aside style={{ width: 240, background: COLORS.white, borderRight: `1px solid ${COLORS.border}`, padding: "2rem 1rem", flexShrink: 0, position: "sticky", top: 68, height: "calc(100vh - 68px)", overflowY: "auto" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 24, padding: "0 0.5rem" }}>
          <div style={{ width: 44, height: 44, borderRadius: "50%", background: COLORS.accent, display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 700, fontSize: 16 }}>JD</div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 14, color: COLORS.primary }}>John Doe</div>
            <div style={{ fontSize: 11, color: COLORS.textMuted }}>Premium Member</div>
          </div>
        </div>
        {tabs.map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)} style={{
            display: "flex", alignItems: "center", gap: 10, width: "100%",
            background: activeTab === tab ? "rgba(99,102,241,0.08)" : "none",
            color: activeTab === tab ? COLORS.accent : COLORS.textMuted,
            border: "none", borderRadius: 10, padding: "10px 12px",
            cursor: "pointer", fontSize: 14, fontWeight: activeTab === tab ? 600 : 400,
            textTransform: "capitalize", textAlign: "left", marginBottom: 2,
            transition: "all 0.18s",
          }}>
            {tab === "overview" ? "📊" : tab === "courses" ? "🎓" : tab === "books" ? "📚" : tab === "certificates" ? "🏆" : "👤"}
            <span style={{ marginLeft: 2 }}>{tab}</span>
          </button>
        ))}
      </aside>
      <main style={{ flex: 1, padding: "2.5rem" }}>
        {activeTab === "overview" && (
          <>
            <h2 style={{ fontSize: "1.8rem", fontWeight: 900, color: COLORS.primary, marginBottom: 24 }}>Welcome back, John! 👋</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 28 }}>
              {[
                { label: "Courses Enrolled", value: "12", icon: "🎓" },
                { label: "Books Purchased", value: "24", icon: "📚" },
                { label: "Completed", value: "8", icon: "✅" },
                { label: "Certificates", value: "5", icon: "🏆" },
              ].map(s => (
                <div key={s.label} style={{ background: COLORS.white, borderRadius: 14, padding: "1.4rem", border: `1px solid ${COLORS.border}` }}>
                  <div style={{ fontSize: 28, marginBottom: 8 }}>{s.icon}</div>
                  <div style={{ fontSize: 28, fontWeight: 900, color: COLORS.primary }}>{s.value}</div>
                  <div style={{ fontSize: 13, color: COLORS.textMuted }}>{s.label}</div>
                </div>
              ))}
            </div>
            <div style={{ background: COLORS.white, borderRadius: 14, padding: "1.5rem", border: `1px solid ${COLORS.border}`, marginBottom: 20 }}>
              <h3 style={{ fontWeight: 700, marginBottom: 16, color: COLORS.primary }}>Continue Learning</h3>
              {purchasedItems.slice(0, 3).map(item => (
                <div key={item.id} style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 0", borderBottom: `1px solid ${COLORS.border}` }}>
                  <div style={{ width: 48, height: 48, borderRadius: 10, background: item.cover, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>{item.icon}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: 14, color: COLORS.primary }}>{item.title}</div>
                    <div style={{ fontSize: 12, color: COLORS.textMuted, marginBottom: 6 }}>{item.author}</div>
                    <div style={{ height: 4, background: COLORS.border, borderRadius: 4, overflow: "hidden" }}>
                      <div style={{ height: "100%", background: COLORS.accent, borderRadius: 4, width: `${Math.random() * 80 + 10}%` }} />
                    </div>
                  </div>
                  <button style={{ background: COLORS.accent, color: "white", border: "none", borderRadius: 8, padding: "7px 14px", cursor: "pointer", fontSize: 13, fontWeight: 600 }}>Resume</button>
                </div>
              ))}
            </div>
          </>
        )}
        {activeTab !== "overview" && (
          <div style={{ textAlign: "center", padding: "5rem 2rem" }}>
            <div style={{ fontSize: 64, marginBottom: 20 }}>
              {activeTab === "courses" ? "🎓" : activeTab === "books" ? "📚" : activeTab === "certificates" ? "🏆" : "👤"}
            </div>
            <h3 style={{ fontSize: "1.5rem", fontWeight: 700, color: COLORS.primary, marginBottom: 8, textTransform: "capitalize" }}>{activeTab}</h3>
            <p style={{ color: COLORS.textMuted }}>Your {activeTab} will appear here.</p>
          </div>
        )}
      </main>
    </div>
  );
};

const CartDrawer = ({ cart, onClose, onRemove }) => {
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  const [coupon, setCoupon] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 1000 }}>
      <div onClick={onClose} style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.4)", backdropFilter: "blur(4px)" }} />
      <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: 420, background: COLORS.white, display: "flex", flexDirection: "column", boxShadow: "-20px 0 60px rgba(0,0,0,0.15)" }}>
        <div style={{ padding: "1.5rem", borderBottom: `1px solid ${COLORS.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h2 style={{ fontSize: 20, fontWeight: 800, color: COLORS.primary }}>🛒 Cart ({cart.length})</h2>
          <button onClick={onClose} style={{ background: "none", border: "none", fontSize: 24, cursor: "pointer", color: COLORS.textMuted }}>×</button>
        </div>
        <div style={{ flex: 1, overflowY: "auto", padding: "1rem 1.5rem" }}>
          {cart.length === 0 ? (
            <div style={{ textAlign: "center", padding: "4rem 0", color: COLORS.textMuted }}>
              <div style={{ fontSize: 48, marginBottom: 12 }}>🛒</div>
              <p>Your cart is empty</p>
            </div>
          ) : cart.map((item, idx) => (
            <div key={idx} style={{ display: "flex", gap: 12, padding: "1rem 0", borderBottom: `1px solid ${COLORS.border}` }}>
              <div style={{ width: 56, height: 56, borderRadius: 10, background: item.cover, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26 }}>{item.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 14, color: COLORS.primary, marginBottom: 4, lineHeight: 1.3 }}>{item.title}</div>
                <div style={{ fontSize: 12, color: COLORS.textMuted }}>{item.author}</div>
                <div style={{ fontSize: 16, fontWeight: 800, color: COLORS.accent, marginTop: 4 }}>${item.price}</div>
              </div>
              <button onClick={() => onRemove(idx)} style={{ background: "none", border: "none", color: COLORS.danger, cursor: "pointer", fontSize: 18, alignSelf: "flex-start" }}>×</button>
            </div>
          ))}
        </div>
        <div style={{ padding: "1.5rem", borderTop: `1px solid ${COLORS.border}` }}>
          <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
            <input value={coupon} onChange={e => setCoupon(e.target.value)} placeholder="Coupon code (WELCOME10)" style={{ flex: 1, border: `1px solid ${COLORS.border}`, borderRadius: 8, padding: "9px 12px", fontSize: 13, outline: "none" }} />
            <button onClick={() => { if (coupon) setCouponApplied(true); }} style={{ background: COLORS.surfaceAlt, border: `1px solid ${COLORS.border}`, borderRadius: 8, padding: "9px 14px", cursor: "pointer", fontWeight: 600, fontSize: 13 }}>Apply</button>
          </div>
          {couponApplied && <div style={{ fontSize: 13, color: COLORS.success, marginBottom: 10 }}>✓ Coupon applied: 10% off!</div>}
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
            <span style={{ color: COLORS.textMuted, fontSize: 14 }}>Subtotal</span>
            <span style={{ fontWeight: 600, fontSize: 14 }}>${total.toFixed(2)}</span>
          </div>
          {couponApplied && <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
            <span style={{ color: COLORS.success, fontSize: 14 }}>Discount (10%)</span>
            <span style={{ color: COLORS.success, fontWeight: 600, fontSize: 14 }}>-${(total * 0.1).toFixed(2)}</span>
          </div>}
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20, paddingTop: 10, borderTop: `1px solid ${COLORS.border}` }}>
            <span style={{ fontWeight: 700, fontSize: 16 }}>Total</span>
            <span style={{ fontWeight: 900, fontSize: 20, color: COLORS.primary }}>${couponApplied ? (total * 0.9).toFixed(2) : total.toFixed(2)}</span>
          </div>
          <button style={{ width: "100%", background: COLORS.accent, color: "white", border: "none", borderRadius: 12, padding: "14px", cursor: "pointer", fontSize: 16, fontWeight: 700 }}>Checkout →</button>
          <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 12 }}>
            {["💳", "PayPal", "Apple Pay", "Google Pay"].map(p => (
              <span key={p} style={{ fontSize: 12, color: COLORS.textMuted, background: COLORS.surfaceAlt, padding: "3px 8px", borderRadius: 6 }}>{p}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const ProductModal = ({ item, onClose, onAddToCart }) => (
  <div style={{ position: "fixed", inset: 0, zIndex: 1000 }}>
    <div onClick={onClose} style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.5)", backdropFilter: "blur(6px)" }} />
    <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", background: "white", borderRadius: 20, overflow: "hidden", width: "min(700px, 90vw)", maxHeight: "85vh", overflowY: "auto" }}>
      <div style={{ height: 200, background: item.cover, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 72, position: "relative" }}>
        {item.icon}
        <button onClick={onClose} style={{ position: "absolute", top: 16, right: 16, background: "rgba(0,0,0,0.3)", border: "none", color: "white", borderRadius: 8, padding: "6px 12px", cursor: "pointer", fontSize: 16 }}>✕ Close</button>
      </div>
      <div style={{ padding: "2rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: COLORS.accent, marginBottom: 6, textTransform: "uppercase" }}>{item.category} · {item.type === "course" ? "VIDEO COURSE" : "EBOOK"}</div>
            <h2 style={{ fontSize: "1.6rem", fontWeight: 900, color: COLORS.primary, lineHeight: 1.2 }}>{item.title}</h2>
            <div style={{ color: COLORS.textMuted, marginTop: 6 }}>by {item.author}</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 32, fontWeight: 900, color: COLORS.primary }}>${item.price}</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 20, marginBottom: 20 }}>
          <div><StarRating rating={item.rating} /></div>
          <div style={{ color: COLORS.textMuted, fontSize: 14 }}>({item.reviews.toLocaleString()} reviews)</div>
          {item.lessons && <div style={{ color: COLORS.textMuted, fontSize: 14 }}>📚 {item.lessons} lessons · ⏱ {item.hours}h</div>}
        </div>
        <p style={{ color: COLORS.textMuted, lineHeight: 1.7, marginBottom: 24 }}>
          This comprehensive resource covers everything you need to master {item.category.toLowerCase()} concepts and apply them in real-world scenarios. Perfect for both beginners and advanced practitioners looking to deepen their expertise.
        </p>
        <div style={{ display: "flex", gap: 12 }}>
          <button onClick={() => { onAddToCart(item); onClose(); }} style={{
            flex: 1, background: COLORS.accent, color: "white", border: "none",
            borderRadius: 12, padding: "14px", cursor: "pointer", fontSize: 16, fontWeight: 700,
          }}>Add to Cart 🛒</button>
          <button style={{ flex: 1, background: COLORS.surfaceAlt, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: "14px", cursor: "pointer", fontSize: 16, fontWeight: 600 }}>Preview Free Sample</button>
        </div>
      </div>
    </div>
  </div>
);

const ChatBot = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([{ role: "bot", text: "👋 Hi! I'm your AI learning assistant. Ask me to recommend books, courses, or answer any questions!" }]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  const send = async () => {
    if (!input.trim() || loading) return;
    const userMsg = input.trim();
    setInput("");
    setMessages(prev => [...prev, { role: "user", text: userMsg }]);
    setLoading(true);
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: "You are an AI learning assistant for LearnAI marketplace — a platform selling AI, ML, bioinformatics, healthcare, programming, and data science books, courses, and research materials. Help users find the right learning resources, answer questions about topics, and provide study guidance. Keep responses concise and helpful. Occasionally mention specific products from categories like AI, ML, healthcare, bioinformatics. Be friendly and encouraging.",
          messages: [{ role: "user", content: userMsg }],
        }),
      });
      const data = await res.json();
      const botReply = data.content?.[0]?.text || "Sorry, I couldn't process that. Try again!";
      setMessages(prev => [...prev, { role: "bot", text: botReply }]);
    } catch {
      setMessages(prev => [...prev, { role: "bot", text: "I'm having trouble connecting right now. Please try again shortly." }]);
    }
    setLoading(false);
  };

  return (
    <>
      <button onClick={() => setOpen(o => !o)} style={{
        position: "fixed", bottom: 28, right: 28, width: 58, height: 58, borderRadius: "50%",
        background: COLORS.accent, color: "white", border: "none", cursor: "pointer",
        fontSize: 24, boxShadow: "0 8px 24px rgba(99,102,241,0.35)", zIndex: 500,
        transition: "all 0.2s", display: "flex", alignItems: "center", justifyContent: "center",
      }}
        onMouseEnter={e => e.currentTarget.style.transform = "scale(1.1)"}
        onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
      >{open ? "✕" : "✦"}</button>

      {open && (
        <div style={{
          position: "fixed", bottom: 98, right: 28, width: 360, height: 480,
          background: COLORS.white, borderRadius: 20, border: `1px solid ${COLORS.border}`,
          boxShadow: "0 20px 60px rgba(0,0,0,0.15)", display: "flex", flexDirection: "column",
          overflow: "hidden", zIndex: 500,
        }}>
          <div style={{ background: "linear-gradient(135deg, #0F172A, #1E1B4B)", padding: "1rem 1.2rem", display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 36, height: 36, borderRadius: "50%", background: COLORS.accent, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>✦</div>
            <div>
              <div style={{ color: "white", fontWeight: 700, fontSize: 14 }}>AI Learning Assistant</div>
              <div style={{ color: "#94A3B8", fontSize: 11 }}>Powered by Claude</div>
            </div>
          </div>
          <div style={{ flex: 1, overflowY: "auto", padding: "1rem" }}>
            {messages.map((m, i) => (
              <div key={i} style={{ display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start", marginBottom: 10 }}>
                <div style={{
                  maxWidth: "80%", background: m.role === "user" ? COLORS.accent : COLORS.surfaceAlt,
                  color: m.role === "user" ? "white" : COLORS.primary,
                  borderRadius: m.role === "user" ? "16px 16px 4px 16px" : "16px 16px 16px 4px",
                  padding: "10px 14px", fontSize: 13, lineHeight: 1.6,
                }}>{m.text}</div>
              </div>
            ))}
            {loading && <div style={{ display: "flex", gap: 4, padding: "8px 14px", background: COLORS.surfaceAlt, borderRadius: 12, width: "fit-content" }}>
              {[0, 1, 2].map(i => <div key={i} style={{ width: 6, height: 6, borderRadius: "50%", background: COLORS.textLight, animation: `pulse 1.2s ${i * 0.2}s infinite` }} />)}
            </div>}
            <div ref={endRef} />
          </div>
          <div style={{ padding: "0.8rem", borderTop: `1px solid ${COLORS.border}`, display: "flex", gap: 8 }}>
            <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && send()} placeholder="Ask about courses, books..." style={{
              flex: 1, border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: "9px 12px",
              fontSize: 13, outline: "none", background: COLORS.surface,
            }} />
            <button onClick={send} disabled={loading} style={{
              background: COLORS.accent, color: "white", border: "none", borderRadius: 10,
              padding: "9px 14px", cursor: "pointer", fontWeight: 700, fontSize: 14,
            }}>→</button>
          </div>
        </div>
      )}
      <style>{`@keyframes pulse { 0%,80%,100%{transform:scale(0.8);opacity:0.5} 40%{transform:scale(1);opacity:1} }`}</style>
    </>
  );
};

export default function App() {
  const [page, setPage] = useState("home");
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  const addToCart = (item) => {
    setCart(prev => [...prev, item]);
  };
  const removeFromCart = (idx) => {
    setCart(prev => prev.filter((_, i) => i !== idx));
  };

  useEffect(() => { window.scrollTo(0, 0); }, [page]);

  return (
    <div style={{ fontFamily: "'Inter', -apple-system, sans-serif", color: COLORS.text, minHeight: "100vh" }}>
      <Nav page={page} setPage={setPage} cartCount={cart.length} setShowCart={setShowCart} />

      {page === "home" && <HomePage onAddToCart={addToCart} setPage={setPage} setSelectedItem={setSelectedItem} />}
      {page === "books" && <CatalogPage type="books" onAddToCart={addToCart} setSelectedItem={setSelectedItem} />}
      {page === "courses" && <CatalogPage type="courses" onAddToCart={addToCart} setSelectedItem={setSelectedItem} />}
      {page === "pricing" && <PricingPage />}
      {page === "blog" && <BlogPage />}
      {page === "dashboard" && <Dashboard cart={cart} />}

      {showCart && <CartDrawer cart={cart} onClose={() => setShowCart(false)} onRemove={removeFromCart} />}
      {selectedItem && <ProductModal item={selectedItem} onClose={() => setSelectedItem(null)} onAddToCart={addToCart} />}
      <ChatBot />
    </div>
  );
}
