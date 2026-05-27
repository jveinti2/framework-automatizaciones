// ui_kits/web/Footer.jsx
function Footer() {
  const cols = [
    { h:"Servicios", links:["Consultoría","Operación","Plataforma","Diseño UX/UI","BrandVibe"] },
    { h:"Industrias", links:["Telecomunicaciones","Banca","Retail","Salud","Utilities"] },
    { h:"Nosotros",  links:["Quiénes somos","Propósito","Talento","Sala de prensa","Sostenibilidad"] },
    { h:"Recursos",  links:["Blog","Casos de éxito","Investigación","Centro de ayuda"] },
  ];
  return (
    <footer style={{
      background: "var(--surface-navy-deep, #000C49)",
      color:"#fff", padding:"64px 32px 32px",
    }}>
      <div style={{ maxWidth: 1280, margin:"0 auto" }}>
        <div style={{ display:"grid", gridTemplateColumns:"1.4fr repeat(4, 1fr)", gap: 32 }}>
          <div>
            <img src="../../assets/logos/emtelco-wordmark-white.svg" alt="emtelco" style={{ height: 32 }}/>
            <p style={{
              margin:"16px 0 0", maxWidth: 320,
              font:"400 14px/22px var(--font-sans)",
              color:"rgba(255,255,255,0.7)",
            }}>
              enamoramos personas y marcas. Operación CX omnicanal en
              Colombia, México, Ecuador y Perú.
            </p>
            <div style={{ display:"flex", gap: 10, marginTop: 20 }}>
              {["linkedin-in","instagram","facebook-f","youtube","x-twitter"].map(i =>
                <a key={i} style={{
                  width:36, height:36, borderRadius:"50%",
                  background:"rgba(255,255,255,0.08)",
                  display:"inline-flex", alignItems:"center", justifyContent:"center",
                  color:"#fff", textDecoration:"none",
                }}>
                  <i className={`fa-brands fa-${i}`}/>
                </a>
              )}
            </div>
          </div>
          {cols.map(c =>
            <div key={c.h}>
              <h4 style={{ margin:"0 0 14px", font:"700 13px/1 var(--font-sans)", letterSpacing:".06em", textTransform:"uppercase", color:"var(--accent-cyan)" }}>{c.h}</h4>
              <ul style={{ listStyle:"none", padding:0, margin:0, display:"grid", gap: 10 }}>
                {c.links.map(l =>
                  <li key={l}><a style={{ font:"500 14px/1.4 var(--font-sans)", color:"rgba(255,255,255,0.8)", textDecoration:"none" }}>{l}</a></li>
                )}
              </ul>
            </div>
          )}
        </div>

        <hr style={{ border:"none", borderTop:"1px solid rgba(255,255,255,0.12)", margin:"40px 0 20px" }}/>
        <div style={{ display:"flex", justifyContent:"space-between", flexWrap:"wrap", gap: 16 }}>
          <div style={{ display:"flex", alignItems:"center", gap: 14 }}>
            <span style={{ font:"500 12px/1.4 var(--font-sans)", color:"rgba(255,255,255,0.6)" }}>
              © 2024 emtelco S.A.S — Empresa del Grupo
            </span>
            <span style={{ display:"inline-flex", alignItems:"center", gap:8, padding:"4px 10px", borderRadius: 999, border:"1px solid rgba(255,255,255,0.18)" }}>
              <span style={{ font:"700 11px/1 var(--font-sans)", color:"var(--accent-mint)" }}>epm</span>
              <span style={{ width:1, height: 12, background:"rgba(255,255,255,0.25)" }}/>
              <span style={{ font:"600 11px/1 var(--font-sans)", color:"#fff" }}>cobranding</span>
            </span>
          </div>
          <div style={{ display:"flex", gap: 22 }}>
            {["Política de tratamiento","Términos","Cookies","Habeas data"].map(t =>
              <a key={t} style={{ font:"500 12px/1.4 var(--font-sans)", color:"rgba(255,255,255,0.6)", textDecoration:"none" }}>{t}</a>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
window.EmFooter = Footer;
