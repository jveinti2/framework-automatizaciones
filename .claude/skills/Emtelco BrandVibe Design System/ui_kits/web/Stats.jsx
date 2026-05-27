// ui_kits/web/Stats.jsx — image strip + customer logos
function Stats() {
  const logos = ["Bancolombia", "Tigo", "EPM", "Claro", "Sura", "Avianca", "Falabella"];
  return (
    <section style={{ background: "var(--surface-tint-blue)", padding:"72px 32px" }}>
      <div style={{ maxWidth: 1280, margin:"0 auto" }}>
        <div style={{ textAlign:"center", marginBottom: 32 }}>
          <span className="t-eyebrow">Marcas que confían</span>
          <h2 style={{
            margin:"8px 0 0",
            font:"600 22px/30px var(--font-sans)", color:"var(--brand-navy)",
          }}>
            Acompañamos a las empresas más queridas de LatAm
          </h2>
        </div>
        <div style={{
          display:"flex", flexWrap:"wrap", gap: 12, justifyContent:"center",
        }}>
          {logos.map(l => (
            <span key={l} style={{
              background:"#fff", borderRadius: 999,
              padding:"12px 24px",
              font:"600 14px/1 var(--font-sans)",
              color:"var(--brand-navy)",
              boxShadow:"var(--shadow-card)",
            }}>{l}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
window.EmStats = Stats;
