---
theme: default
title: Agentic Framework — emtelco
class: text-left
transition: slide-left
mdc: true
fonts:
  sans: 'Montserrat'
colorSchema: light
---

<!-- ════════ 1 · PORTADA ════════ -->
<div class="absolute inset-0" style="background: linear-gradient(135deg,#001A7B 0%,#000C49 100%)"></div>
<div class="big-e absolute -right-20 top-1/2 -translate-y-1/2" style="font-size:44rem;color:rgba(11,187,239,0.08)">e</div>
<div class="absolute right-40 top-24 w-72 h-72 rounded-full blur-3xl" style="background:rgba(11,187,239,0.22)"></div>
<div class="absolute right-72 bottom-20 w-56 h-56 rounded-full blur-3xl" style="background:rgba(29,205,93,0.18)"></div>
<div class="absolute left-16 top-12 flex items-center gap-3">
  <span class="wm text-white text-2xl">emtelco</span>
  <svg viewBox="0 0 100 90" class="w-5 h-5"><path fill="#0BBBEF" d="M50 86 L8 46 C-3 35 1 16 14 9 C26 3 38 8 45 17 L50 23 L55 17 C62 8 74 3 86 9 C99 16 103 35 92 46 Z"></path></svg>
</div>
<div class="absolute left-16 top-1/2 -translate-y-1/2 max-w-[780px]">
  <div class="eyebrow text-[#0BBBEF]">AUTOMATIZACIONES</div>
  <h1 class="serif text-white text-7xl leading-[1.02] mt-2">Agentic Framework</h1>
  <p class="serif-i text-[#33B1E7] text-3xl mt-3">Construir agentes con calidad, desde el primer día</p>
  <div class="w-16 h-1.5 bg-[#0BBBEF] rounded-full my-7"></div>
  <p class="text-[#B8C2E8] text-lg">Dónde estamos · Hacia dónde vamos · Cómo lo lograremos</p>
</div>

---
layout: full
---

<!-- ════════ 2 · DÓNDE ESTAMOS (unión 2+3) ════════ -->
<div class="absolute inset-0 bg-[#F5F7FA]">
  <div class="h-full px-16 py-10 flex flex-col">
    <div class="eyebrow text-[#0BBBEF]">01 · DÓNDE ESTAMOS</div>
    <h2 class="serif text-[#001A7B] text-4xl mt-1">Una base sólida, con espacio para evolucionar</h2>
    <p class="text-[#677489] text-lg mt-3 max-w-5xl leading-snug" v-click="1"><b class="text-[#001A7B]">Hoy construimos voice bots que funcionan.</b> El siguiente paso es <b class="text-[#002FB7]">construirlos más rápido y con la calidad incorporada desde el inicio</b>, apoyándonos en inteligencia artificial.</p>
    <div class="grid grid-cols-[1fr_auto_1fr] gap-6 items-center mt-7 flex-1">
      <div class="card-light p-7 h-full" v-click="2">
        <div class="eyebrow text-[#0BBBEF] mb-4">HOY</div>
        <ul class="space-y-3 text-[#677489] text-lg list-none pl-0">
          <li class="flex gap-3 items-center"><span class="dot"></span> Construcción artesanal</li>
          <li class="flex gap-3 items-center"><span class="dot"></span> Genesys con rol central</li>
          <li class="flex gap-3 items-center"><span class="dot"></span> Calidad como etapa final</li>
          <li class="flex gap-3 items-center"><span class="dot"></span> Cada bot desde cero</li>
        </ul>
      </div>
      <div class="i-ph-arrow-right text-4xl text-[#0BBBEF]" v-click="3"></div>
      <div class="card-navy p-7 h-full" v-click="4">
        <div class="flex items-center gap-3 mb-3"><span class="i-ph-plant text-3xl text-[#1DCD5D]"></span><span class="eyebrow text-[#1DCD5D]">LA OPORTUNIDAD</span></div>
        <div class="serif text-white text-2xl">Calidad dentro del proceso</div>
        <div class="text-[#1DCD5D] text-lg font-semibold mt-3">Cultura de producto <span class="text-[#B8C2E8] font-normal">+</span> inteligencia artificial</div>
        <div class="serif-i text-[#B8C2E8] mt-4">La calidad se construye, no se revisa al final.</div>
      </div>
    </div>
    <div class="wm absolute bottom-5 right-8 text-sm text-[#001A7B] opacity-40">emtelco</div>
  </div>
