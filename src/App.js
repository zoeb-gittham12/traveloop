import { useState, useEffect, useRef } from "react";

// ─── Design tokens ───────────────────────────────────────────────────────────
const colors = {
  cream: "#FFF8F0",
  ink: "#1A1A2E",
  gold: "#F5A623",
  golDark: "#D4891A",
  teal: "#0F7B6C",
  tealLight: "#E8F5F2",
  coral: "#E85D4A",
  purple: "#6C5CE7",
  sky: "#74B9FF",
  card: "#FFFFFF",
  muted: "#6B7280",
  border: "#E5E7EB",
  success: "#10B981",
  warning: "#F59E0B",
  danger: "#EF4444",
};

const style = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@300;400;500;600&display=swap');
  *{box-sizing:border-box;margin:0;padding:0}
  body{font-family:'DM Sans',sans-serif;background:${colors.cream};color:${colors.ink};min-height:100vh}
  ::-webkit-scrollbar{width:6px}::-webkit-scrollbar-track{background:#f1f1f1}::-webkit-scrollbar-thumb{background:#ccc;border-radius:3px}
  .playfair{font-family:'Playfair Display',serif}
  .btn{display:inline-flex;align-items:center;gap:8px;padding:10px 20px;border-radius:10px;border:none;cursor:pointer;font-family:'DM Sans',sans-serif;font-weight:600;font-size:14px;transition:all .2s}
  .btn-primary{background:${colors.gold};color:#fff}
  .btn-primary:hover{background:${colors.golDark};transform:translateY(-1px)}
  .btn-secondary{background:${colors.teal};color:#fff}
  .btn-secondary:hover{background:#0A6459}
  .btn-outline{background:transparent;border:2px solid ${colors.border};color:${colors.ink}}
  .btn-outline:hover{border-color:${colors.gold};color:${colors.gold}}
  .btn-danger{background:${colors.danger};color:#fff}
  .btn-sm{padding:6px 14px;font-size:13px}
  .btn-lg{padding:14px 28px;font-size:16px}
  .card{background:#fff;border-radius:16px;box-shadow:0 2px 12px rgba(0,0,0,.06);border:1px solid ${colors.border}}
  .input{width:100%;padding:10px 14px;border:2px solid ${colors.border};border-radius:10px;font-family:'DM Sans',sans-serif;font-size:14px;outline:none;transition:border .2s;background:#fff}
  .input:focus{border-color:${colors.gold}}
  .label{display:block;font-size:13px;font-weight:600;color:${colors.muted};margin-bottom:6px;text-transform:uppercase;letter-spacing:.5px}
  .badge{display:inline-block;padding:3px 10px;border-radius:99px;font-size:12px;font-weight:600}
  .badge-gold{background:#FEF3C7;color:#92400E}
  .badge-teal{background:${colors.tealLight};color:${colors.teal}}
  .badge-purple{background:#EDE9FE;color:#5B21B6}
  .badge-coral{background:#FEE2E2;color:#991B1B}
  .chip{display:inline-flex;align-items:center;gap:4px;padding:4px 10px;border-radius:99px;font-size:12px;font-weight:500;background:${colors.border};color:${colors.ink};cursor:pointer;transition:all .15s;border:none;font-family:'DM Sans',sans-serif}
  .chip.active{background:${colors.gold};color:#fff}
  .sidebar{width:240px;background:#fff;border-right:1px solid ${colors.border};min-height:100vh;padding:24px 0;display:flex;flex-direction:column;position:fixed;left:0;top:0;z-index:100}
  .main{margin-left:240px;min-height:100vh;padding:32px}
  .nav-item{display:flex;align-items:center;gap:12px;padding:12px 24px;color:${colors.muted};cursor:pointer;font-weight:500;font-size:14px;border-left:3px solid transparent;transition:all .2s;text-decoration:none}
  .nav-item:hover{background:#FFF8F0;color:${colors.gold}}
  .nav-item.active{background:#FFF8F0;color:${colors.gold};border-left-color:${colors.gold}}
  .page-title{font-family:'Playfair Display',serif;font-size:32px;font-weight:900;margin-bottom:4px}
  .section-title{font-family:'Playfair Display',serif;font-size:20px;font-weight:700;margin-bottom:16px}
  .grid-2{display:grid;grid-template-columns:1fr 1fr;gap:20px}
  .grid-3{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
  .grid-4{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
  .flex{display:flex;align-items:center}
  .flex-between{display:flex;align-items:center;justify-content:space-between}
  .gap-8{gap:8px}.gap-12{gap:12px}.gap-16{gap:16px}.gap-20{gap:20px}
  .mb-8{margin-bottom:8px}.mb-12{margin-bottom:12px}.mb-16{margin-bottom:16px}.mb-20{margin-bottom:20px}.mb-24{margin-bottom:24px}.mb-32{margin-bottom:32px}
  .mt-8{margin-top:8px}.mt-12{margin-top:12px}.mt-16{margin-top:16px}.mt-20{margin-top:20px}
  .text-muted{color:${colors.muted};font-size:14px}
  .text-sm{font-size:13px}
  .text-lg{font-size:18px}
  .text-xl{font-size:22px;font-weight:700}
  .text-gold{color:${colors.gold}}
  .text-teal{color:${colors.teal}}
  .text-coral{color:${colors.coral}}
  .fw-600{font-weight:600}
  .w-full{width:100%}
  .stat-card{background:#fff;border-radius:16px;padding:20px;border:1px solid ${colors.border}}
  .trip-card{background:#fff;border-radius:16px;overflow:hidden;border:1px solid ${colors.border};transition:all .2s;cursor:pointer}
  .trip-card:hover{transform:translateY(-3px);box-shadow:0 8px 24px rgba(0,0,0,.1)}
  .trip-cover{height:140px;object-fit:cover;width:100%;background:linear-gradient(135deg,${colors.teal},${colors.purple})}
  .modal-overlay{position:fixed;inset:0;background:rgba(0,0,0,.4);z-index:200;display:flex;align-items:center;justify-content:center;padding:20px}
  .modal{background:#fff;border-radius:20px;padding:32px;max-width:600px;width:100%;max-height:90vh;overflow-y:auto}
  .tag{display:inline-flex;align-items:center;padding:4px 10px;background:#F3F4F6;border-radius:6px;font-size:12px;color:${colors.muted}}
  .timeline-dot{width:12px;height:12px;border-radius:50%;background:${colors.gold};border:2px solid #fff;box-shadow:0 0 0 2px ${colors.gold};flex-shrink:0}
  .activity-block{background:#F9FAFB;border-radius:10px;padding:12px 16px;border-left:3px solid ${colors.gold}}
  .checklist-item{display:flex;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid ${colors.border}}
  .custom-checkbox{width:20px;height:20px;border-radius:6px;border:2px solid ${colors.border};cursor:pointer;flex-shrink:0;display:flex;align-items:center;justify-content:center;transition:all .15s}
  .custom-checkbox.checked{background:${colors.success};border-color:${colors.success};color:#fff}
  .note-card{background:#FFFBEB;border:1px solid #FDE68A;border-radius:12px;padding:16px}
  .search-result{padding:12px 16px;border-radius:10px;border:1px solid ${colors.border};display:flex;align-items:center;gap:12px;cursor:pointer;transition:all .2s;background:#fff}
  .search-result:hover{border-color:${colors.gold};background:#FFF8F0}
  @media(max-width:768px){.sidebar{transform:translateX(-240px)}.main{margin-left:0}.grid-2,.grid-3,.grid-4{grid-template-columns:1fr}}
  .progress-bar{height:8px;background:${colors.border};border-radius:99px;overflow:hidden}
  .progress-fill{height:100%;border-radius:99px;background:linear-gradient(90deg,${colors.teal},${colors.gold});transition:width .3s}
  .loading{display:inline-block;width:16px;height:16px;border:2px solid rgba(255,255,255,.3);border-top-color:#fff;border-radius:50%;animation:spin .6s linear infinite}
  @keyframes spin{to{transform:rotate(360deg)}}
  .fade-in{animation:fadeIn .3s ease}
  @keyframes fadeIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
  .emoji-bg{font-size:40px;margin-bottom:12px}
  select.input{appearance:none;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' fill='none' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%236B7280' stroke-width='1.5' stroke-linecap='round'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 12px center;padding-right:36px}
`;

// ─── Admin config ─────────────────────────────────────────────────────────────
const ADMIN_EMAIL = "admin@traveloop.com"; // change this to your email

// ─── Data ─────────────────────────────────────────────────────────────────────
const CITIES = [
  { id: 1, name: "Paris", country: "France", emoji: "🇫🇷", cost: 150, popularity: 98, desc: "City of light, love, and croissants" },
  { id: 2, name: "Tokyo", country: "Japan", emoji: "🇯🇵", cost: 120, popularity: 96, desc: "Neon modernity meets ancient tradition" },
  { id: 3, name: "New York", country: "USA", emoji: "🇺🇸", cost: 200, popularity: 95, desc: "The city that never sleeps" },
  { id: 4, name: "Barcelona", country: "Spain", emoji: "🇪🇸", cost: 110, popularity: 90, desc: "Gaudí, tapas & Mediterranean vibes" },
  { id: 5, name: "Bali", country: "Indonesia", emoji: "🇮🇩", cost: 60, popularity: 88, desc: "Island of Gods and rice terraces" },
  { id: 6, name: "Rome", country: "Italy", emoji: "🇮🇹", cost: 130, popularity: 92, desc: "Eternal city of history & pasta" },
  { id: 7, name: "Dubai", country: "UAE", emoji: "🇦🇪", cost: 180, popularity: 87, desc: "Futuristic desert luxury" },
  { id: 8, name: "Amsterdam", country: "Netherlands", emoji: "🇳🇱", cost: 140, popularity: 85, desc: "Canals, bikes & Van Gogh" },
  { id: 9, name: "Singapore", country: "Singapore", emoji: "🇸🇬", cost: 160, popularity: 89, desc: "Garden city of Asia" },
  { id: 10, name: "Prague", country: "Czech Republic", emoji: "🇨🇿", cost: 80, popularity: 82, desc: "Fairytale castles in Europe" },
  { id: 11, name: "Kyoto", country: "Japan", emoji: "🇯🇵", cost: 100, popularity: 86, desc: "Ancient temples and geisha culture" },
  { id: 12, name: "Lisbon", country: "Portugal", emoji: "🇵🇹", cost: 90, popularity: 83, desc: "Pastel tiles and Atlantic sunsets" },
];

const ACTIVITIES_DB = {
  Paris: [
    { id: "p1", name: "Eiffel Tower Visit", type: "Sightseeing", cost: 25, duration: "2h", emoji: "🗼" },
    { id: "p2", name: "Louvre Museum", type: "Culture", cost: 17, duration: "3h", emoji: "🏛️" },
    { id: "p3", name: "Seine River Cruise", type: "Adventure", cost: 15, duration: "1.5h", emoji: "🚢" },
    { id: "p4", name: "French Cooking Class", type: "Food", cost: 80, duration: "3h", emoji: "🥐" },
    { id: "p5", name: "Montmartre Walk", type: "Sightseeing", cost: 0, duration: "2h", emoji: "🎨" },
  ],
  Tokyo: [
    { id: "t1", name: "Shibuya Crossing", type: "Sightseeing", cost: 0, duration: "1h", emoji: "🚦" },
    { id: "t2", name: "Tsukiji Fish Market", type: "Food", cost: 30, duration: "2h", emoji: "🍣" },
    { id: "t3", name: "Mount Fuji Day Trip", type: "Adventure", cost: 60, duration: "8h", emoji: "🗻" },
    { id: "t4", name: "Tea Ceremony", type: "Culture", cost: 40, duration: "1.5h", emoji: "🍵" },
    { id: "t5", name: "Akihabara Electronics", type: "Shopping", cost: 0, duration: "3h", emoji: "🎮" },
  ],
  default: [
    { id: "d1", name: "City Walking Tour", type: "Sightseeing", cost: 20, duration: "3h", emoji: "🚶" },
    { id: "d2", name: "Local Food Tour", type: "Food", cost: 45, duration: "2.5h", emoji: "🍽️" },
    { id: "d3", name: "Museum Visit", type: "Culture", cost: 15, duration: "2h", emoji: "🏛️" },
    { id: "d4", name: "Sunset Viewpoint", type: "Sightseeing", cost: 0, duration: "1h", emoji: "🌅" },
    { id: "d5", name: "Bike Rental Tour", type: "Adventure", cost: 25, duration: "4h", emoji: "🚴" },
  ]
};

const PACKING_CATEGORIES = {
  "Clothing": ["T-shirts", "Pants/Jeans", "Underwear", "Socks", "Jacket", "Formal outfit", "Sleepwear", "Shoes", "Sandals"],
  "Documents": ["Passport", "Visa", "Travel Insurance", "Booking Confirmations", "ID Card", "Emergency Contacts"],
  "Electronics": ["Phone Charger", "Power Bank", "Adapter", "Headphones", "Camera", "Laptop"],
  "Toiletries": ["Toothbrush", "Toothpaste", "Shampoo", "Sunscreen", "Medications", "First Aid Kit"],
  "Essentials": ["Cash/Cards", "Water Bottle", "Snacks", "Guidebook", "Locks", "Umbrella"],
};

// ─── Helpers ──────────────────────────────────────────────────────────────────
const fmt = (n) => `$${Number(n).toLocaleString()}`;
const fmtDate = (d) => d ? new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "";
const daysBetween = (a, b) => Math.max(1, Math.ceil((new Date(b) - new Date(a)) / 86400000));
const uid = () => Math.random().toString(36).slice(2, 9);
const coverColors = [
  "linear-gradient(135deg,#0F7B6C,#6C5CE7)",
  "linear-gradient(135deg,#F5A623,#E85D4A)",
  "linear-gradient(135deg,#74B9FF,#0F7B6C)",
  "linear-gradient(135deg,#6C5CE7,#E85D4A)",
  "linear-gradient(135deg,#10B981,#74B9FF)",
];

// ─── AI Helper ────────────────────────────────────────────────────────────────
async function callClaude(prompt, systemPrompt = "") {
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=AIzaSyAIElZxZ00_IMqf-CcrsCCQmzPlpv8sWLc`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: systemPrompt + "\n" + prompt }] }]
      })
    }
  );
  const data = await res.json();
  return data.candidates?.[0]?.content?.parts?.[0]?.text || "";
}

// ─── Components ───────────────────────────────────────────────────────────────
function Icon({ name, size = 16 }) {
  const icons = {
    home: "🏠", trips: "✈️", search: "🔍", budget: "💰", profile: "👤",
    plus: "➕", edit: "✏️", trash: "🗑️", share: "🔗", copy: "📋",
    check: "✓", close: "✕", back: "←", map: "🗺️", calendar: "📅",
    star: "⭐", fire: "🔥", note: "📝", pack: "🎒", admin: "⚙️",
    city: "🏙️", activity: "🎯", ai: "🤖", list: "📋", chart: "📊",
    sun: "☀️", globe: "🌍", heart: "❤️", bell: "🔔", logout: "🚪",
  };
  return <span style={{ fontSize: size }}>{icons[name] || "•"}</span>;
}

function Modal({ open, onClose, title, children, wide }) {
  if (!open) return null;
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal fade-in" style={{ maxWidth: wide ? 800 : 600 }} onClick={e => e.stopPropagation()}>
        <div className="flex-between mb-20">
          <h2 className="playfair" style={{ fontSize: 22 }}>{title}</h2>
          <button className="btn btn-outline btn-sm" onClick={onClose}>✕</button>
        </div>
        {children}
      </div>
    </div>
  );
}

function EmptyState({ emoji, title, subtitle, action }) {
  return (
    <div style={{ textAlign: "center", padding: "60px 20px" }}>
      <div style={{ fontSize: 56, marginBottom: 16 }}>{emoji}</div>
      <h3 className="playfair" style={{ fontSize: 22, marginBottom: 8 }}>{title}</h3>
      <p className="text-muted mb-20">{subtitle}</p>
      {action}
    </div>
  );
}

// ─── Screens ──────────────────────────────────────────────────────────────────

// 1. Auth Screen
function AuthScreen({ onLogin }) {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handle = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    if (!form.email || !form.password) { setError("Please fill in all fields"); return; }
    if (mode === "signup" && !form.name) { setError("Name is required"); return; }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      const isAdmin = form.email.toLowerCase() === ADMIN_EMAIL.toLowerCase();
      onLogin({ name: form.name || form.email.split("@")[0], email: form.email, isAdmin });
    }, 900);
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", background: colors.cream }}>
      {/* Left panel */}
      <div style={{ flex: 1, background: `linear-gradient(145deg, ${colors.teal}, ${colors.ink})`, padding: "60px", display: "flex", flexDirection: "column", justifyContent: "center", color: "#fff" }}>
        <div style={{ marginBottom: 48 }}>
          <div style={{ fontSize: 36, marginBottom: 8 }}>✈️</div>
          <h1 className="playfair" style={{ fontSize: 48, lineHeight: 1.1, marginBottom: 16 }}>Travel<span style={{ color: colors.gold }}>oop</span></h1>
          <p style={{ fontSize: 18, opacity: 0.8, lineHeight: 1.6 }}>Plan your perfect multi-city adventure with ease.</p>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {["🗺️ Build multi-city itineraries", "💰 Track your travel budget", "🌍 Discover top destinations", "👥 Share trips with friends"].map(f => (
            <div key={f} style={{ display: "flex", alignItems: "center", gap: 12, opacity: 0.9 }}>
              <span style={{ fontSize: 20 }}>{f.slice(0, 2)}</span>
              <span>{f.slice(3)}</span>
            </div>
          ))}
        </div>
      </div>
      {/* Right panel */}
      <div style={{ width: 480, display: "flex", alignItems: "center", justifyContent: "center", padding: 48 }}>
        <div style={{ width: "100%" }}>
          <h2 className="playfair" style={{ fontSize: 32, marginBottom: 8 }}>{mode === "login" ? "Welcome back" : "Get started"}</h2>
          <p className="text-muted mb-32">{mode === "login" ? "Sign in to your Traveloop account" : "Create your free account"}</p>

          <form onSubmit={submit}>
            {mode === "signup" && (
              <div className="mb-16">
                <label className="label">Full Name</label>
                <input className="input" name="name" value={form.name} onChange={handle} placeholder="Jane Doe" />
              </div>
            )}
            <div className="mb-16">
              <label className="label">Email</label>
              <input className="input" name="email" type="email" value={form.email} onChange={handle} placeholder="jane@example.com" />
            </div>
            <div className="mb-8">
              <label className="label">Password</label>
              <input className="input" name="password" type="password" value={form.password} onChange={handle} placeholder="••••••••" />
            </div>
            {mode === "login" && <div className="mb-24"><a href="#" style={{ fontSize: 13, color: colors.gold }}>Forgot password?</a></div>}
            {error && <div style={{ color: colors.danger, fontSize: 13, marginBottom: 16 }}>⚠️ {error}</div>}
            <button type="submit" className="btn btn-primary btn-lg w-full" style={{ justifyContent: "center", marginBottom: 16 }}>
              {loading ? <span className="loading" /> : (mode === "login" ? "Sign In" : "Create Account")}
            </button>
          </form>
          
          <p style={{ textAlign: "center", fontSize: 14, color: colors.muted }}>
            {mode === "login" ? "Don't have an account?" : "Already have an account?"}{" "}
            <a href="#" style={{ color: colors.gold, fontWeight: 600 }} onClick={() => { setMode(m => m === "login" ? "signup" : "login"); setError(""); }}>
              {mode === "login" ? "Sign up" : "Sign in"}
            </a>
          </p>

          <div style={{ marginTop: 32, padding: "12px 16px", background: colors.tealLight, borderRadius: 10, fontSize: 13, color: colors.teal }}>
            💡 <b>Demo:</b> Any email/password works to log in!<br />
            <span style={{ color: colors.purple }}>🔐 <b>Admin login:</b> use <b>admin@traveloop.com</b></span>
          </div>
        </div>
      </div>
    </div>
  );
}

// 2. Dashboard
function Dashboard({ user, trips, onNav, onCreateTrip }) {
  const totalBudget = trips.reduce((s, t) => s + (t.budget || 0), 0);
  const upcoming = trips.filter(t => t.startDate && new Date(t.startDate) > new Date()).length;
  const totalCities = trips.reduce((s, t) => s + (t.stops || []).length, 0);

  const recommended = CITIES.sort((a, b) => b.popularity - a.popularity).slice(0, 6);

  return (
    <div className="fade-in">
      {/* Hero */}
      <div style={{ background: `linear-gradient(135deg, ${colors.teal}, ${colors.ink})`, borderRadius: 20, padding: "40px", marginBottom: 32, color: "#fff", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", right: 40, top: 20, fontSize: 80, opacity: 0.15 }}>✈️</div>
        <p style={{ opacity: 0.7, marginBottom: 8 }}>Good day,</p>
        <h1 className="playfair" style={{ fontSize: 36, marginBottom: 12 }}>Welcome, {user.name}! 🌍</h1>
        <p style={{ opacity: 0.8, marginBottom: 24 }}>Ready to plan your next adventure?</p>
        <button className="btn btn-primary btn-lg" onClick={onCreateTrip}>✈️ Plan New Trip</button>
      </div>

      {/* Stats */}
      <div className="grid-4 mb-32">
        {[
          { label: "Total Trips", val: trips.length, emoji: "✈️", color: colors.gold },
          { label: "Upcoming", val: upcoming, emoji: "📅", color: colors.teal },
          { label: "Cities Planned", val: totalCities, emoji: "🏙️", color: colors.purple },
          { label: "Budget Allocated", val: fmt(totalBudget), emoji: "💰", color: colors.coral },
        ].map(s => (
          <div key={s.label} className="stat-card">
            <div style={{ fontSize: 32, marginBottom: 8 }}>{s.emoji}</div>
            <div style={{ fontSize: 28, fontWeight: 800, color: s.color, marginBottom: 4 }}>{s.val}</div>
            <div className="text-muted text-sm">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Recent Trips */}
      <div className="flex-between mb-16">
        <h2 className="section-title" style={{ margin: 0 }}>Recent Trips</h2>
        <button className="btn btn-outline btn-sm" onClick={() => onNav("trips")}>View All</button>
      </div>
      {trips.length === 0 ? (
        <EmptyState emoji="🗺️" title="No trips yet" subtitle="Start planning your first adventure!" action={<button className="btn btn-primary" onClick={onCreateTrip}>Create Trip</button>} />
      ) : (
        <div className="grid-3 mb-32">
          {trips.slice(-3).map(trip => <TripCard key={trip.id} trip={trip} onClick={() => onNav("itinerary", trip)} />)}
        </div>
      )}

      {/* Recommended Destinations */}
      <h2 className="section-title">🔥 Popular Destinations</h2>
      <div className="grid-3">
        {recommended.map(city => (
          <div key={city.id} className="card" style={{ padding: 16, display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ fontSize: 36 }}>{city.emoji}</div>
            <div style={{ flex: 1 }}>
              <div className="fw-600">{city.name}</div>
              <div className="text-muted text-sm">{city.country}</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ color: colors.gold, fontWeight: 700 }}>{fmt(city.cost)}<span className="text-muted" style={{ fontSize: 11 }}>/day</span></div>
              <div style={{ fontSize: 11, color: colors.muted }}>⭐ {city.popularity}%</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Trip Card
function TripCard({ trip, onClick, onEdit, onDelete }) {
  const days = trip.startDate && trip.endDate ? daysBetween(trip.startDate, trip.endDate) : 0;
  const colorIdx = parseInt(trip.id, 36) % coverColors.length;

  return (
    <div className="trip-card" onClick={onClick}>
      <div style={{ height: 140, background: coverColors[colorIdx], display: "flex", alignItems: "center", justifyContent: "center" }}>
        <span style={{ fontSize: 56 }}>✈️</span>
      </div>
      <div style={{ padding: 16 }}>
        <div className="flex-between mb-8">
          <h3 style={{ fontWeight: 700, fontSize: 16 }}>{trip.name}</h3>
          <span className="badge badge-gold">{(trip.stops || []).length} cities</span>
        </div>
        <div className="text-muted text-sm mb-12">
          {trip.startDate ? `${fmtDate(trip.startDate)} — ${fmtDate(trip.endDate)}` : "Dates not set"} {days > 0 && `· ${days}d`}
        </div>
        {trip.budget > 0 && <div style={{ fontSize: 13, color: colors.teal, fontWeight: 600 }}>💰 Budget: {fmt(trip.budget)}</div>}
        {(onEdit || onDelete) && (
          <div className="flex gap-8 mt-12" onClick={e => e.stopPropagation()}>
            {onEdit && <button className="btn btn-outline btn-sm" onClick={onEdit}>✏️ Edit</button>}
            {onDelete && <button className="btn btn-danger btn-sm" onClick={onDelete}>🗑️</button>}
          </div>
        )}
      </div>
    </div>
  );
}

// 3/4. Create & My Trips
function TripsScreen({ trips, onCreateTrip, onEditTrip, onDeleteTrip, onViewTrip }) {
  const [showCreate, setShowCreate] = useState(false);
  const [editTrip, setEditTrip] = useState(null);
  const [form, setForm] = useState({ name: "", startDate: "", endDate: "", description: "", budget: "" });

  const openCreate = () => { setForm({ name: "", startDate: "", endDate: "", description: "", budget: "" }); setEditTrip(null); setShowCreate(true); };
  const openEdit = (trip) => { setForm({ name: trip.name, startDate: trip.startDate || "", endDate: trip.endDate || "", description: trip.description || "", budget: trip.budget || "" }); setEditTrip(trip); setShowCreate(true); };

  const save = () => {
    if (!form.name) return;
    if (editTrip) onEditTrip({ ...editTrip, ...form });
    else onCreateTrip({ ...form, id: uid(), stops: [], notes: [], checklist: {}, activities: {} });
    setShowCreate(false);
  };

  return (
    <div className="fade-in">
      <div className="flex-between mb-24">
        <div>
          <h1 className="page-title">My Trips</h1>
          <p className="text-muted">Manage all your travel plans</p>
        </div>
        <button className="btn btn-primary" onClick={openCreate}>✈️ New Trip</button>
      </div>

      {trips.length === 0 ? (
        <EmptyState emoji="🌍" title="No trips yet" subtitle="Create your first trip to get started!" action={<button className="btn btn-primary" onClick={openCreate}>Create Trip</button>} />
      ) : (
        <div className="grid-3">
          {trips.map(trip => (
            <TripCard key={trip.id} trip={trip} onClick={() => onViewTrip(trip)}
              onEdit={() => openEdit(trip)} onDelete={() => onDeleteTrip(trip.id)} />
          ))}
        </div>
      )}

      <Modal open={showCreate} onClose={() => setShowCreate(false)} title={editTrip ? "Edit Trip" : "Create New Trip"}>
        <div className="mb-16">
          <label className="label">Trip Name *</label>
          <input className="input" placeholder="European Summer 2025" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
        </div>
        <div className="grid-2 mb-16">
          <div>
            <label className="label">Start Date</label>
            <input className="input" type="date" value={form.startDate} onChange={e => setForm(f => ({ ...f, startDate: e.target.value }))} />
          </div>
          <div>
            <label className="label">End Date</label>
            <input className="input" type="date" value={form.endDate} onChange={e => setForm(f => ({ ...f, endDate: e.target.value }))} />
          </div>
        </div>
        <div className="mb-16">
          <label className="label">Budget (USD)</label>
          <input className="input" type="number" placeholder="2000" value={form.budget} onChange={e => setForm(f => ({ ...f, budget: e.target.value }))} />
        </div>
        <div className="mb-24">
          <label className="label">Description</label>
          <textarea className="input" rows={3} placeholder="What's this trip about?" value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} />
        </div>
        <div className="flex gap-12">
          <button className="btn btn-primary" onClick={save}>💾 Save Trip</button>
          <button className="btn btn-outline" onClick={() => setShowCreate(false)}>Cancel</button>
        </div>
      </Modal>
    </div>
  );
}

// 5/6. Itinerary Builder + View
function ItineraryScreen({ trip, onUpdate, onBack }) {
  const [view, setView] = useState("builder"); // builder | view
  const [showCitySearch, setShowCitySearch] = useState(false);
  const [showActivitySearch, setShowActivitySearch] = useState(null); // stop id
  const [aiLoading, setAiLoading] = useState(false);
  const [aiSuggestion, setAiSuggestion] = useState("");
  const [showAi, setShowAi] = useState(false);

  const stops = trip.stops || [];

  const addStop = (city) => {
    const stop = { id: uid(), cityId: city.id, city: city.name, country: city.country, emoji: city.emoji, days: 3, activities: [] };
    onUpdate({ ...trip, stops: [...stops, stop] });
    setShowCitySearch(false);
  };

  const removeStop = (sid) => onUpdate({ ...trip, stops: stops.filter(s => s.id !== sid) });

  const updateStop = (sid, data) => onUpdate({ ...trip, stops: stops.map(s => s.id === sid ? { ...s, ...data } : s) });

  const addActivity = (sid, act) => {
    const stop = stops.find(s => s.id === sid);
    if (stop && !(stop.activities || []).find(a => a.id === act.id)) {
      updateStop(sid, { activities: [...(stop.activities || []), act] });
    }
    setShowActivitySearch(null);
  };

  const removeActivity = (sid, aid) => {
    const stop = stops.find(s => s.id === sid);
    updateStop(sid, { activities: (stop.activities || []).filter(a => a.id !== aid) });
  };

  const getAiSuggestions = async () => {
    setAiLoading(true);
    setShowAi(true);
    const cities = stops.map(s => s.city).join(", ");
    const text = await callClaude(
      `Give me 3 short, practical travel tips for a trip to: ${cities || "various cities"}. Format as a numbered list.`,
      "You are a concise travel advisor. Give practical, actionable tips. Keep each tip under 30 words."
    );
    setAiSuggestion(text);
    setAiLoading(false);
  };

  const totalCost = stops.reduce((s, stop) => {
    const acts = (stop.activities || []).reduce((a, act) => a + (act.cost || 0), 0);
    const city = CITIES.find(c => c.id === stop.cityId);
    return s + acts + (city ? city.cost * stop.days : 0);
  }, 0);

  return (
    <div className="fade-in">
      <div className="flex-between mb-24">
        <div className="flex gap-12">
          <button className="btn btn-outline btn-sm" onClick={onBack}>← Back</button>
          <div>
            <h1 className="page-title">{trip.name}</h1>
            <p className="text-muted">{stops.length} stops · Est. {fmt(totalCost)}</p>
          </div>
        </div>
        <div className="flex gap-12">
          <button className="btn btn-outline btn-sm" onClick={getAiSuggestions}>🤖 AI Tips</button>
          <button className={`btn btn-sm ${view === "builder" ? "btn-primary" : "btn-outline"}`} onClick={() => setView("builder")}>🔧 Builder</button>
          <button className={`btn btn-sm ${view === "view" ? "btn-primary" : "btn-outline"}`} onClick={() => setView("view")}>👁 View</button>
        </div>
      </div>

      {/* AI Tips */}
      {showAi && (
        <div className="card mb-24" style={{ padding: 20, borderLeft: `4px solid ${colors.purple}` }}>
          <div className="flex-between mb-12">
            <div className="fw-600">🤖 AI Travel Tips</div>
            <button className="btn btn-outline btn-sm" onClick={() => setShowAi(false)}>✕</button>
          </div>
          {aiLoading ? <div className="text-muted">Generating tips... <span className="loading" style={{ borderColor: colors.purple + "44", borderTopColor: colors.purple }} /></div>
            : <div style={{ whiteSpace: "pre-line", lineHeight: 1.7 }}>{aiSuggestion}</div>}
        </div>
      )}

      {view === "builder" ? (
        <>
          {stops.length === 0 ? (
            <EmptyState emoji="🗺️" title="Add your first stop" subtitle="Search for cities to build your itinerary" action={<button className="btn btn-primary" onClick={() => setShowCitySearch(true)}>🏙️ Add City</button>} />
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              {stops.map((stop, i) => (
                <div key={stop.id} className="card" style={{ padding: 24 }}>
                  <div className="flex-between mb-16">
                    <div className="flex gap-12">
                      <span style={{ fontSize: 32 }}>{stop.emoji}</span>
                      <div>
                        <h3 style={{ fontWeight: 700, fontSize: 18 }}>Stop {i + 1}: {stop.city}</h3>
                        <p className="text-muted text-sm">{stop.country}</p>
                      </div>
                    </div>
                    <div className="flex gap-12">
                      <div className="flex gap-8" style={{ alignItems: "center" }}>
                        <label className="text-sm text-muted">Days:</label>
                        <input type="number" min={1} max={30} value={stop.days} onChange={e => updateStop(stop.id, { days: +e.target.value })}
                          style={{ width: 60, padding: "6px 10px", border: `2px solid ${colors.border}`, borderRadius: 8, fontFamily: "DM Sans", fontSize: 14 }} />
                      </div>
                      <button className="btn btn-danger btn-sm" onClick={() => removeStop(stop.id)}>🗑️</button>
                    </div>
                  </div>

                  {/* Activities */}
                  <div>
                    <div className="flex-between mb-12">
                      <div className="text-sm fw-600" style={{ color: colors.muted }}>ACTIVITIES ({(stop.activities || []).length})</div>
                      <button className="btn btn-outline btn-sm" onClick={() => setShowActivitySearch(stop.id)}>+ Add Activity</button>
                    </div>
                    {(stop.activities || []).length === 0 ? (
                      <div style={{ padding: "12px 0", color: colors.muted, fontSize: 13 }}>No activities added yet. Click "Add Activity" to explore options.</div>
                    ) : (
                      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                        {(stop.activities || []).map(act => (
                          <div key={act.id} className="activity-block flex-between">
                            <div className="flex gap-12">
                              <span style={{ fontSize: 20 }}>{act.emoji}</span>
                              <div>
                                <div className="fw-600">{act.name}</div>
                                <div className="text-sm text-muted">{act.type} · {act.duration}</div>
                              </div>
                            </div>
                            <div className="flex gap-12">
                              <span style={{ fontWeight: 700, color: colors.teal }}>{act.cost === 0 ? "Free" : fmt(act.cost)}</span>
                              <button className="btn btn-outline btn-sm" onClick={() => removeActivity(stop.id, act.id)}>✕</button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
          <div className="mt-20">
            <button className="btn btn-secondary" onClick={() => setShowCitySearch(true)}>🏙️ Add Another Stop</button>
          </div>
        </>
      ) : (
        // View mode
        <ItineraryView trip={trip} />
      )}

      {/* City Search Modal */}
      <Modal open={showCitySearch} onClose={() => setShowCitySearch(false)} title="🏙️ Search Cities">
        <CitySearch onAdd={addStop} existingIds={stops.map(s => s.cityId)} />
      </Modal>

      {/* Activity Search Modal */}
      <Modal open={!!showActivitySearch} onClose={() => setShowActivitySearch(null)} title="🎯 Browse Activities">
        {showActivitySearch && (() => {
          const stop = stops.find(s => s.id === showActivitySearch);
          const acts = ACTIVITIES_DB[stop?.city] || ACTIVITIES_DB.default;
          return <ActivitySearch activities={acts} onAdd={(a) => addActivity(showActivitySearch, a)} added={(stop?.activities || []).map(a => a.id)} />;
        })()}
      </Modal>
    </div>
  );
}

function ItineraryView({ trip }) {
  const stops = trip.stops || [];
  let dayCounter = 1;

  return (
    <div>
      {/* Summary */}
      <div className="card mb-24" style={{ padding: 20, background: colors.tealLight }}>
        <div className="grid-4">
          <div><div className="text-muted text-sm">Total Stops</div><div className="text-xl text-teal">{stops.length}</div></div>
          <div><div className="text-muted text-sm">Total Days</div><div className="text-xl text-teal">{stops.reduce((s, stop) => s + stop.days, 0)}</div></div>
          <div><div className="text-muted text-sm">Activities</div><div className="text-xl text-teal">{stops.reduce((s, stop) => s + (stop.activities || []).length, 0)}</div></div>
          <div><div className="text-muted text-sm">Est. Cost</div><div className="text-xl" style={{ color: colors.gold }}>{fmt(stops.reduce((s, stop) => { const c = CITIES.find(c => c.id === stop.cityId); return s + (stop.activities || []).reduce((a, act) => a + act.cost, 0) + (c ? c.cost * stop.days : 0); }, 0))}</div></div>
        </div>
      </div>

      {stops.map((stop, i) => {
        const startDay = dayCounter;
        dayCounter += stop.days;
        return (
          <div key={stop.id} style={{ display: "flex", gap: 24, marginBottom: 32 }}>
            {/* Timeline */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 0 }}>
              <div className="timeline-dot" />
              {i < stops.length - 1 && <div style={{ width: 2, flex: 1, background: colors.border, minHeight: 60 }} />}
            </div>
            <div style={{ flex: 1 }}>
              <div className="flex gap-12 mb-12">
                <span style={{ fontSize: 28 }}>{stop.emoji}</span>
                <div>
                  <h3 style={{ fontWeight: 700, fontSize: 18 }}>{stop.city}</h3>
                  <p className="text-muted text-sm">Days {startDay}–{startDay + stop.days - 1} · {stop.days} nights</p>
                </div>
              </div>
              {(stop.activities || []).length > 0 && (
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {(stop.activities || []).map(act => (
                    <div key={act.id} className="activity-block flex-between">
                      <div className="flex gap-12">
                        <span>{act.emoji}</span>
                        <div><div className="fw-600">{act.name}</div><div className="text-sm text-muted">{act.type} · {act.duration}</div></div>
                      </div>
                      <span style={{ fontWeight: 700, color: colors.teal }}>{act.cost === 0 ? "Free" : fmt(act.cost)}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        );
      })}

      {stops.length === 0 && <EmptyState emoji="📍" title="No stops yet" subtitle="Switch to Builder view to add cities" />}
    </div>
  );
}

// 7. City Search
function CitySearch({ onAdd, existingIds = [] }) {
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState("All");
  const countries = ["All", ...new Set(CITIES.map(c => c.country))];
  const filtered = CITIES.filter(c =>
    (filter === "All" || c.country === filter) &&
    (c.name.toLowerCase().includes(q.toLowerCase()) || c.country.toLowerCase().includes(q.toLowerCase()))
  );
  return (
    <div>
      <input className="input mb-12" placeholder="🔍 Search cities..." value={q} onChange={e => setQ(e.target.value)} />
      <div className="flex gap-8 mb-16" style={{ flexWrap: "wrap" }}>
        {countries.map(c => <button key={c} className={`chip ${filter === c ? "active" : ""}`} onClick={() => setFilter(c)}>{c}</button>)}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10, maxHeight: 360, overflowY: "auto" }}>
        {filtered.map(city => (
          <div key={city.id} className="search-result flex-between">
            <div className="flex gap-12">
              <span style={{ fontSize: 28 }}>{city.emoji}</span>
              <div>
                <div className="fw-600">{city.name}</div>
                <div className="text-sm text-muted">{city.country} · {fmt(city.cost)}/day</div>
                <div className="text-sm text-muted" style={{ marginTop: 2 }}>{city.desc}</div>
              </div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ marginBottom: 8 }}><span className="badge badge-teal">⭐ {city.popularity}%</span></div>
              {existingIds.includes(city.id) ?
                <span className="badge" style={{ background: "#F3F4F6", color: colors.muted }}>Added</span> :
                <button className="btn btn-primary btn-sm" onClick={() => onAdd(city)}>+ Add</button>
              }
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// 8. Activity Search
function ActivitySearch({ activities, onAdd, added = [] }) {
  const [filter, setFilter] = useState("All");
  const types = ["All", ...new Set(activities.map(a => a.type))];
  const filtered = activities.filter(a => filter === "All" || a.type === filter);
  return (
    <div>
      <div className="flex gap-8 mb-16" style={{ flexWrap: "wrap" }}>
        {types.map(t => <button key={t} className={`chip ${filter === t ? "active" : ""}`} onClick={() => setFilter(t)}>{t}</button>)}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {filtered.map(act => (
          <div key={act.id} className="search-result flex-between">
            <div className="flex gap-12">
              <span style={{ fontSize: 28 }}>{act.emoji}</span>
              <div>
                <div className="fw-600">{act.name}</div>
                <div className="text-sm text-muted">{act.type} · {act.duration} · {act.cost === 0 ? "Free" : fmt(act.cost)}</div>
              </div>
            </div>
            {added.includes(act.id) ?
              <span className="badge" style={{ background: "#F3F4F6", color: colors.muted }}>Added</span> :
              <button className="btn btn-primary btn-sm" onClick={() => onAdd(act)}>+ Add</button>
            }
          </div>
        ))}
      </div>
    </div>
  );
}

// 9. Budget Screen
function BudgetScreen({ trips }) {
  const [selectedTrip, setSelectedTrip] = useState(trips[0] || null);

  useEffect(() => { if (!selectedTrip && trips[0]) setSelectedTrip(trips[0]); }, [trips]);

  if (trips.length === 0) return <EmptyState emoji="💰" title="No trips yet" subtitle="Create a trip to see budget breakdown" />;

  const trip = selectedTrip || trips[0];
  const stops = trip?.stops || [];
  const budget = parseFloat(trip?.budget) || 0;

  const breakdown = stops.reduce((acc, stop) => {
    const city = CITIES.find(c => c.id === stop.cityId);
    const acts = (stop.activities || []).reduce((s, a) => s + a.cost, 0);
    const stay = city ? city.cost * 0.6 * stop.days : 0;
    const food = city ? city.cost * 0.25 * stop.days : 0;
    const transport = city ? city.cost * 0.15 * stop.days : 0;
    acc.activities += acts;
    acc.accommodation += stay;
    acc.food += food;
    acc.transport += transport;
    return acc;
  }, { activities: 0, accommodation: 0, food: 0, transport: 0 });

  const total = Object.values(breakdown).reduce((s, v) => s + v, 0);
  const over = budget > 0 && total > budget;
  const pct = budget > 0 ? Math.min(100, (total / budget) * 100) : 0;

  const cats = [
    { label: "🏨 Accommodation", value: breakdown.accommodation, color: colors.teal },
    { label: "🍽️ Food & Meals", value: breakdown.food, color: colors.gold },
    { label: "🎯 Activities", value: breakdown.activities, color: colors.purple },
    { label: "🚗 Transport", value: breakdown.transport, color: colors.coral },
  ];

  return (
    <div className="fade-in">
      <h1 className="page-title mb-8">Budget & Costs</h1>
      <p className="text-muted mb-24">Track your estimated travel expenses</p>

      {/* Trip selector */}
      <div className="mb-24">
        <label className="label">Select Trip</label>
        <select className="input" style={{ maxWidth: 320 }} value={trip?.id || ""} onChange={e => setSelectedTrip(trips.find(t => t.id === e.target.value))}>
          {trips.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
        </select>
      </div>

      {/* Overview */}
      <div className="grid-3 mb-24">
        <div className="stat-card">
          <div className="text-muted text-sm mb-8">Total Budget</div>
          <div style={{ fontSize: 28, fontWeight: 800, color: colors.teal }}>{budget > 0 ? fmt(budget) : "Not set"}</div>
        </div>
        <div className="stat-card">
          <div className="text-muted text-sm mb-8">Estimated Spend</div>
          <div style={{ fontSize: 28, fontWeight: 800, color: over ? colors.danger : colors.gold }}>{fmt(total)}</div>
        </div>
        <div className="stat-card">
          <div className="text-muted text-sm mb-8">{over ? "⚠️ Over Budget" : "Remaining"}</div>
          <div style={{ fontSize: 28, fontWeight: 800, color: over ? colors.danger : colors.success }}>{over ? "-" + fmt(total - budget) : fmt(Math.max(0, budget - total))}</div>
        </div>
      </div>

      {budget > 0 && (
        <div className="card mb-24" style={{ padding: 20 }}>
          <div className="flex-between mb-8">
            <span className="fw-600">Budget Used</span>
            <span className="fw-600" style={{ color: over ? colors.danger : colors.teal }}>{pct.toFixed(0)}%</span>
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${pct}%`, background: over ? colors.danger : undefined }} />
          </div>
          {over && <div style={{ marginTop: 8, color: colors.danger, fontSize: 13 }}>⚠️ You're {fmt(total - budget)} over budget!</div>}
        </div>
      )}

      {/* Category breakdown */}
      <h2 className="section-title">Cost Breakdown</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 32 }}>
        {cats.map(cat => {
          const pctCat = total > 0 ? (cat.value / total * 100) : 0;
          return (
            <div key={cat.label} className="card" style={{ padding: 16 }}>
              <div className="flex-between mb-8">
                <span className="fw-600">{cat.label}</span>
                <span className="fw-600" style={{ color: cat.color }}>{fmt(cat.value)}</span>
              </div>
              <div className="progress-bar">
                <div style={{ height: "100%", borderRadius: 99, background: cat.color, width: `${pctCat}%`, transition: "width .3s" }} />
              </div>
              <div className="text-sm text-muted mt-8">{pctCat.toFixed(0)}% of total</div>
            </div>
          );
        })}
      </div>

      {/* Per stop */}
      {stops.length > 0 && (
        <>
          <h2 className="section-title">Cost by City</h2>
          <div className="grid-3">
            {stops.map(stop => {
              const city = CITIES.find(c => c.id === stop.cityId);
              const acts = (stop.activities || []).reduce((s, a) => s + a.cost, 0);
              const base = city ? city.cost * stop.days : 0;
              return (
                <div key={stop.id} className="card" style={{ padding: 16 }}>
                  <div className="flex gap-12 mb-12">
                    <span style={{ fontSize: 28 }}>{stop.emoji}</span>
                    <div><div className="fw-600">{stop.city}</div><div className="text-muted text-sm">{stop.days} days</div></div>
                  </div>
                  <div style={{ fontSize: 22, fontWeight: 800, color: colors.gold }}>{fmt(base + acts)}</div>
                  <div className="text-sm text-muted">Base: {fmt(base)} + Activities: {fmt(acts)}</div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

// 10. Packing Checklist
function PackingScreen({ trips, onUpdateTrip }) {
  const [selectedTrip, setSelectedTrip] = useState(trips[0] || null);
  const [newItem, setNewItem] = useState("");
  const [newCat, setNewCat] = useState("Essentials");

  useEffect(() => { if (!selectedTrip && trips[0]) setSelectedTrip(trips[0]); }, [trips]);

  const trip = selectedTrip;
  const checklist = trip?.checklist || {};

  const initChecklist = () => {
    const cl = {};
    Object.entries(PACKING_CATEGORIES).forEach(([cat, items]) => {
      cl[cat] = items.map(item => ({ id: uid(), name: item, packed: false }));
    });
    const updated = { ...trip, checklist: cl };
    setSelectedTrip(updated);
    onUpdateTrip(updated);
  };

  const toggle = (cat, id) => {
    const cl = { ...checklist, [cat]: checklist[cat].map(i => i.id === id ? { ...i, packed: !i.packed } : i) };
    const updated = { ...trip, checklist: cl };
    setSelectedTrip(updated);
    onUpdateTrip(updated);
  };

  const addItem = () => {
    if (!newItem.trim()) return;
    const cl = { ...checklist, [newCat]: [...(checklist[newCat] || []), { id: uid(), name: newItem, packed: false }] };
    const updated = { ...trip, checklist: cl };
    setSelectedTrip(updated);
    onUpdateTrip(updated);
    setNewItem("");
  };

  const removeItem = (cat, id) => {
    const cl = { ...checklist, [cat]: checklist[cat].filter(i => i.id !== id) };
    const updated = { ...trip, checklist: cl };
    setSelectedTrip(updated);
    onUpdateTrip(updated);
  };

  const resetAll = () => {
    const cl = {};
    Object.entries(checklist).forEach(([cat, items]) => {
      cl[cat] = items.map(i => ({ ...i, packed: false }));
    });
    const updated = { ...trip, checklist: cl };
    setSelectedTrip(updated);
    onUpdateTrip(updated);
  };

  const totalItems = Object.values(checklist).reduce((s, arr) => s + arr.length, 0);
  const packedItems = Object.values(checklist).reduce((s, arr) => s + arr.filter(i => i.packed).length, 0);
  const hasItems = totalItems > 0;

  if (trips.length === 0) return <EmptyState emoji="🎒" title="No trips yet" subtitle="Create a trip to start your packing list" />;

  return (
    <div className="fade-in">
      <h1 className="page-title mb-8">Packing Checklist</h1>
      <p className="text-muted mb-24">Never forget anything important</p>

      <div className="flex-between mb-24" style={{ flexWrap: "wrap", gap: 12 }}>
        <select className="input" style={{ maxWidth: 280 }} value={trip?.id || ""} onChange={e => {
          const t = trips.find(t => t.id === e.target.value);
          setSelectedTrip(t);
        }}>
          {trips.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
        </select>
        <div className="flex gap-12">
          {hasItems && <button className="btn btn-outline btn-sm" onClick={resetAll}>🔄 Reset All</button>}
          {!hasItems && <button className="btn btn-primary" onClick={initChecklist}>🎒 Load Default List</button>}
        </div>
      </div>

      {hasItems && (
        <>
          <div className="card mb-24" style={{ padding: 16 }}>
            <div className="flex-between mb-8">
              <span className="fw-600">Packed: {packedItems}/{totalItems}</span>
              <span className="fw-600" style={{ color: packedItems === totalItems ? colors.success : colors.gold }}>{((packedItems / totalItems) * 100).toFixed(0)}%</span>
            </div>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${(packedItems / totalItems) * 100}%`, background: packedItems === totalItems ? colors.success : undefined }} />
            </div>
          </div>

          {Object.entries(checklist).map(([cat, items]) => (
            <div key={cat} className="card mb-16" style={{ padding: 20 }}>
              <div className="flex-between mb-12">
                <h3 style={{ fontWeight: 700 }}>{cat} <span className="badge badge-gold" style={{ marginLeft: 8 }}>{items.filter(i => i.packed).length}/{items.length}</span></h3>
              </div>
              {items.map(item => (
                <div key={item.id} className="checklist-item">
                  <div className={`custom-checkbox ${item.packed ? "checked" : ""}`} onClick={() => toggle(cat, item.id)}>
                    {item.packed && <span style={{ fontSize: 11, fontWeight: 700 }}>✓</span>}
                  </div>
                  <span style={{ flex: 1, textDecoration: item.packed ? "line-through" : "none", color: item.packed ? colors.muted : colors.ink }}>{item.name}</span>
                  <button style={{ border: "none", background: "none", cursor: "pointer", color: colors.muted, fontSize: 16 }} onClick={() => removeItem(cat, item.id)}>✕</button>
                </div>
              ))}
            </div>
          ))}
        </>
      )}

      {/* Add custom item */}
      {hasItems && (
        <div className="card" style={{ padding: 20 }}>
          <h3 style={{ fontWeight: 700, marginBottom: 16 }}>Add Custom Item</h3>
          <div className="flex gap-12">
            <select className="input" style={{ maxWidth: 180 }} value={newCat} onChange={e => setNewCat(e.target.value)}>
              {Object.keys(checklist).map(c => <option key={c}>{c}</option>)}
            </select>
            <input className="input" placeholder="Item name..." value={newItem} onChange={e => setNewItem(e.target.value)}
              onKeyDown={e => e.key === "Enter" && addItem()} />
            <button className="btn btn-primary" onClick={addItem}>Add</button>
          </div>
        </div>
      )}
    </div>
  );
}

// 11. Share Screen
function ShareScreen({ trips }) {
  const [selected, setSelected] = useState(trips[0] || null);
  const [copied, setCopied] = useState(false);

  useEffect(() => { if (!selected && trips[0]) setSelected(trips[0]); }, [trips]);

  const url = `https://traveloop.app/share/${selected?.id || "demo"}`;

  const copyUrl = () => {
    navigator.clipboard?.writeText(url).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (trips.length === 0) return <EmptyState emoji="🔗" title="No trips to share" subtitle="Create a trip first!" />;

  const trip = selected;
  const stops = trip?.stops || [];

  return (
    <div className="fade-in">
      <h1 className="page-title mb-8">Share Itinerary</h1>
      <p className="text-muted mb-24">Share your travel plans with friends and family</p>

      <div className="mb-24">
        <label className="label">Select Trip to Share</label>
        <select className="input" style={{ maxWidth: 320 }} value={trip?.id || ""} onChange={e => setSelected(trips.find(t => t.id === e.target.value))}>
          {trips.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
        </select>
      </div>

      {/* Public share card */}
      <div className="card mb-24" style={{ padding: 24, borderTop: `4px solid ${colors.gold}` }}>
        <h2 className="playfair" style={{ fontSize: 24, marginBottom: 16 }}>📋 {trip?.name}</h2>
        <div className="grid-3 mb-20">
          <div><div className="text-muted text-sm">Stops</div><div className="fw-600">{stops.length} Cities</div></div>
          <div><div className="text-muted text-sm">Duration</div><div className="fw-600">{stops.reduce((s, st) => s + st.days, 0)} Days</div></div>
          <div><div className="text-muted text-sm">Activities</div><div className="fw-600">{stops.reduce((s, st) => s + (st.activities || []).length, 0)} Planned</div></div>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 20 }}>
          {stops.map(s => <span key={s.id} className="badge badge-teal">{s.emoji} {s.city}</span>)}
        </div>

        <div className="flex gap-12">
          <input className="input" value={url} readOnly style={{ flex: 1 }} />
          <button className="btn btn-primary" onClick={copyUrl}>{copied ? "✅ Copied!" : "📋 Copy Link"}</button>
        </div>
      </div>

      {/* Social sharing */}
      <h2 className="section-title">Share on Social</h2>
      <div className="flex gap-12" style={{ flexWrap: "wrap" }}>
        {[
          { name: "Twitter/X", emoji: "🐦", color: "#1DA1F2" },
          { name: "WhatsApp", emoji: "💬", color: "#25D366" },
          { name: "Facebook", emoji: "📘", color: "#1877F2" },
          { name: "Email", emoji: "📧", color: colors.muted },
        ].map(s => (
          <button key={s.name} className="btn" style={{ background: s.color + "22", color: s.color, border: `1px solid ${s.color}44` }}>
            {s.emoji} {s.name}
          </button>
        ))}
      </div>

      {/* Read-only view */}
      <div className="mt-32">
        <h2 className="section-title">Preview (Read-Only)</h2>
        <div className="card" style={{ padding: 24 }}>
          <ItineraryView trip={trip} />
        </div>
      </div>
    </div>
  );
}

// 12. Profile
function ProfileScreen({ user, onUpdateUser, onLogout }) {
  const [form, setForm] = useState({ name: user.name, email: user.email, lang: "English" });
  const [saved, setSaved] = useState(false);

  const save = () => {
    onUpdateUser(form);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="fade-in">
      <h1 className="page-title mb-8">Profile & Settings</h1>
      <p className="text-muted mb-32">Manage your account and preferences</p>

      <div className="grid-2">
        <div>
          <div className="card mb-24" style={{ padding: 24 }}>
            <div style={{ textAlign: "center", marginBottom: 24 }}>
              <div style={{ width: 80, height: 80, borderRadius: "50%", background: `linear-gradient(135deg,${colors.teal},${colors.gold})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32, margin: "0 auto 12px", color: "#fff" }}>
                {user.name?.[0]?.toUpperCase() || "U"}
              </div>
              <div className="fw-600">{user.name}</div>
              <div className="text-muted text-sm">{user.email}</div>
            </div>

            <div className="mb-16">
              <label className="label">Full Name</label>
              <input className="input" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
            </div>
            <div className="mb-16">
              <label className="label">Email</label>
              <input className="input" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
            </div>
            <div className="mb-24">
              <label className="label">Language</label>
              <select className="input" value={form.lang} onChange={e => setForm(f => ({ ...f, lang: e.target.value }))}>
                {["English", "Spanish", "French", "German", "Japanese"].map(l => <option key={l}>{l}</option>)}
              </select>
            </div>
            <div className="flex gap-12">
              <button className="btn btn-primary" onClick={save}>{saved ? "✅ Saved!" : "💾 Save Changes"}</button>
            </div>
          </div>
        </div>

        <div>
          <div className="card mb-16" style={{ padding: 24 }}>
            <h3 style={{ fontWeight: 700, marginBottom: 16 }}>⚙️ Preferences</h3>
            {[
              { label: "Email Notifications", desc: "Receive trip reminders" },
              { label: "Public Profile", desc: "Others can see your trips" },
              { label: "Budget Alerts", desc: "Alert when over budget" },
            ].map(p => (
              <div key={p.label} className="flex-between" style={{ padding: "12px 0", borderBottom: `1px solid ${colors.border}` }}>
                <div><div className="fw-600">{p.label}</div><div className="text-sm text-muted">{p.desc}</div></div>
                <div style={{ width: 44, height: 24, background: colors.teal, borderRadius: 99, cursor: "pointer" }}>
                  <div style={{ width: 18, height: 18, borderRadius: "50%", background: "#fff", margin: "3px 3px 3px auto" }} />
                </div>
              </div>
            ))}
          </div>

          <div className="card" style={{ padding: 24 }}>
            <h3 style={{ fontWeight: 700, marginBottom: 16, color: colors.danger }}>⚠️ Danger Zone</h3>
            <p className="text-muted text-sm mb-16">These actions cannot be undone.</p>
            <div className="flex gap-12">
              <button className="btn btn-outline btn-sm" onClick={onLogout}>🚪 Sign Out</button>
              <button className="btn btn-danger btn-sm">Delete Account</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// 13. Notes / Journal
function NotesScreen({ trips, onUpdateTrip }) {
  const [selectedTrip, setSelectedTrip] = useState(trips[0] || null);
  const [newNote, setNewNote] = useState("");
  const [aiLoading, setAiLoading] = useState(false);

  useEffect(() => { if (!selectedTrip && trips[0]) setSelectedTrip(trips[0]); }, [trips]);

  const trip = selectedTrip;
  const notes = trip?.notes || [];

  const addNote = () => {
    if (!newNote.trim()) return;
    const note = { id: uid(), text: newNote, ts: new Date().toISOString() };
    const updated = { ...trip, notes: [...notes, note] };
    setSelectedTrip(updated);
    onUpdateTrip(updated);
    setNewNote("");
  };

  const deleteNote = (id) => {
    const updated = { ...trip, notes: notes.filter(n => n.id !== id) };
    setSelectedTrip(updated);
    onUpdateTrip(updated);
  };

  const generateAiNote = async () => {
    setAiLoading(true);
    const cities = (trip?.stops || []).map(s => s.city).join(", ");
    const text = await callClaude(
      `Write a short, inspiring travel journal entry opener for a trip to: ${cities || "an exciting destination"}. 2-3 sentences, first person, excited tone.`,
      "Write concise, vivid travel journal entries."
    );
    setNewNote(text);
    setAiLoading(false);
  };

  if (trips.length === 0) return <EmptyState emoji="📝" title="No trips yet" subtitle="Create a trip to start journaling" />;

  return (
    <div className="fade-in">
      <h1 className="page-title mb-8">Trip Notes & Journal</h1>
      <p className="text-muted mb-24">Capture memories, reminders, and ideas</p>

      <div className="mb-24">
        <label className="label">Select Trip</label>
        <select className="input" style={{ maxWidth: 320 }} value={trip?.id || ""} onChange={e => setSelectedTrip(trips.find(t => t.id === e.target.value))}>
          {trips.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
        </select>
      </div>

      <div className="card mb-24" style={{ padding: 20 }}>
        <label className="label">New Note</label>
        <textarea className="input mb-12" rows={4} placeholder="Write a note, reminder, or journal entry..." value={newNote} onChange={e => setNewNote(e.target.value)} />
        <div className="flex gap-12">
          <button className="btn btn-primary" onClick={addNote}>💾 Save Note</button>
          <button className="btn btn-outline" onClick={generateAiNote} disabled={aiLoading}>
            {aiLoading ? <><span className="loading" /> Generating...</> : "🤖 AI Journal Starter"}
          </button>
        </div>
      </div>

      {notes.length === 0 ? (
        <EmptyState emoji="📓" title="No notes yet" subtitle="Start writing to capture your travel memories!" />
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {[...notes].reverse().map(note => (
            <div key={note.id} className="note-card">
              <div className="flex-between mb-8">
                <span className="text-sm text-muted">📅 {fmtDate(note.ts)}</span>
                <button style={{ border: "none", background: "none", cursor: "pointer", color: colors.muted }} onClick={() => deleteNote(note.id)}>🗑️</button>
              </div>
              <p style={{ lineHeight: 1.7 }}>{note.text}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// 14. Admin Dashboard
function AdminScreen({ trips, user }) {
  const totalUsers = 1;
  const totalTrips = trips.length;
  const totalCities = trips.reduce((s, t) => s + (t.stops || []).length, 0);
  const topCities = CITIES.slice(0, 5);

  return (
    <div className="fade-in">
      <div className="flex gap-12 mb-8">
        <h1 className="page-title">Admin Dashboard</h1>
        <span className="badge badge-purple" style={{ alignSelf: "center" }}>Admin</span>
      </div>
      <p className="text-muted mb-32">Platform analytics and user management</p>

      <div className="grid-4 mb-32">
        {[
          { label: "Total Users", val: totalUsers, emoji: "👥", color: colors.teal },
          { label: "Total Trips", val: totalTrips, emoji: "✈️", color: colors.gold },
          { label: "Cities Planned", val: totalCities, emoji: "🏙️", color: colors.purple },
          { label: "Activities", val: trips.reduce((s, t) => s + (t.stops || []).reduce((a, st) => a + (st.activities || []).length, 0), 0), emoji: "🎯", color: colors.coral },
        ].map(s => (
          <div key={s.label} className="stat-card">
            <div style={{ fontSize: 32, marginBottom: 8 }}>{s.emoji}</div>
            <div style={{ fontSize: 28, fontWeight: 800, color: s.color }}>{s.val}</div>
            <div className="text-muted text-sm">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="grid-2">
        <div>
          <h2 className="section-title">🔥 Popular Cities</h2>
          <div className="card" style={{ padding: 20 }}>
            {topCities.map((city, i) => (
              <div key={city.id} className="flex-between" style={{ padding: "10px 0", borderBottom: i < 4 ? `1px solid ${colors.border}` : "none" }}>
                <div className="flex gap-12">
                  <span style={{ fontSize: 20 }}>{city.emoji}</span>
                  <div><div className="fw-600">{city.name}</div><div className="text-sm text-muted">{city.country}</div></div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div className="fw-600" style={{ color: colors.gold }}>⭐ {city.popularity}%</div>
                  <div className="text-sm text-muted">{fmt(city.cost)}/day</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="section-title">📋 User Trips</h2>
          <div className="card" style={{ padding: 20 }}>
            {trips.length === 0 ? (
              <div className="text-muted text-sm" style={{ padding: "20px 0" }}>No trips created yet</div>
            ) : trips.map((trip, i) => (
              <div key={trip.id} className="flex-between" style={{ padding: "10px 0", borderBottom: i < trips.length - 1 ? `1px solid ${colors.border}` : "none" }}>
                <div>
                  <div className="fw-600">{trip.name}</div>
                  <div className="text-sm text-muted">{(trip.stops || []).length} cities · {fmtDate(trip.startDate)}</div>
                </div>
                <span className="badge badge-teal">Active</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Layout / Nav ─────────────────────────────────────────────────────────────
const NAV = [
  { id: "dashboard", label: "Dashboard", emoji: "🏠" },
  { id: "trips", label: "My Trips", emoji: "✈️" },
  { id: "budget", label: "Budget", emoji: "💰" },
  { id: "packing", label: "Packing", emoji: "🎒" },
  { id: "share", label: "Share", emoji: "🔗" },
  { id: "notes", label: "Notes", emoji: "📝" },
  { id: "admin", label: "Analytics", emoji: "📊", adminOnly: true },
  { id: "profile", label: "Profile", emoji: "👤" },
];

// ─── App Root ─────────────────────────────────────────────────────────────────
export default function App() {
  const [authed, setAuthed] = useState(false);
  const [user, setUser] = useState({ name: "", email: "" });
  const [screen, setScreen] = useState("dashboard");
  const [trips, setTrips] = useState([
    {
      id: "demo1", name: "European Dream", startDate: "2025-06-10", endDate: "2025-06-25", description: "A classic Europe trip", budget: 3000,
      stops: [
        { id: "s1", cityId: 1, city: "Paris", country: "France", emoji: "🇫🇷", days: 4, activities: [{ id: "p1", name: "Eiffel Tower Visit", type: "Sightseeing", cost: 25, duration: "2h", emoji: "🗼" }, { id: "p2", name: "Louvre Museum", type: "Culture", cost: 17, duration: "3h", emoji: "🏛️" }] },
        { id: "s2", cityId: 4, city: "Barcelona", country: "Spain", emoji: "🇪🇸", days: 3, activities: [{ id: "d1", name: "City Walking Tour", type: "Sightseeing", cost: 20, duration: "3h", emoji: "🚶" }] },
        { id: "s3", cityId: 6, city: "Rome", country: "Italy", emoji: "🇮🇹", days: 5, activities: [] },
      ],
      notes: [{ id: "n1", text: "Remember to book trains in advance! Europass might save money.", ts: "2025-05-01T10:00:00Z" }],
      checklist: {},
    }
  ]);
  const [activeTrip, setActiveTrip] = useState(null);

  const handleLogin = (u) => { setUser(u); setAuthed(true); };
  const handleLogout = () => { setAuthed(false); setScreen("dashboard"); };

  const createTrip = (trip) => setTrips(t => [...t, trip]);
  const editTrip = (updated) => setTrips(t => t.map(tr => tr.id === updated.id ? updated : tr));
  const deleteTrip = (id) => setTrips(t => t.filter(tr => tr.id !== id));
  const updateTrip = (updated) => {
    setTrips(t => t.map(tr => tr.id === updated.id ? updated : tr));
    if (activeTrip?.id === updated.id) setActiveTrip(updated);
  };

  const navTo = (s, trip) => {
    setScreen(s);
    if (trip) setActiveTrip(trip);
  };

  if (!authed) return (
    <>
      <style>{style}</style>
      <AuthScreen onLogin={handleLogin} />
    </>
  );

  if (screen === "itinerary" && activeTrip) return (
    <>
      <style>{style}</style>
      <div className="main" style={{ marginLeft: 0 }}>
        <ItineraryScreen trip={activeTrip} onUpdate={updateTrip} onBack={() => { setScreen("trips"); setActiveTrip(null); }} />
      </div>
    </>
  );

  return (
    <>
      <style>{style}</style>
      <div style={{ display: "flex" }}>
        {/* Sidebar */}
        <div className="sidebar">
          <div style={{ padding: "0 24px 24px" }}>
            <div style={{ fontSize: 24, marginBottom: 4 }}>✈️</div>
            <div className="playfair" style={{ fontSize: 22, fontWeight: 900 }}>Travel<span style={{ color: colors.gold }}>oop</span></div>
          </div>

          <nav style={{ flex: 1 }}>
            {NAV.filter(n => !n.adminOnly || user.isAdmin).map(n => (
              <div key={n.id} className={`nav-item ${screen === n.id ? "active" : ""}`} onClick={() => setScreen(n.id)}>
                <span style={{ fontSize: 18 }}>{n.emoji}</span>
                <span>{n.label}</span>
                {n.adminOnly && <span className="badge badge-purple" style={{ marginLeft: "auto", fontSize: 10 }}>Admin</span>}
              </div>
            ))}
          </nav>

          <div style={{ padding: "16px 24px", borderTop: `1px solid ${colors.border}` }}>
            <div className="flex gap-12">
              <div style={{ width: 36, height: 36, borderRadius: "50%", background: `linear-gradient(135deg,${colors.teal},${colors.gold})`, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700 }}>
                {user.name?.[0]?.toUpperCase() || "U"}
              </div>
              <div style={{ flex: 1, overflow: "hidden" }}>
                <div style={{ fontWeight: 600, fontSize: 13, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{user.name}</div>
                <div style={{ fontSize: 11, color: colors.muted, cursor: "pointer" }} onClick={handleLogout}>Sign out</div>
              </div>
            </div>
          </div>
        </div>

        {/* Main */}
        <div className="main">
          {screen === "dashboard" && <Dashboard user={user} trips={trips} onNav={navTo} onCreateTrip={() => setScreen("trips")} />}
          {screen === "trips" && <TripsScreen trips={trips} onCreateTrip={createTrip} onEditTrip={editTrip} onDeleteTrip={deleteTrip} onViewTrip={t => navTo("itinerary", t)} />}
          {screen === "budget" && <BudgetScreen trips={trips} />}
          {screen === "packing" && <PackingScreen trips={trips} onUpdateTrip={updateTrip} />}
          {screen === "share" && <ShareScreen trips={trips} />}
          {screen === "notes" && <NotesScreen trips={trips} onUpdateTrip={updateTrip} />}
          {screen === "admin" && (user.isAdmin ? <AdminScreen trips={trips} user={user} /> : (
            <div style={{ textAlign: "center", padding: "80px 20px" }}>
              <div style={{ fontSize: 64, marginBottom: 16 }}>🔒</div>
              <h2 className="playfair" style={{ fontSize: 28, marginBottom: 8 }}>Access Denied</h2>
              <p className="text-muted mb-24">This page is only accessible to administrators.</p>
              <div style={{ background: "#FEF2F2", border: `1px solid #FECACA`, borderRadius: 12, padding: "16px 24px", display: "inline-block", color: colors.danger, fontSize: 14 }}>
                🚫 You are not logged in as an admin account
              </div>
              <div className="mt-20">
                <button className="btn btn-outline" onClick={() => setScreen("dashboard")}>← Back to Dashboard</button>
              </div>
            </div>
          ))}
          {screen === "profile" && <ProfileScreen user={user} onUpdateUser={u => setUser(u)} onLogout={handleLogout} />}
        </div>
      </div>
    </>
  );
}
