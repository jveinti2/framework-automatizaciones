// ui_kits/web/Hero.jsx — Marketing hero
function Hero() {
  return (
    <section style={{
      position: "relative",
      background: "var(--brand-navy)",
      color: "#fff",
      overflow: "hidden",
      borderRadius: "0 0 24px 24px",
    }}>
      {/* big "e" watermark */}
      <span style={{
        position:"absolute", left:-80, bottom:-180,
        font:"800 720px/1 var(--font-sans)",
        color: "rgba(255,255,255,0.05)",
        letterSpacing:"-0.06em", userSelect:"none",
      }}>e</span>

      {/* color pills */}
      <span style={{ position:"absolute", right:80, top:60, width:120, height:120, borderRadius:"50%", background:"var(--accent-cyan)", opacity:.55, filter:"blur(2px)" }}/>
      <span style={{ position:"absolute", right:260, top:200, width:60, height:140, borderRadius:999, background:"var(--accent-mint)", opacity:.7 }}/>
      <span style={{ position:"absolute", right:40, bottom:60, width:200, height:60, borderRadius:999, background:"var(--accent-cyan-soft)", opacity:.45 }}/>
      <span style={{ position:"absolute", right:160, bottom:140, width:80, height:80, borderRadius:"50%", background:"var(--accent-purple)", opacity:.35 }}/>

      <div style={{
        position:"relative",
        maxWidth: 1280, margin: "0 auto",
        padding: "80px 32px 96px",
        display:"grid", gridTemplateColumns:"1.2fr 1fr", gap: 64, alignItems:"center",
      }}>
        <div>
          <span style={{
            display:"inline-flex", alignItems:"center", gap:8,
            background: "rgba(11,187,239,0.18)",
            color:"var(--accent-cyan)",
            padding:"6px 14px", borderRadius: 999,
            font:"600 12px/1 var(--font-sans)",
            textTransform:"uppercase", letterSpacing:".06em",
          }}>
            <span style={{ width:6, height:6, borderRadius:"50%", background:"var(--accent-cyan)" }}/>
            Customer experience
          </span>
          <h1 style={{
            margin: "20px 0 16px",
            font:"700 56px/64px var(--font-sans)",
            letterSpacing:"-0.015em",
          }}>
            Enamoramos personas <br/>
            <span style={{ color:"var(--accent-cyan)" }}>y marcas.</span>
          </h1>
          <p style={{
            margin: 0, maxWidth: 520,
            font:"400 18px/28px var(--font-sans)",
            color: "rgba(255,255,255,0.82)",
          }}>
            Diseñamos y operamos experiencias de cliente omnicanal —
            voz, chat, WhatsApp, redes y journey digital — con la
            calidez de una conversación real y la solidez de una
            plataforma a escala.
          </p>
          <div style={{ display:"flex", gap:12, marginTop:28 }}>
            <button style={{
              background:"#fff", color:"var(--brand-navy)", border:"none",
              borderRadius:8, padding:"14px 22px",
              font:"600 15px/1 var(--font-sans)", cursor:"pointer",
              display:"inline-flex", alignItems:"center", gap:8,
            }}>
              Hablar con un asesor <i className="fa-solid fa-arrow-right"/>
            </button>
            <button style={{
              background:"transparent", color:"#fff",
              border:"1.5px solid rgba(255,255,255,0.45)",
              borderRadius:8, padding:"14px 22px",
              font:"600 15px/1 var(--font-sans)", cursor:"pointer",
              display:"inline-flex", alignItems:"center", gap:8,
            }}>
              <i className="fa-solid fa-play" style={{ fontSize:11 }}/>
              Ver el caso BrandVibe
            </button>
          </div>
          <div style={{ display:"flex", gap:32, marginTop:48 }}>
            {[["+30 años","de experiencia CX"],["+12K","agentes activos"],["99.8%","SLA promedio"]].map(([n,l]) =>
              <div key={l}>
                <div style={{ font:"700 30px/1 var(--font-sans)", color:"var(--accent-cyan)" }}>{n}</div>
                <div style={{ marginTop:6, font:"500 13px/18px var(--font-sans)", color:"rgba(255,255,255,0.7)" }}>{l}</div>
              </div>
            )}
          </div>
        </div>

        {/* photo + glass cards */}
        <div style={{ position:"relative", height: 460 }}>
          <div style={{
            position:"absolute", inset:0,
            borderRadius:20, overflow:"hidden",
            background:"#001A7B",
          }}>
            <img src="../../assets/photos/agent-1.png" alt=""
              style={{ width:"100%", height:"100%", objectFit:"cover", mixBlendMode:"luminosity", opacity:.95 }}/>
            <div style={{
              position:"absolute", inset:0,
              background:"linear-gradient(180deg, rgba(0,26,123,0.0) 30%, rgba(0,26,123,0.85) 100%)",
            }}/>
          </div>

          <div style={{
            position:"absolute", left:24, bottom:24, right:24,
            display:"grid", gridTemplateColumns:"1fr 1fr", gap:12,
          }}>
            <div className="glass-card" style={{ padding:16 }}>
              <div style={{ font:"700 18px/22px var(--font-sans)" }}>Diseño UX</div>
              <div style={{ font:"500 12px/16px var(--font-sans)", opacity:.85, marginTop:4 }}>
                Centrado en personas
              </div>
            </div>
            <div className="glass-card" style={{ padding:16 }}>
              <div style={{ font:"700 18px/22px var(--font-sans)" }}>Operación</div>
              <div style={{ font:"500 12px/16px var(--font-sans)", opacity:.85, marginTop:4 }}>
                Omnicanal 24/7
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

window.EmHero = Hero;