</div>

---
layout: full
---

<!-- ════════ 3 · SPEC → DESIGN → TASK LIST ════════ -->
<div class="absolute inset-0 overflow-hidden" style="background:#001A7B">
  <div class="big-e absolute -left-16 -bottom-32" style="font-size:34rem;color:rgba(255,255,255,0.04)">e</div>
  <div class="relative h-full px-16 py-10 flex flex-col">
    <div class="eyebrow text-[#0BBBEF]">02 · CÓMO LO HAREMOS</div>
    <h2 class="serif text-white text-4xl mt-1">Diseñar y construir con inteligencia artificial</h2>
    <p class="serif-i text-[#B8C2E8] text-lg mt-2">La especificación es el centro. La IA nos acompaña en cada fase: construimos agentes con agentes.</p>
    <div class="grid grid-cols-[1fr_auto_1fr_auto_1fr] gap-4 items-stretch mt-8 flex-1">
      <div class="card-step" v-click="1">
        <div class="topbar" style="background:#0BBBEF"></div>
        <div class="p-7 flex flex-col items-center text-center h-full justify-center">
          <div class="cat-chip cat-1"><span class="i-ph-pen-nib text-2xl"></span></div>
          <div class="serif text-[#001A7B] text-3xl mt-5">Spec</div>
          <div class="text-[#677489] mt-2">Qué debe hacer el agente</div>
        </div>
      </div>
      <div class="flex items-center i-ph-arrow-right text-3xl text-[#0BBBEF]" v-click="2"></div>
      <div class="card-step" v-click="3">
        <div class="topbar" style="background:#A259FE"></div>
        <div class="p-7 flex flex-col items-center text-center h-full justify-center">
          <div class="cat-chip cat-3"><span class="i-ph-compass-tool text-2xl"></span></div>
          <div class="serif text-[#001A7B] text-3xl mt-5">Design</div>
          <div class="text-[#677489] mt-2">El diseño de la solución</div>
        </div>
      </div>
      <div class="flex items-center i-ph-arrow-right text-3xl text-[#0BBBEF]" v-click="4"></div>
      <div class="card-step" v-click="5">
        <div class="topbar" style="background:#1DCD5D"></div>
        <div class="p-7 flex flex-col items-center text-center h-full justify-center">
          <div class="cat-chip cat-2"><span class="i-ph-list-checks text-2xl"></span></div>
          <div class="serif text-[#001A7B] text-3xl mt-5">Task list</div>
          <div class="text-[#677489] mt-2">Tareas accionables</div>
        </div>
      </div>
    </div>
    <div class="text-center serif-i text-[#0BBBEF] mt-6" v-click="6">Spec &nbsp;→&nbsp; Design &nbsp;→&nbsp; Task list</div>
    <div class="wm absolute bottom-5 right-8 text-sm text-white opacity-40">emtelco</div>
  </div>
</div>

---
layout: full
---

<!-- ════════ 4 · EL FLUJO (flowchart animado) ════════ -->

<script setup>
const captions = [
  '',
  'Documento técnico — el ingeniero lo deja caer. Es el punto de entrada del flujo.',
  'Especificar (spec-contrato) — dataset + evals · intención + pasos. La fuente de verdad.',
  'Diseñar plan — tipo de agente, paradigma, tools, skills, prompt… y auto-ejecuta la 1ª pasada.',
  'Ejecutar agente de código — produce una beta demo-able hoy.',
  'Ejecución de pruebas — corre el harness de evals sobre el dataset.',
  '¿Pasa pruebas? — se compara el score contra el umbral.',
  'Pasa → Notificar stakeholders (demo scrum: DEV · QA · BA, no cliente final).',
  'No pasa → Iterar prompt: barato, sin tocar el contrato.',
  'El prompt afinado vuelve a Ejecución de pruebas. Bucle rápido y económico.',
  'No sube tras N iteraciones → Escalar a ingeniero.',
  'El ingeniero reabre la spec-contrato y el ciclo automatizado arranca de nuevo.',
]
</script>

