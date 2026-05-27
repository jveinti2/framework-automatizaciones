// ui_kits/web/CtaBlock.jsx
function CtaBlock() {
  return (
    <section style={{ padding:"80px 32px", background:"#fff" }}>
      <div style={{
        maxWidth: 1280, margin:"0 auto",
        background:"var(--brand-navy)", color:"#fff",
        borderRadius: 20, padding:"56px 64px",
        position:"relative", overflow:"hidden",
        display:"grid", gridTemplateColumns:"1.4fr 1fr", gap: 48, alignItems:"center",
      }}>
        <span style={{ position:"absolute", right:-60, top:-60, width:240, height:240, borderRadius:"50%", background:"var(--accent-cyan)", opacity:.18 }}/>
        <span style={{ position:"absolute", right:120, bottom:-40, width:140, height:140, borderRadius:"50%", background:"var(--accent-mint)", opacity:.22 }}/>

        <div style={{ position:"relative" }}>
          <h2 style={{ margin:0, font:"700 36px/44px var(--font-sans)", letterSpacing:"-0.01em" }}>
            ¿Listos para enamorar a sus clientes?
          </h2>
          <p style={{ margin:"14px 0 0", font:"400 17px/26px var(--font-sans)", color:"rgba(255,255,255,0.82)", maxWidth: 520 }}>
            Cuéntanos un poco sobre tu marca y diseñamos juntos la próxima
            experiencia que tu cliente nunca olvidará.
          </p>
        </div>

        <form style={{
          position:"relative", display:"grid", gap: 12,
          background:"rgba(255,255,255,0.08)",
          backdropFilter:"blur(12px)",
          padding: 20, borderRadius: 14,
          border:"1px solid rgba(255,255,255,0.18)",
        }}>
          <input placeholder="Nombre" style={inp}/>
          <input placeholder="Correo corporativo" style={inp}/>
          <input placeholder="Empresa" style={inp}/>
          <button style={{
            background:"var(--accent-cyan)", color:"var(--brand-navy)",
            border:"none", borderRadius: 8, padding:"12px 18px",
            font:"700 14px/1 var(--font-sans)", cursor:"pointer",
            display:"inline-flex", alignItems:"center", justifyContent:"center", gap:8,
          }}>
            Solicitar demo <i className="fa-solid fa-arrow-right"/>
          </button>
        </form>
      </div>
    </section>
  );
}

const inp = {
  background:"rgba(255,255,255,0.10)",
  border:"1px solid rgba(255,255,255,0.22)",
  borderRadius: 8, padding:"12px 14px",
  font:"400 14px/1 var(--font-sans)", color:"#fff",
  outline:"none",
};

window.EmCta = CtaBlock;
