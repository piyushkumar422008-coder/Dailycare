import React, { useState } from "react";
import { Droplet, UtensilsCrossed, Sparkles, BarChart3, Home as HomeIcon, Settings, ChevronRight, Plus, Check } from "lucide-react";

// ── Design tokens ─────────────────────────────────────────────
const tokens = {
  bg: "#F5F6F2",         // soft sage-tinted neutral
  surface: "#FFFFFF",
  text: "#20261F",
  muted: "#748078",
  border: "#E4E7E0",
  primary: "#2F6F5E",    // deep sage/teal — the app's core identity color
  primarySoft: "#E4EFEA",
  water: "#3E7CA6",
  waterSoft: "#E4EEF5",
  meal: "#C97A3D",
  mealSoft: "#F5E9DD",
  care: "#8A6FB0",
  careSoft: "#EDE6F4",
  success: "#2F6F5E",
};

const displayFont = "'Fraunces', Georgia, serif";
const bodyFont = "'Inter', system-ui, sans-serif";

function Ring({ percent, size = 132, stroke = 12, color = tokens.primary, track = "#E4E7E0" }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c - (percent / 100) * c;
  return (
    <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
      <circle cx={size / 2} cy={size / 2} r={r} stroke={track} strokeWidth={stroke} fill="none" />
      <circle
        cx={size / 2} cy={size / 2} r={r} stroke={color} strokeWidth={stroke} fill="none"
        strokeDasharray={c} strokeDashoffset={offset} strokeLinecap="round"
        style={{ transition: "stroke-dashoffset 0.6s ease" }}
      />
    </svg>
  );
}

function Card({ children, style, onClick }) {
  return (
    <div
      onClick={onClick}
      style={{
        background: tokens.surface,
        borderRadius: 20,
        padding: 18,
        border: `1px solid ${tokens.border}`,
        cursor: onClick ? "pointer" : "default",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function TopLabel({ children, color }) {
  return (
    <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: 0.4, color: color || tokens.muted, textTransform: "uppercase" }}>
      {children}
    </div>
  );
}

// ── HOME ───────────────────────────────────────────────────────
function HomeScreen({ go }) {
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
  const progress = 78;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div>
        <div style={{ fontFamily: displayFont, fontSize: 26, fontWeight: 600, color: tokens.text }}>
          {greeting} 👋
        </div>
        <div style={{ color: tokens.muted, fontSize: 14, marginTop: 2 }}>Let's take care of yourself today.</div>
        <div style={{ color: tokens.muted, fontSize: 12, marginTop: 6 }}>
          {new Date().toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" })}
        </div>
      </div>

      <Card style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <TopLabel>Daily progress</TopLabel>
          <div style={{ fontFamily: displayFont, fontSize: 32, marginTop: 6, color: tokens.text }}>{progress}%</div>
          <div style={{ fontSize: 12, color: tokens.muted, marginTop: 4 }}>4 of 5 tasks done today</div>
        </div>
        <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Ring percent={progress} />
          <div style={{ position: "absolute", fontSize: 15, fontWeight: 700, color: tokens.primary }}>{progress}%</div>
        </div>
      </Card>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
        <Card onClick={() => go("water")} style={{ background: tokens.waterSoft, border: "none" }}>
          <Droplet size={18} color={tokens.water} />
          <div style={{ fontFamily: displayFont, fontSize: 18, marginTop: 8, color: tokens.text }}>6/8</div>
          <div style={{ fontSize: 11, color: tokens.muted }}>glasses</div>
        </Card>
        <Card onClick={() => go("meals")} style={{ background: tokens.mealSoft, border: "none" }}>
          <UtensilsCrossed size={18} color={tokens.meal} />
          <div style={{ fontFamily: displayFont, fontSize: 18, marginTop: 8, color: tokens.text }}>2/3</div>
          <div style={{ fontSize: 11, color: tokens.muted }}>meals</div>
        </Card>
        <Card onClick={() => go("care")} style={{ background: tokens.careSoft, border: "none" }}>
          <Sparkles size={18} color={tokens.care} />
          <div style={{ fontFamily: displayFont, fontSize: 18, marginTop: 8, color: tokens.text }}>1/2</div>
          <div style={{ fontSize: 11, color: tokens.muted }}>care</div>
        </Card>
      </div>

      <Card>
        <TopLabel>Next up</TopLabel>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 10 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 38, height: 38, borderRadius: 12, background: tokens.waterSoft, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Droplet size={18} color={tokens.water} />
            </div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 600, color: tokens.text }}>Drink water</div>
              <div style={{ fontSize: 12, color: tokens.muted }}>In 35 minutes</div>
            </div>
          </div>
          <button style={{
            border: "none", background: tokens.primary, color: "#fff", borderRadius: 10,
            padding: "8px 14px", fontSize: 12, fontWeight: 600, cursor: "pointer"
          }}>Done</button>
        </div>
      </Card>
    </div>
  );
}