<div class="absolute inset-0" style="background:#001A7B">
  <div class="absolute opacity-0 pointer-events-none"><span v-click></span><span v-click></span><span v-click></span><span v-click></span><span v-click></span><span v-click></span><span v-click></span><span v-click></span><span v-click></span><span v-click></span><span v-click></span></div>
  <div class="h-full px-14 pt-7 pb-3 flex flex-col">
    <div class="eyebrow text-[#0BBBEF]">02 · CÓMO LO HAREMOS — EL FLUJO</div>
    <h2 class="serif text-white text-3xl mt-1 mb-1">Del diseño técnico al agente, automatizado</h2>
    <svg viewBox="0 0 900 690" class="flex-1 w-full min-h-0" font-family="Montserrat, ui-sans-serif">
      <defs>
        <marker id="ah-cyan" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#0BBBEF"/></marker>
        <marker id="ah-mint" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#1DCD5D"/></marker>
        <marker id="ah-purple" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#A259FE"/></marker>
        <marker id="ah-royal" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#5B79E8"/></marker>
      </defs>
      <g class="zone on"><rect x="95" y="62" width="710" height="500" rx="16" class="zone-box"/><text x="118" y="86" class="t-zone">Zona automatizada de SDD — primer shot e iteración del prompt corren solos</text></g>
      <path class="edge e-cyan" :class="{ on: $clicks >= 2 }" :style="{ strokeDashoffset: $clicks >= 2 ? 0 : 1 }" pathLength="1" d="M235,156 L237,218" marker-end="url(#ah-cyan)"/>
      <path class="edge e-purple" :class="{ on: $clicks >= 3 }" :style="{ strokeDashoffset: $clicks >= 3 ? 0 : 1 }" pathLength="1" d="M352,252 C 470,238 480,150 553,148" fill="none" marker-end="url(#ah-purple)"/>
      <path class="edge e-royal" :class="{ on: $clicks >= 4 }" :style="{ strokeDashoffset: $clicks >= 4 ? 0 : 1 }" pathLength="1" d="M663,206 L665,268" marker-end="url(#ah-royal)"/>
      <path class="edge e-cyan" :class="{ on: $clicks >= 5 }" :style="{ strokeDashoffset: $clicks >= 5 ? 0 : 1 }" pathLength="1" d="M665,336 L665,366" marker-end="url(#ah-cyan)"/>
      <path class="edge e-cyan" :class="{ on: $clicks >= 6 }" :style="{ strokeDashoffset: $clicks >= 6 ? 0 : 1 }" pathLength="1" d="M665,434 L665,456" marker-end="url(#ah-cyan)"/>
      <path class="edge e-mint" :class="{ on: $clicks >= 7 }" :style="{ strokeDashoffset: $clicks >= 7 ? 0 : 1 }" pathLength="1" d="M665,564 L665,606" marker-end="url(#ah-mint)"/>
      <text x="678" y="590" class="t-lbl c-mint" :class="{ on: $clicks >= 7 }">pasa</text>
      <path class="edge e-cyan" :class="{ on: $clicks >= 8 }" :style="{ strokeDashoffset: $clicks >= 8 ? 0 : 1 }" pathLength="1" d="M580,508 C 480,490 420,440 343,416" fill="none" marker-end="url(#ah-cyan)"/>
      <text x="450" y="468" class="t-lbl c-cyan" :class="{ on: $clicks >= 8 }">no pasa</text>
      <path class="edge e-cyan" :class="{ on: $clicks >= 9 }" :style="{ strokeDashoffset: $clicks >= 9 ? 0 : 1 }" pathLength="1" d="M342,394 L558,394" marker-end="url(#ah-cyan)"/>
      <path class="edge e-purple" :class="{ on: $clicks >= 10 }" :style="{ strokeDashoffset: $clicks >= 10 ? 0 : 1 }" pathLength="1" d="M235,434 L235,606" marker-end="url(#ah-purple)"/>
      <text x="150" y="526" class="t-lbl c-purple" :class="{ on: $clicks >= 10 }">no sube tras N iter.</text>
      <path class="edge e-royal dashed" :class="{ on: $clicks >= 11 }" :style="{ strokeDashoffset: $clicks >= 11 ? 0 : 1 }" pathLength="1" d="M128,646 L58,646 L58,257 L123,257" fill="none" marker-end="url(#ah-royal)"/>
      <text x="40" y="440" class="t-lbl c-royal" transform="rotate(-90 40 440)" :class="{ on: $clicks >= 11 }">reabre</text>
      <g class="node n-doc on"><rect x="130" y="92" width="210" height="60" rx="10"/><text x="150" y="118" class="t-h">Documento técnico</text><text x="150" y="138" class="t-s">el ingeniero lo deja caer</text></g>
      <g class="node n-spec" :class="{ on: $clicks >= 2 }"><rect x="125" y="220" width="227" height="74" rx="12"/><text x="145" y="248" class="t-h">Especificar (spec-contrato)</text><text x="145" y="268" class="t-s">dataset + evals</text><text x="145" y="284" class="t-s">+ intención + pasos</text></g>
      <g class="node n-plan" :class="{ on: $clicks >= 3 }"><rect x="553" y="85" width="217" height="121" rx="12"/><text x="572" y="112" class="t-h">Diseñar plan</text><text x="572" y="136" class="t-s">¿qué tipo de agente?</text><text x="572" y="152" class="t-s">¿qué características?</text><text x="572" y="168" class="t-s">paradigma · tools · skills · prompt</text><text x="572" y="192" class="t-s c-yellow">auto-ejecuta 1ª pasada</text></g>
      <g class="node n-code" :class="{ on: $clicks >= 4 }"><rect x="560" y="270" width="210" height="60" rx="10"/><text x="578" y="296" class="t-h">Ejecutar agente de código</text><text x="578" y="316" class="t-s">beta demo-able hoy</text></g>
      <g class="node n-test" :class="{ on: $clicks >= 5 }"><rect x="560" y="368" width="210" height="60" rx="10"/><text x="578" y="394" class="t-h">Ejecución de pruebas</text><text x="578" y="414" class="t-s">corre el harness de evals</text></g>
      <g class="node n-gate" :class="{ on: $clicks >= 6 }"><polygon points="665,456 752,510 665,564 578,510"/><text x="665" y="505" text-anchor="middle" class="t-h">¿pasa pruebas?</text><text x="665" y="524" text-anchor="middle" class="t-s">&gt; umbral</text></g>
      <g class="node n-test" :class="{ on: $clicks >= 8 }"><rect x="130" y="362" width="212" height="60" rx="10"/><text x="150" y="388" class="t-h">Iterar prompt</text><text x="150" y="408" class="t-s">barato, sin tocar contrato</text></g>
      <g class="node n-esc" :class="{ on: $clicks >= 10 }"><rect x="130" y="606" width="210" height="60" rx="10"/><text x="150" y="632" class="t-h">Escalar a ingeniero</text><text x="150" y="652" class="t-s">reabre la spec-contrato</text></g>
      <g class="node n-noti" :class="{ on: $clicks >= 7 }"><rect x="555" y="606" width="220" height="74" rx="10"/><text x="573" y="632" class="t-h">Notificar stakeholders</text><text x="573" y="652" class="t-s">demo scrum (DEV · QA · BA)</text><text x="573" y="668" class="t-s">no cliente final</text></g>
    </svg>
    <div class="h-9 flex items-center justify-center px-8">
      <transition name="cap">
        <div v-if="$clicks > 0" :key="$clicks" class="text-sm text-center text-[#C5CEEC]">{{ captions[$clicks] || '' }}</div>
        <div v-else class="text-xs text-[#8E9BC9]">Pulsa <kbd>→</kbd> para ver el flujo dibujarse paso a paso</div>
      </transition>
    </div>
  </div>
