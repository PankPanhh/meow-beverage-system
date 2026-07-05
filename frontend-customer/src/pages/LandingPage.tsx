import { useState } from "react";

/* ─────────────────────────────────────────────
   DESIGN TOKENS
───────────────────────────────────────────── */
const C = {
  bg:        "#F2EDE5",
  card:      "#FDFAF6",
  border:    "#E0D9CF",
  paw:       "#D6C5AF",
  text:      "#2D2A26",
  muted:     "#7A7570",
  light:     "#ABA49C",
  accent:    "#C97035",
  matcha:    "#5E8060",
  matchaBg:  "#E5EDE3",
  milkBg:    "#F4EAE4",
  fruitBg:   "#F5E5E5",
};

const FONT_DISPLAY = "'DM Serif Display', Georgia, serif";
const FONT_BODY    = "'DM Sans', 'Inter', system-ui, sans-serif";

/* ─────────────────────────────────────────────
   GOOGLE FONT IMPORT
───────────────────────────────────────────── */
if (typeof document !== "undefined" && !document.getElementById("meow-gfont")) {
  const link = document.createElement("link");
  link.id   = "meow-gfont";
  link.rel  = "stylesheet";
  link.href = "https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500;600;700&display=swap";
  document.head.appendChild(link);
}

/* ─────────────────────────────────────────────
   PAW PRINT ICON
───────────────────────────────────────────── */
function Paw({ style }: { style?: React.CSSProperties }) {
  return (
    <svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden style={{ opacity: 0.32, ...style }}>
      <ellipse cx="14"  cy="17.5" rx="6.5"  ry="5"   fill={C.paw} />
      <ellipse cx="8"   cy="11"   rx="2.8"  ry="2.2" fill={C.paw} />
      <ellipse cx="14"  cy="9"    rx="2.5"  ry="2"   fill={C.paw} />
      <ellipse cx="20"  cy="11"   rx="2.8"  ry="2.2" fill={C.paw} />
      <ellipse cx="5.5" cy="15"   rx="2"    ry="2.6" fill={C.paw} />
    </svg>
  );
}