// ── WATER ──────────────────────────────────────────────────────
function WaterScreen() {
  const [ml, setMl] = useState(1500);
  const target = 2000;
  const pct = Math.min(100, Math.round((ml / target) * 100));
  const [pulse, setPulse] = useState(false);

  const add = (amt) => {
    setMl((v) => Math.min(target + 1000, v + amt));
    setPulse(true);
    setTimeout(() => setPulse(false), 300);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18, alignItems: "center" }}>
      <div style={{ alignSelf: "flex-start" }}>
        <div style={{ fontFamily: displayFont, fontSize: 22, color: tokens.text }}>Hydration</div>
        <div style={{ fontSize: 13, color: tokens.muted }}>Stay ahead of thirst today</div>
      </div>

      <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center", transform: pulse ? "scale(1.03)" : "scale(1)", transition: "transform 0.2s ease" }}>
        <Ring percent={pct} size={190} stroke={16} color={tokens.water} />
        <div style={{ position: "absolute", textAlign: "center" }}>
          <div style={{ fontFamily: displayFont, fontSize: 26, color: tokens.text }}>{(ml / 1000).toFixed(2)} L</div>
          <div style={{ fontSize: 12, color: tokens.muted }}>of {(target / 1000).toFixed(1)} L</div>
        </div>
      </div>

      <div style={{ fontSize: 13, color: tokens.water, fontWeight: 600 }}>{pct}% of today's goal</div>

      <div style={{ display: "flex", gap: 10, width: "100%" }}>
        <button onClick={() => add(250)} style={quickBtn}>+250 ml</button>
        <button onClick={() => add(500)} style={quickBtn}>+500 ml</button>
        <button onClick={() => add(100)} style={{ ...quickBtn, background: tokens.surface, color: tokens.water, border: `1px solid ${tokens.water}` }}>
          <Plus size={14} style={{ marginRight: 4 }} />Custom
        </button>
      </div>

      <Card style={{ width: "100%" }}>
        <TopLabel color={tokens.water}>Daily target</TopLabel>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 6 }}>
          <div style={{ fontSize: 14, color: tokens.text }}>2.0 L / day</div>
          <ChevronRight size={16} color={tokens.muted} />
        </div>
      </Card>
    </div>
  );
}
const quickBtn = {
  flex: 1, border: "none", background: tokens.water, color: "#fff", borderRadius: 14,
  padding: "12px 0", fontSize: 13, fontWeight: 600, cursor: "pointer", display: "flex",
  alignItems: "center", justifyContent: "center",
};