</div>

---
layout: full
---

<!-- ════════ 5 · DE LA IDEA A UN PILOTO ════════ -->
<div class="absolute inset-0 bg-[#F5F7FA]">
  <div class="h-full px-16 py-10 flex flex-col">
    <div class="eyebrow text-[#0BBBEF]">02 · CÓMO LO HAREMOS — EL FLUJO OBJETIVO</div>
    <h2 class="serif text-[#001A7B] text-4xl mt-1">De la idea a un piloto, en una semana</h2>
    <div class="grid grid-cols-2 gap-6 mt-7">
      <div class="card-day" v-click="1">
        <div class="flex items-start justify-between"><div class="serif text-[#001A7B] text-5xl">Día 1</div><span class="i-ph-robot text-4xl text-[#0BBBEF]"></span></div>
        <p class="text-[#677489] text-lg mt-4">Agente probable end-to-end + demo al negocio</p>
      </div>
      <div class="card-day" style="border-left-color:#1DCD5D" v-click="2">
        <div class="flex items-start justify-between"><div class="serif text-[#001A7B] text-5xl">Día 5</div><span class="i-ph-phone-call text-4xl text-[#1DCD5D]"></span></div>
        <p class="text-[#677489] text-lg mt-4">Piloto en Genesys con validaciones en continuo</p>
      </div>
    </div>
    <div class="grid grid-cols-3 gap-5 mt-6 flex-1">
      <div class="pillar flex items-center gap-4 text-left px-6" v-click="3"><span class="cat-chip cat-1 shrink-0"><span class="i-ph-flow-arrow text-2xl"></span></span><span class="text-[#001A7B] font-bold">Genesys enruta</span></div>
      <div class="pillar flex items-center gap-4 text-left px-6" v-click="4"><span class="cat-chip cat-2 shrink-0"><span class="i-ph-flask text-2xl"></span></span><span class="text-[#001A7B] font-bold">Calidad en continuo</span></div>
      <div class="pillar flex items-center gap-4 text-left px-6" v-click="5"><span class="cat-chip cat-3 shrink-0"><span class="i-ph-users-three text-2xl"></span></span><span class="text-[#001A7B] font-bold">El bot se clona</span></div>
    </div>
    <div class="wm absolute bottom-5 right-8 text-sm text-[#001A7B] opacity-40">emtelco</div>
  </div>
