// ui_kits/web/Header.jsx — Marketing top nav (emtelco.com style)
const { useState } = React;

function Header() {
  const [open, setOpen] = useState(null);
  const navItems = [
    { id: "servicios", label: "Servicios" },
    { id: "plataforma", label: "Plataforma" },
    { id: "industrias", label: "Industrias" },
    { id: "nosotros", label: "Nosotros" },
    { id: "blog",      label: "Blog" },
  ];

  return (
    <header style={{
      position: "sticky", top: 0, zIndex: 50,
      background: "rgba(255,255,255,0.92)",
      backdropFilter: "blur(12px)",
      borderBottom: "1px solid var(--border-default)",
    }}>
      <div style={{
        maxWidth: 1280, margin: "0 auto",
        padding: "16px 32px",
        display: "flex", alignItems: "center", gap: 32,
      }}>
        <a href="#" style={{ display:"inline-flex", alignItems:"center", textDecoration:"none" }}>
          <img src="../../assets/logos/emtelco-wordmark.svg" alt="emtelco" style={{ height: 28 }} />
        </a>
        <nav style={{ display:"flex", gap: 4, flex: 1 }}>
          {navItems.map(n => (
            <button
              key={n.id}
              onMouseEnter={() => setOpen(n.id)}
              onMouseLeave={() => setOpen(null)}
              onClick={() => setOpen(open === n.id ? null : n.id)}
              style={{
                background: "transparent", border:"none",
                font:"500 14px/1 var(--font-sans)",
                color: open === n.id ? "var(--accent-cyan)" : "var(--brand-navy)",
                padding:"10px 14px", borderRadius: 8, cursor:"pointer",
                display:"inline-flex", alignItems:"center", gap: 6,
                transition: "color 150ms var(--ease-brand)",
              }}>
              {n.label}
              <i className="fa-solid fa-chevron-down" style={{ fontSize:10, opacity:.6 }} />
            </button>
          ))}
        </nav>
        <div style={{ display:"flex", gap: 10, alignItems:"center" }}>
          <button style={{
            background:"transparent", border:"none",
            color:"var(--brand-navy)", font:"500 14px/1 var(--font-sans)",
            cursor:"pointer", padding:"8px 12px",
          }}>
            <i className="fa-solid fa-globe" style={{ marginRight: 6 }}/>ES
          </button>
          <button style={{
            background:"var(--brand-navy)", color:"#fff",
            border:"none", borderRadius: 8,
            font:"600 14px/1 var(--font-sans)",
            padding:"10px 18px", cursor:"pointer",
            display:"inline-flex", alignItems:"center", gap: 8,
            transition: "background 150ms var(--ease-brand)",
          }}
          onMouseEnter={e => e.currentTarget.style.background = "var(--brand-royal)"}
          onMouseLeave={e => e.currentTarget.style.background = "var(--brand-navy)"}>
            Hablar con un asesor
            <i className="fa-solid fa-arrow-right" />
          </button>
        </div>
      </div>
    </header>
  );
}

window.EmHeader = Header;