// ── MEALS ──────────────────────────────────────────────────────
function MealsScreen() {
  const [meals, setMeals] = useState([
    { id: 1, name: "Breakfast", time: "8:00 AM", done: true },
    { id: 2, name: "Lunch", time: "1:00 PM", done: false },
    { id: 3, name: "Dinner", time: "8:00 PM", done: false },
  ]);
  const toggle = (id) => setMeals((m) => m.map((x) => (x.id === id ? { ...x, done: !x.done } : x)));

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <div>
        <div style={{ fontFamily: displayFont, fontSize: 22, color: tokens.text }}>Meals</div>
        <div style={{ fontSize: 13, color: tokens.muted }}>{meals.filter((m) => m.done).length} of {meals.length} completed today</div>
      </div>

      {meals.map((m) => (
        <Card key={m.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <div style={{ fontSize: 15, fontWeight: 600, color: tokens.text }}>{m.name}</div>
            <div style={{ fontSize: 12, color: tokens.muted, marginTop: 2 }}>{m.time}</div>
          </div>
          <button
            onClick={() => toggle(m.id)}
            style={{
              width: 30, height: 30, borderRadius: "50%", border: `2px solid ${m.done ? tokens.meal : tokens.border}`,
              background: m.done ? tokens.meal : "transparent", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer"
            }}
          >
            {m.done && <Check size={15} color="#fff" />}
          </button>
        </Card>
      ))}

      <button style={{
        border: `1px dashed ${tokens.border}`, background: "transparent", borderRadius: 16, padding: 14,
        color: tokens.muted, fontSize: 13, display: "flex", alignItems: "center", justifyContent: "center", gap: 6, cursor: "pointer"
      }}>
        <Plus size={14} /> Add custom meal
      </button>
    </div>
  );
}

// ── CARE ───────────────────────────────────────────────────────
function CareScreen() {
  const [routines, setRoutines] = useState({
    morning: [{ id: 1, name: "Cleanse", done: true }, { id: 2, name: "Moisturize", done: false }],
    evening: [{ id: 3, name: "Cleanse", done: false }, { id: 4, name: "Sunscreen-off / repair", done: false }],
  });
  const toggle = (section, id) =>
    setRoutines((r) => ({ ...r, [section]: r[section].map((t) => (t.id === id ? { ...t, done: !t.done } : t)) }));

  const Section = ({ title, icon, section }) => (
    <div>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
        <span>{icon}</span>
        <div style={{ fontSize: 14, fontWeight: 600, color: tokens.text }}>{title}</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {routines[section].map((t) => (
          <Card key={t.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: 12, background: tokens.careSoft, border: "none" }}>
            <div style={{ fontSize: 13, color: tokens.text }}>{t.name}</div>
            <button
              onClick={() => toggle(section, t.id)}
              style={{
                width: 24, height: 24, borderRadius: 8, border: `2px solid ${t.done ? tokens.care : tokens.border}`,
                background: t.done ? tokens.care : "transparent", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer"
              }}
            >
              {t.done && <Check size={13} color="#fff" />}
            </button>
          </Card>
        ))}
      </div>
    </div>
  );

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div>
        <div style={{ fontFamily: displayFont, fontSize: 22, color: tokens.text }}>Care</div>
        <div style={{ fontSize: 13, color: tokens.muted }}>Your skin routines, simplified</div>
      </div>
      <Section title="Morning routine" icon="☀️" section="morning" />
      <Section title="Evening routine" icon="🌙" section="evening" />
      <button style={{
        border: `1px dashed ${tokens.border}`, background: "transparent", borderRadius: 16, padding: 14,
        color: tokens.muted, fontSize: 13, display: "flex", alignItems: "center", justifyContent: "center", gap: 6, cursor: "pointer"
      }}>
        <Plus size={14} /> Add custom task
      </button>
    </div>
  );
}