</div>

---
layout: full
---

<!-- ════════ 6 · DEL POC AL AGENTE ════════ -->
<div class="absolute inset-0 bg-[#F5F7FA]">
  <div class="h-full px-14 py-8 flex flex-col">
    <div class="eyebrow text-[#0BBBEF]">03 · EL MARCO AWS</div>
    <h2 class="serif text-[#001A7B] text-4xl mt-1">Del POC al agente en producción</h2>
    <p class="text-[#677489] mt-2 max-w-6xl leading-snug"><b class="text-[#001A7B]">El POC es la idea inicial.</b> <b class="text-[#002FB7]">Performance, Scalability, Security, Context y Governance</b> no son fases: son pilares transversales que deben garantizarse para llegar a un agente que entregue valor de negocio real.</p>
    <div class="grid grid-cols-[auto_auto_1fr_auto_auto] items-center gap-3 mt-5" v-click="1">
      <div class="px-5 py-3 bg-[#001A7B] text-white text-center rounded-lg"><div class="serif text-xl">POC</div><div class="text-xs text-[#B8C2E8]">idea inicial</div></div>
      <span class="i-ph-arrow-right text-2xl text-[#0BBBEF]"></span>
      <div class="px-5 py-3 bg-white border border-[#E4E7F3] text-center rounded-lg shadow-sm"><div class="eyebrow text-[#0BBBEF]">5 PILARES TRANSVERSALES</div><div class="text-[#001A7B] font-bold text-sm mt-1">Performance · Scalability · Security · Context · Governance</div></div>
      <span class="i-ph-arrow-right text-2xl text-[#0BBBEF]"></span>
      <div class="px-5 py-3 bg-[#0BBBEF] text-white text-center rounded-lg"><div class="font-bold text-sm">AI Production Agent</div><div class="text-xs italic" style="color:#E7F8FF">valor de negocio real</div></div>
    </div>
    <div class="grid grid-cols-5 gap-3 mt-6 flex-1">
      <div class="pillar" v-click="2"><span class="cat-chip cat-navy mx-auto"><span class="i-ph-gauge text-2xl"></span></span><div class="serif text-[#001A7B] text-lg mt-3">Performance</div><div class="text-[#677489] text-xs mt-1">Qué tan rápido y con qué calidad responde</div><div class="text-xs italic mt-2" style="color:#002FB7">Latencia baja; balancear modelos según la tarea</div></div>
      <div class="pillar" v-click="3"><span class="cat-chip cat-1 mx-auto"><span class="i-ph-arrows-out text-2xl"></span></span><div class="serif text-[#001A7B] text-lg mt-3">Scalability</div><div class="text-[#677489] text-xs mt-1">Capacidad de crecer sin degradar</div><div class="text-xs italic mt-2" style="color:#0BBBEF">Picos, concurrencia, rate limit; costo proporcional al uso</div></div>
      <div class="pillar" v-click="4"><span class="cat-chip cat-2 mx-auto"><span class="i-ph-shield-check text-2xl"></span></span><div class="serif text-[#001A7B] text-lg mt-3">Security</div><div class="text-[#677489] text-xs mt-1">Datos, prompt injection y accesos</div><div class="text-xs italic mt-2" style="color:#1DCD5D">Validar I/O, redactar PII, guardrails, IAM por agente</div></div>
      <div class="pillar" v-click="5"><span class="cat-chip cat-3 mx-auto"><span class="i-ph-book-open text-2xl"></span></span><div class="serif text-[#001A7B] text-lg mt-3">Context</div><div class="text-[#677489] text-xs mt-1">La información correcta en el momento correcto</div><div class="text-xs italic mt-2" style="color:#A259FE">RAG, memoria y manejo de ventanas de contexto</div></div>
      <div class="pillar" v-click="6"><span class="cat-chip cat-5 mx-auto"><span class="i-ph-scales text-2xl"></span></span><div class="serif text-[#001A7B] text-lg mt-3">Governance</div><div class="text-[#677489] text-xs mt-1">Control, auditoría y cumplimiento</div><div class="text-xs italic mt-2" style="color:#002FB7">Versionado de agentes y prompts, trazabilidad, chargeback</div></div>
    </div>
    <div class="wm absolute bottom-3 right-8 text-sm text-[#001A7B] opacity-40">emtelco</div>
  </div>