/* ─────────────────────────────────────────────
   CARD SHELL
───────────────────────────────────────────── */
function Card({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: React.CSSProperties;
}) {
  return (
    <div
      style={{
        background: C.card,
        borderRadius: 14,
        padding: "20px",
        position: "relative",
        overflow: "hidden",
        boxSizing: "border-box",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/* ─────────────────────────────────────────────
   SECTION TITLE
───────────────────────────────────────────── */
function Title({ children, size = 22 }: { children: React.ReactNode; size?: number }) {
  return (
    <h2
      style={{
        fontFamily: FONT_DISPLAY,
        fontSize: size,
        fontWeight: 400,
        margin: "0 0 12px 0",
        letterSpacing: "-0.3px",
        color: C.text,
      }}
    >
      {children}
    </h2>
  );
}

/* ─────────────────────────────────────────────
   MENU DATA
───────────────────────────────────────────── */
type MenuTab = "MATCHA" | "Latte" | "TRÀ & SỮA" | "THEO MÙA";

const MENU_TABS: MenuTab[] = ["MATCHA", "Latte", "TRÀ & SỮA", "THEO MÙA"];

const FULL_MENU: { section: string; items: { name: string; price?: number }[] }[] = [
  {
    section: "MATCHA",
    items: [
      { name: "Latte",            price: 45 },
      { name: "Strawberry Matcha", price: 55 },
      { name: "Dirty Matcha",     price: 59 },
    ],
  },
  {
    section: "TRÀ & SỮA",
    items: [
      { name: "Hồng Trà Sữa",     price: 39 },
      { name: "Ô Long Nướng Sữa", price: 44 },
    ],
  },
  {
    section: "THEO MÙA",
    items: [{ name: "Đào Cam Sả", price: 42 }],
  },
];

/* ─────────────────────────────────────────────
   LANDING PAGE
───────────────────────────────────────────── */
export default function LandingPage() {
  const [tab, setTab] = useState<MenuTab>("MATCHA");

  return (
    <div
      style={{
        background: C.bg,
        minHeight: "100vh",
        fontFamily: FONT_BODY,
        color: C.text,
        padding: "12px",
        boxSizing: "border-box",
      }}
    >
      {/* ══════════════════════════════════════════════════
          3-COLUMN BENTO GRID
      ══════════════════════════════════════════════════ */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: "10px",
          maxWidth: 1180,
          margin: "0 auto",
        }}
      >
        {/* ──────────────────────────────
            LEFT COLUMN
        ────────────────────────────── */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>

          {/* HERO */}
          <Card>
            {/* Decorative paws top-right */}
            <Paw style={{ position: "absolute", right: 16, top: 14 }} />
            <Paw style={{ position: "absolute", right: 46, top: 40, width: 18, height: 18 }} />
            <Paw style={{ position: "absolute", right: 10, top: 52, width: 14, height: 14 }} />

            <h1
              style={{
                fontFamily: FONT_DISPLAY,
                fontSize: 27,
                fontWeight: 400,
                margin: "0 0 12px 0",
                letterSpacing: "-0.3px",
                lineHeight: 1.15,
              }}
            >
              Welcome to Meow.
            </h1>

            {/* Hero illustration */}
            <div
              style={{
                width: "100%",
                height: 108,
                borderRadius: 10,
                overflow: "hidden",
                background: "#EDE6DC",
                marginBottom: 10,
              }}
            >
              <img
                src="/cat_window.png"
                alt="Cat sleeping by window with matcha"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>

            {/* Tagline */}
            <p
              style={{
                fontSize: 13,
                color: C.muted,
                lineHeight: 1.65,
                margin: "0 0 8px 0",
              }}
            >
              Slow down.<br />Take a sip.<br />Welcome to Meow.
            </p>

            <p
              style={{
                fontSize: 9.5,
                color: C.light,
                lineHeight: 1.55,
                margin: "0 0 14px 0",
              }}
            >
              Một nơi dành cho những ly đồ uống<br />
              được pha pha cho chả những người<br />
              muon sống chọn lại một đầu.
            </p>

            {/* CTA */}
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <button
                style={{
                  background: C.accent,
                  color: "#fff",
                  border: "none",
                  borderRadius: 99,
                  padding: "8px 20px",
                  fontSize: 12,
                  fontFamily: FONT_BODY,
                  fontWeight: 500,
                  cursor: "pointer",
                  letterSpacing: "0.2px",
                }}
              >
                Khám phá
              </button>
              <span style={{ fontSize: 12, color: C.muted, cursor: "pointer", fontWeight: 500 }}>
                Menu
              </span>
            </div>
          </Card>

          {/* INTERLUDE */}
          <Card style={{ padding: "16px 20px" }}>
            <Paw style={{ position: "absolute", right: 14, top: 12, width: 20, height: 20 }} />
            <p style={{ fontSize: 10, color: C.light, margin: "0 0 4px 0", fontStyle: "italic" }}>
              Interlude
            </p>
            <p style={{ fontSize: 13, color: C.muted, lineHeight: 1.6, margin: 0 }}>
              Có những điều không cần<br />quá lớn lao để bắt đầu.
            </p>
          </Card>

          {/* EXPERIENCE */}
          <Card>
            <Title size={20}>Experience</Title>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 8 }}>
              {/* Matcha scooping */}
              <div style={{ borderRadius: 10, overflow: "hidden", height: 85, background: "#E3DDD5" }}>
                <img src="/exp_matcha.png" alt="Matcha scooping" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
              {/* Lotus */}
              <div style={{ borderRadius: 10, overflow: "hidden", height: 85, background: "#EDE0DE" }}>
                <img src="/exp_lotus.png" alt="Lotus flower" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              <p style={{ fontSize: 9.5, color: C.muted, margin: 0, lineHeight: 1.4 }}>
                15 giây ở Meow — không lời.
              </p>
              <p style={{ fontSize: 9.5, color: C.muted, margin: 0, lineHeight: 1.4 }}>
                Hương Sen
              </p>
            </div>
          </Card>

        </div>{/* end left col */}

        {/* ──────────────────────────────
            MIDDLE COLUMN
        ────────────────────────────── */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>

          {/* CRAFT */}
          <Card>
            <Paw style={{ position: "absolute", right: 14, bottom: 14, width: 22, height: 22 }} />
            <Title size={22}>Craft</Title>
            <p style={{ fontSize: 13, color: C.muted, lineHeight: 1.55, margin: "0 0 16px 0" }}>
              Chúng mình chọn<br />nguyên liệu như thế nào.
            </p>

            {/* Ingredient rows */}
            {[
              {
                src:   "/matcha_ing.png",
                bg:    C.matchaBg,
                title: "Matcha",
                desc:  "Máton mình chọn, quyền tiền nguyên liệu matcha, Matcha họi muộn sẵ bản hiện mình hoạn liệu thế nào.",
              },
              {
                src:   "/milk_ing.png",
                bg:    C.milkBg,
                title: "Milk",
                desc:  "Chúng mình chọn đơn niên sẽ rả milk. Matcha ben noi để những chẵng hoa mắt chọn can chọn freuitroo giải me.",
              },
              {
                src:   "/fruits_ing.png",
                bg:    C.fruitBg,
                title: "Fruits",
                desc:  "Chúng mình chọn đột lớn com inh, giả, fruit hôm cannaw, đảo can hoa hơvả đảo, seasonal fruit muả.",
              },
            ].map((ing) => (
              <div key={ing.title} style={{ display: "flex", gap: 11, marginBottom: 13 }}>
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: 10,
                    background: ing.bg,
                    overflow: "hidden",
                    flexShrink: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <img src={ing.src} alt={ing.title} style={{ width: "85%", height: "85%", objectFit: "contain" }} />
                </div>
                <div>
                  <p style={{ fontSize: 13, fontWeight: 600, margin: "0 0 3px 0", color: C.text }}>{ing.title}</p>
                  <p style={{ fontSize: 9.5, color: C.muted, margin: 0, lineHeight: 1.5 }}>{ing.desc}</p>
                </div>
              </div>
            ))}
          </Card>

          {/* MENU */}
          <Card>
            <Title size={22}>Menu</Title>

            {/* Tab bar */}
            <div style={{ display: "flex", gap: 5, flexWrap: "wrap", marginBottom: 14 }}>
              {MENU_TABS.map((t) => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  style={{
                    fontSize: 9.5,
                    fontFamily: FONT_BODY,
                    fontWeight: 500,
                    padding: "3px 10px",
                    borderRadius: 99,
                    border: `1.5px solid ${tab === t ? C.matcha : C.border}`,
                    background: tab === t ? `${C.matcha}22` : "transparent",
                    color: tab === t ? C.matcha : C.muted,
                    cursor: "pointer",
                    textTransform: "uppercase",
                    letterSpacing: "0.4px",
                  }}
                >
                  {t}
                </button>
              ))}
            </div>

            {/* Cup + menu items side by side */}
            <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
              <div
                style={{
                  width: 108,
                  height: 108,
                  borderRadius: 12,
                  overflow: "hidden",
                  background: C.matchaBg,
                  flexShrink: 0,
                }}
              >
                <img src="/matcha_cup.png" alt="Matcha latte" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>

              <div style={{ flex: 1 }}>
                {FULL_MENU.map((group) => (
                  <div key={group.section} style={{ marginBottom: 8 }}>
                    <p
                      style={{
                        fontSize: 8.5,
                        fontWeight: 700,
                        letterSpacing: "1px",
                        color: C.matcha,
                        textTransform: "uppercase",
                        margin: "0 0 4px 0",
                      }}
                    >
                      {group.section}
                    </p>
                    {group.items.map((item) => (
                      <div
                        key={item.name}
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          borderBottom: `1px solid ${C.border}`,
                          paddingBottom: 3,
                          marginBottom: 3,
                        }}
                      >
                        <span style={{ fontSize: 11.5, color: C.text }}>{item.name}</span>
                        {item.price && (
                          <span style={{ fontSize: 11, color: C.muted, fontWeight: 500 }}>
                            {item.price}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </Card>

        </div>{/* end middle col */}

        {/* ──────────────────────────────
            RIGHT COLUMN
        ────────────────────────────── */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>

          {/* JOURNAL */}
          <Card>
            <Paw style={{ position: "absolute", right: 16, top: 14, width: 22, height: 22 }} />
            <Title size={22}>Journal</Title>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
              {[
                "Một ngày ở Meow",
                "Vì sao chúng mình chọn Matcha",
                "Một lời hứa nhỏ",
              ].map((title) => (
                <div
                  key={title}
                  style={{
                    background: C.bg,
                    border: `1px solid ${C.border}`,
                    borderRadius: 10,
                    padding: "10px 9px 9px 9px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    minHeight: 90,
                  }}
                >
                  <p style={{ fontSize: 11, fontWeight: 600, color: C.text, margin: 0, lineHeight: 1.4 }}>
                    {title}
                  </p>
                  <div>
                    <p style={{ fontSize: 9, color: C.light, margin: "0 0 1px 0" }}>Meta info</p>
                    <p style={{ fontSize: 9, color: C.light, margin: "0 0 6px 0" }}>6 minutes ago</p>
                    <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
                      <path d="M3 7h8M8 4l3 3-3 3" stroke={C.muted} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* LỜI HỨA */}
          <Card>
            <Paw style={{ position: "absolute", right: 14, bottom: 12, width: 20, height: 20 }} />
            <Title size={20}>Lời hứa</Title>
            <p style={{ fontSize: 12, color: C.muted, lineHeight: 1.7, margin: "0 0 8px 0" }}>
              Khi Meow phát triển ổn định, chúng mình sẽ{" "}
              <strong style={{ color: C.text, fontWeight: 600 }}>
                công khai 5% lợi nhuận hàng tháng được dùng để
              </strong>{" "}
              đồng hành cùng các hoạt động của hộ mèo.
            </p>
            <p style={{ fontSize: 11, color: C.muted, margin: 0 }}>
              Đây là lời hứa. Không phải chiến dịch marketing.
            </p>
          </Card>

          {/* ORDER */}
          <Card style={{ display: "flex", alignItems: "center", gap: 14, padding: "16px 18px" }}>
            {/* Cat illustration */}
            <div
              style={{
                width: 72,
                height: 72,
                borderRadius: 10,
                overflow: "hidden",
                background: "#EDE6DC",
                flexShrink: 0,
              }}
            >
              <img src="/cat_order.png" alt="Cat with drink" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
            {/* Info */}
            <div>
              <h3 style={{ fontFamily: FONT_DISPLAY, fontSize: 18, fontWeight: 400, margin: "0 0 3px 0" }}>
                Order
              </h3>
              <p style={{ fontSize: 11, color: C.muted, margin: "0 0 10px 0", lineHeight: 1.45 }}>
                Cảm ơn vì đã ghé Meow hôm nay.
              </p>
              <div style={{ display: "flex", gap: 6 }}>
                {["#F4A261", "#E78B3A"].map((hex) => (
                  <span
                    key={hex}
                    style={{
                      background: hex,
                      color: "#fff",
                      fontSize: 9.5,
                      fontWeight: 700,
                      padding: "4px 8px",
                      borderRadius: 6,
                      letterSpacing: "0.4px",
                    }}
                  >
                    {hex}
                  </span>
                ))}
              </div>
            </div>
          </Card>

          {/* FOOTER */}
          <Card style={{ padding: "14px 18px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            {/* Brand */}
            <div>
              <p style={{ fontFamily: FONT_DISPLAY, fontSize: 17, fontWeight: 400, margin: "0 0 2px 0", letterSpacing: "-0.2px" }}>
                Meow
              </p>
              <p style={{ fontSize: 9, color: C.light, margin: 0, lineHeight: 1.45 }}>
                Made with care.<br />Served with love.
              </p>
            </div>

            {/* Nav */}
            <div style={{ textAlign: "right" }}>
              <p style={{ fontSize: 9, color: C.light, margin: "0 0 3px 0" }}>
                Khám phá &nbsp;·&nbsp; Link &nbsp;·&nbsp; Menu
              </p>
              <p style={{ fontSize: 9, color: C.light, margin: 0 }}>© 2026 Meow</p>
            </div>

            {/* Japanese seal */}
            <div
              style={{
                width: 36,
                height: 36,
                border: `1.8px solid ${C.muted}`,
                borderRadius: 5,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 10,
                color: C.muted,
                letterSpacing: "0.5px",
                flexShrink: 0,
              }}
            >
              招一台
            </div>
          </Card>

        </div>{/* end right col */}
      </div>{/* end bento grid */}
    </div>
  );
}