// ── STATISTICS ─────────────────────────────────────────────────
function StatsScreen() {
  const week = [
    { d: "Mon", v: 70 }, { d: "Tue", v: 50 }, { d: "Wed", v: 85 }, { d: "Thu", v: 60 },
    { d: "Fri", v: 90 }, { d: "Sat", v: 45 }, { d: "Sun", v: 78 },
  ];
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div>
        <div style={{ fontFamily: displayFont, fontSize: 22, color: tokens.text }}>Statistics</div>
        <div style={{ fontSize: 13, color: tokens.muted }}>Placeholder data — real once storage is wired up</div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        <Card><TopLabel>Current streak</TopLabel><div style={{ fontFamily: displayFont, fontSize: 22, marginTop: 4 }}>5 days</div></Card>
        <Card><TopLabel>Best streak</TopLabel><div style={{ fontFamily: displayFont, fontSize: 22, marginTop: 4 }}>12 days</div></Card>
      </div>

      <Card>
        <TopLabel>This week</TopLabel>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 100, marginTop: 14 }}>
          {week.map((w) => (
            <div key={w.d} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
              <div style={{ width: "100%", height: `${w.v}%`, background: tokens.primarySoft, borderRadius: 6, position: "relative", display: "flex", alignItems: "flex-end" }}>
                <div style={{ width: "100%", height: "60%", background: tokens.primary, borderRadius: 6 }} />
              </div>
              <div style={{ fontSize: 10, color: tokens.muted }}>{w.d}</div>
            </div>
          ))}
        </div>
      </Card>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        <Card style={{ background: tokens.waterSoft, border: "none" }}><TopLabel color={tokens.water}>Avg water</TopLabel><div style={{ fontFamily: displayFont, fontSize: 18, marginTop: 4 }}>1.7 L</div></Card>
        <Card style={{ background: tokens.mealSoft, border: "none" }}><TopLabel color={tokens.meal}>Avg meals</TopLabel><div style={{ fontFamily: displayFont, fontSize: 18, marginTop: 4 }}>2.4 / day</div></Card>
      </div>
    </div>
  );
}

// ── SHELL ──────────────────────────────────────────────────────
export default function DailyCareApp() {
  const [tab, setTab] = useState("home");
  const tabs = [
    { id: "home", label: "Home", icon: HomeIcon },
    { id: "meals", label: "Meals", icon: UtensilsCrossed },
    { id: "water", label: "Water", icon: Droplet },
    { id: "care", label: "Care", icon: Sparkles },
    { id: "stats", label: "Stats", icon: BarChart3 },
  ];

  const screens = {
    home: <HomeScreen go={setTab} />,
    meals: <MealsScreen />,
    water: <WaterScreen />,
    care: <CareScreen />,
    stats: <StatsScreen />,
  };

  return (
    <div style={{
      fontFamily: bodyFont, background: tokens.bg, minHeight: "100vh",
      display: "flex", justifyContent: "center", padding: "20px 0",
    }}>
      <div style={{ width: 360, background: tokens.bg, borderRadius: 28, overflow: "hidden", boxShadow: "0 1px 2px rgba(0,0,0,0.04)" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 20px 4px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 26, height: 26, borderRadius: 8, background: tokens.primary, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Droplet size={14} color="#fff" />
            </div>
            <div style={{ fontFamily: displayFont, fontWeight: 600, fontSize: 15, color: tokens.text }}>DailyCare</div>
          </div>
          <Settings size={18} color={tokens.muted} />
        </div>

        <div style={{ padding: "16px 20px 90px" }}>{screens[tab]}</div>

        <div style={{
          position: "sticky", bottom: 0, background: tokens.surface, borderTop: `1px solid ${tokens.border}`,
          display: "flex", justifyContent: "space-around", padding: "10px 6px",
        }}>
          {tabs.map((t) => {
            const Icon = t.icon;
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                style={{
                  border: "none", background: "transparent", display: "flex", flexDirection: "column",
                  alignItems: "center", gap: 3, cursor: "pointer", color: active ? tokens.primary : tokens.muted,
                  padding: "4px 8px",
                }}
              >
                <Icon size={19} strokeWidth={active ? 2.4 : 2} />
                <span style={{ fontSize: 10, fontWeight: active ? 700 : 500 }}>{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
                    }