</div>

---
layout: full
---

<!-- ════════ 7 · CIERRE ════════ -->
<div class="absolute inset-0" style="background: linear-gradient(135deg,#001A7B 0%,#000C49 100%)"></div>
<div class="big-e absolute -left-20 -bottom-40" style="font-size:46rem;color:rgba(11,187,239,0.07)">e</div>
<div class="absolute right-24 top-20 w-72 h-72 rounded-full blur-3xl" style="background:rgba(162,89,254,0.16)"></div>
<div class="absolute left-16 top-1/2 -translate-y-1/2 max-w-[860px]">
  <div class="flex items-center gap-3 mb-6">
    <svg viewBox="0 0 100 90" class="w-8 h-8"><path fill="#0BBBEF" d="M50 86 L8 46 C-3 35 1 16 14 9 C26 3 38 8 45 17 L50 23 L55 17 C62 8 74 3 86 9 C99 16 103 35 92 46 Z"></path></svg>
    <span class="eyebrow text-[#0BBBEF]">NUESTRO NORTE</span>
  </div>
  <h1 class="serif text-white text-6xl leading-tight">Agentes completos, con calidad y probables desde el primer día.</h1>
  <div class="w-16 h-1.5 bg-[#0BBBEF] rounded-full my-7"></div>
  <p class="serif-i text-[#33B1E7] text-xl">Iteración · Cultura de producto · Inteligencia artificial</p>
  <p class="text-[#8E9BC9] text-sm mt-10 flex items-center gap-2">Agentic Framework · Automatizaciones · <span class="wm text-white opacity-90">emtelco</span></p>
</div>
