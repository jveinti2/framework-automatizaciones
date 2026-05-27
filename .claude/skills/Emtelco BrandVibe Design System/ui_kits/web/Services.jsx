// ui_kits/web/Services.jsx
function Services() {
  const items = [
    { ico:"fa-handshake-angle", title:"Consultoría", body:"Diagnóstico y diseño de tu estrategia CX, customer journey y modelos operativos." },
    { ico:"fa-headset",         title:"Operación",   body:"Contact center omnicanal con +12K agentes en LatAm, voz, chat y redes." },
    { ico:"fa-microchip",       title:"Plataforma",  body:"Suite tecnológica propia: enrutamiento, IA conversacional, analítica y QA." },
    { ico:"fa-pen-ruler",       title:"Diseño UX/UI",body:"Diseño y prototipado de productos digitales centrados en el usuario." },
  ];
  return (
    <section style={{ background: "#fff", padding: "96px 32px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-end", marginBottom: 48 }}>
          <div>
            <span className="t-eyebrow">Servicios</span>
            <h2 style={{
              margin:"10px 0 0",
              font:"700 40px/48px var(--font-sans)",
              color:"var(--brand-navy)",
              letterSpacing:"-0.01em",
              maxWidth: 640,
            }}>
              Cuatro maneras de poner al cliente en el centro
            </h2>
          </div>
          <a style={{
            font:"600 14px/1 var(--font-sans)", color:"var(--brand-royal)",
            textDecoration:"none", display:"inline-flex", gap:6, alignItems:"center",
          }}>
            Ver todos los servicios <i className="fa-solid fa-arrow-right"/>
          </a>
        </div>

        <div style={{ display:"grid", gridTemplateColumns:"repeat(4, 1fr)", gap:16 }}>
          {items.map((it, i) => (
            <div key={it.title} style={{
              background: i === 0 ? "var(--brand-navy)" : "var(--surface-tint-blue)",
              color: i === 0 ? "#fff" : "var(--brand-navy)",
              borderRadius: 12, padding: 24,
              minHeight: 240, position:"relative", overflow:"hidden",
              transition:"transform 200ms var(--ease-brand)",
              cursor:"pointer",
            }}
            onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-4px)"}}
            onMouseLeave={e=>{e.currentTarget.style.transform="translateY(0)"}}>
              {/* mini blob */}
              <span style={{
                position:"absolute", right:-30, bottom:-30,
                width:120, height:120, borderRadius:"50%",
                background: i===0 ? "var(--accent-cyan)" : "var(--accent-cyan-tint)",
                opacity: i===0 ? .25 : 1,
              }}/>
              <div style={{
                width:44, height:44, borderRadius:10,
                background: i===0 ? "rgba(11,187,239,0.18)" : "#fff",
                color: i===0 ? "var(--accent-cyan)" : "var(--brand-navy)",
                display:"flex", alignItems:"center", justifyContent:"center",
                position:"relative", zIndex: 1,
              }}>
                <i className={`fa-solid ${it.ico}`} style={{ fontSize:18 }}/>
              </div>
              <h3 style={{
                margin:"24px 0 8px",
                font:"700 22px/28px var(--font-sans)",
                position:"relative", zIndex:1,
              }}>{it.title}</h3>
              <p style={{
                margin:0,
                font:"400 14px/22px var(--font-sans)",
                color: i===0 ? "rgba(255,255,255,0.85)" : "var(--text-body)",
                position:"relative", zIndex:1,
              }}>{it.body}</p>
              <a style={{
                display:"inline-flex", alignItems:"center", gap:6, marginTop:16,
                font:"600 13px/1 var(--font-sans)",
                color: i===0 ? "var(--accent-cyan)" : "var(--brand-royal)",
                position:"relative", zIndex: 1,
              }}>
                Conocer más <i className="fa-solid fa-arrow-right" style={{ fontSize:11 }}/>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
window.EmServices = Services;
