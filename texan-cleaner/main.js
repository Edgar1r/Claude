document.documentElement.classList.add("js");
// Spanish strings. /es/index.html is built from these; the thank-you page uses them live.
const ES = {
  "skip": "Ir al contenido",
  "nav.services": "Servicios",
  "nav.areas": "Áreas",
  "nav.work": "Trabajos",
  "why.cap": "Un ducto de secadora real que encontramos en un techo del área de Houston. Esa pelusa es combustible.",
  "work.eyebrow": "Nuestro trabajo",
  "work.h2": "Casas reales. Trabajos reales. Nada de fotos de catálogo.",
  "work.1": "Cubierta y tapa de chimenea",
  "work.2": "Corona sellada y tapa nueva",
  "work.3": "Puertas de vidrio nuevas",
  "work.4": "Chimenea de gas funcionando de nuevo",
  "work.5": "Nido de pájaro tapando un ducto de secadora",
  "work.6": "Lista para la temporada",
  "work.7": "Instalación de tapa de chimenea",
  "work.8": "Servicio de leños de gas",
  "nav.faq": "Preguntas",
  "nav.quote": "Cotización",
  "hero.eyebrow": "Área de Houston · 7 años · Más de 1,000 trabajos · Abierto 7 días",
  "hero.h1": "Chimenea limpia. Casa segura. <span>Al estilo Texas.</span>",
  "hero.lead": "Limpieza de chimeneas, inspección y reparación de chimeneas y hogares, servicio de leños de gas, limpieza de ductos de secadora y canaletas. Una sola llamada para las partes de su casa que causan problemas serios cuando se olvidan.",
  "cta.call": "Llame al (281) 853-7564",
  "cta.quote": "Cotización gratis",
  "hero.p1": "Abierto todos los días, de 9am a 8pm, incluso fines de semana",
  "hero.p2": "Hablamos español",
  "hero.p3": "Chimenea, secadora y canaletas en una visita",
  "strip.1a": "7 años",
  "strip.1b": "de experiencia",
  "strip.2a": "+1,000 trabajos",
  "strip.2b": "hechos en Houston",
  "strip.3a": "Top Pro",
  "strip.3b": "en Thumbtack, 2025",
  "strip.4a": "100%",
  "strip.4b": "de respuesta en Yelp",
  "svc.eyebrow": "Lo que hacemos",
  "svc.h2": "Servicios pensados en una sola cosa: la seguridad de su hogar",
  "svc.g1": "Chimeneas y hogares",
  "svc.c1.t": "Limpieza de chimeneas",
  "svc.c1.d": "Quitamos hollín, creosota y basura para que su fuego queme limpio y la chimenea tire bien. La creosota es inflamable y se acumula cada vez que prende un fuego.",
  "svc.c2.t": "Inspección de chimenea y hogar",
  "svc.c2.d": "Revisión completa del hogar, regulador, conducto, corona y tapa. Le decimos claramente qué está bien, qué necesita atención y qué puede esperar.",
  "svc.c3.t": "Reparación de chimenea y hogar",
  "svc.c3.d": "Coronas agrietadas, tapas dañadas, reguladores rotos, mortero gastado y desgaste del hogar. Arreglamos lo que deja entrar agua, animales y humo, e instalamos tapas, cubiertas y puertas de vidrio nuevas.",
  "svc.c4.t": "Servicio de leños de gas e insertos",
  "svc.c4.d": "Inspección y reparación de leños de gas e insertos. ¿Piloto que falla, flama débil, olores raros o no prende? Encontramos la causa.",
  "svc.g2": "Ductos de secadora y canaletas",
  "svc.d1.t": "Limpieza de ducto de secadora",
  "svc.d1.d": "La pelusa acumulada es una de las causas principales de incendios de secadoras. Un ducto limpio también seca la ropa más rápido y gasta menos luz.",
  "svc.d2.t": "Limpieza de canaletas",
  "svc.d2.d": "Sacamos hojas, agujas de pino y suciedad, y destapamos los bajantes. Así las tormentas de Houston drenan lejos de su techo, paredes y cimientos.",
  "svc.d3.t": "Reparación de canaletas",
  "svc.d3.d": "Tramos caídos, uniones con fugas, soportes sueltos y bajantes rotos: los reparamos para que sus canaletas vuelvan a funcionar.",
  "svc.bundle.t": "Todo junto. Ahorre una visita.",
  "svc.bundle.d": "Chimenea, ducto de secadora y canaletas en una sola visita. Pregunte por el precio del paquete.",
  "svc.bundle.b": "Pedir cotización del paquete",
  "why.eyebrow": "Por qué importa",
  "why.h2": "Las partes de la casa que nunca revisa son las que causan incendios e inundaciones.",
  "why.p": "Nadie se sube al techo a revisar el conducto. Nadie mueve la secadora para ver el ducto. Por eso los problemas se esconden hasta que salen caros, o peligrosos.",
  "why.p2": "La Asociación Nacional de Protección contra Incendios (NFPA) recomienda inspeccionar chimeneas, hogares y ductos <strong>por lo menos una vez al año</strong>. Nosotros se lo hacemos fácil.",
  "step.1t": "Llame o mande mensaje",
  "step.1d": "Díganos qué necesita. Contestamos de 9am a 8pm, los siete días.",
  "step.2t": "Agendamos rápido",
  "step.2d": "Escoja el horario que le quede, incluso fines de semana.",
  "step.3t": "Hacemos el trabajo bien",
  "step.3d": "Protegemos su casa, controlamos el polvo y hacemos el trabajo como debe ser.",
  "step.4t": "Usted ve los resultados",
  "step.4d": "Le explicamos qué encontramos y qué hicimos.",
  "areas.eyebrow": "Áreas de servicio",
  "areas.h2": "Orgullosamente sirviendo el área de Houston",
  "areas.note": "¿Está cerca pero no ve su ciudad? Llámenos. Le decimos honestamente si podemos llegar.",
  "faq.eyebrow": "Preguntas",
  "faq.h2": "Respuestas directas",
  "faq.q1": "¿Cada cuánto hay que limpiar la chimenea?",
  "faq.a1": "Inspección por lo menos una vez al año. Si usa leña seguido, normalmente también necesita limpieza cada año. El mejor momento es a principios del otoño, antes de prender el primer fuego.",
  "faq.q2": "Casi no uso la chimenea en Texas. ¿Aun así lo necesito?",
  "faq.a2": "Sí. Las chimeneas sin uso juntan nidos, hojas y animales, y la humedad de Houston daña el ladrillo. Una inspección rápida detecta daños de agua y bloqueos antes del primer frente frío.",
  "faq.q3": "¿Cómo sé si mi ducto de secadora necesita limpieza?",
  "faq.a3": "La ropa necesita más de un ciclo para secarse. La secadora se siente muy caliente por fuera. Huele a quemado, o la tapa de afuera casi no se abre. Cualquiera de estas señales quiere decir que ya es hora.",
  "faq.q4": "¿Cada cuánto hay que limpiar las canaletas?",
  "faq.a4": "Por lo menos dos veces al año. Las casas con muchos árboles, sobre todo pinos y robles, pueden necesitarlo más seguido. Las canaletas tapadas se desbordan sobre las paredes y los cimientos.",
  "faq.q5": "¿Trabajan fines de semana?",
  "faq.a5": "Sí. Abrimos de lunes a domingo, de 9am a 8pm.",
  "faq.q6": "Do you speak English?",
  "faq.a6": "Yes! Call or text us at (281) 853-7564.",
  "quote.eyebrow": "Cotización",
  "quote.h2": "Pongamos su casa segura y limpia.",
  "quote.p": "Llene este formulario y le respondemos pronto. ¿Quiere respuesta ahora mismo? Llame o mande mensaje.",
  "quote.hours": "Lunes–Domingo · 9:00am–8:00pm",
  "quote.text": "Mejor mándenos un mensaje",
  "f.name": "Nombre",
  "f.phone": "Teléfono",
  "f.city": "Ciudad",
  "f.choose": "Escoja…",
  "f.other": "Otra",
  "f.email": "Correo (opcional)",
  "f.need": "¿Qué necesita?",
  "f.msg": "¿Algo más que debamos saber?",
  "f.send": "Enviar solicitud",
  "f.fine": "Solo usamos sus datos para responder a su solicitud.",
  "ft.contact": "Contacto",
  "ft.hours": "Lun–Dom · 9am–8pm",
  "ft.s1": "Limpieza, inspección y reparación de chimeneas",
  "ft.s2": "Leños de gas e insertos",
  "ft.s3": "Limpieza de ductos de secadora",
  "ft.s4": "Limpieza y reparación de canaletas",
  "wa.label": "Escríbanos",
  "mb.call": "Llamar",
  "mb.text": "Mensaje",
  "mb.quote": "Cotizar",
  "thanks.h1": "¡Gracias! Recibimos su solicitud.",
  "thanks.p": "Le contactaremos pronto. ¿Lo necesita hoy? Llame o mande mensaje al (281) 853-7564.",
  "thanks.back": "Volver al inicio",
  "hero.tt": "<b>4.5 en Thumbtack</b> · 45 reseñas · Top Pro 2025",
  "ba.before": "Antes",
  "ba.after": "Después",
  "ba.note": "Mueva el control. Antes, una corona desmoronada y el conducto abierto; después, la corona sellada y una tapa nueva.",
  "work.9": "Canaletas limpias",
  "work.10": "Instalación de protector de canaletas",
  "work.11": "Chimenea de leña quemando limpio",
  "work.12": "Inserto de gas funcionando bien",
  "nav.reviews": "Reseñas",
  "rv.eyebrow": "Reseñas",
  "rv.h2": "Lo que dicen los clientes en Houston",
  "rv.sum": "45 reseñas en Thumbtack · Contratados 119 veces · Top Pro 2025",
  "rv.hired": "Contratado en Thumbtack",
  "rv.note": "Reseñas reales, copiadas palabra por palabra de clientes en Thumbtack y Yelp. Los clientes las escribieron en inglés.",
  "rv.all": "Ver las 45 reseñas en Thumbtack",
  "ab.eyebrow": "Quiénes somos",
  "ab.h2": "7 años cuidando hogares en Houston",
  "ab.p1": "Desde hace 7 años, Cesar Carballo y su equipo atienden a familias en Houston y sus alrededores. Nuestro equipo se mantiene al día con las técnicas, productos, equipo y normas de seguridad más recientes.",
  "ab.p2": "Cuente con un trabajo bien hecho, comunicación clara y respeto por su casa. Le explicamos lo que encontramos antes de arreglar cualquier cosa.",
  "ab.f1t": "Antecedentes verificados",
  "ab.f1d": "Verificación de antecedentes del dueño hecha por Thumbtack",
  "ab.f2t": "Top Pro de Thumbtack 2025",
  "ab.f2d": "Entre los profesionales mejor calificados y más populares",
  "ab.f3t": "Respuesta rápida",
  "ab.f3d": "100% de respuesta en Yelp. Abierto 7 días, fines de semana también",
  "ab.f4t": "Fácil de pagar",
  "ab.f4d": "Efectivo, cheque, tarjeta de crédito, Cash App y Zelle",
  "faq.q7": "¿Cuánto tiempo llevan haciendo esto?",
  "faq.a7": "7 años y más de 1,000 trabajos. Somos Top Pro de Thumbtack en 2025.",
  "faq.q8": "¿Cómo puedo pagar?",
  "faq.a8": "Efectivo, cheque, tarjeta de crédito, Cash App o Zelle. Lo que le sea más fácil.",
  "tb.rate": "<b>4.5</b> Thumbtack (45) · <b>4.2</b> Yelp (59) · Top Pro 2025",
  "tb.info": "Abierto 7 días · 9am–8pm · Hablamos español",
  "hp.count": "45 reseñas en Thumbtack",
  "hp.b1": "🏆 Top Pro 2025",
  "hp.b2": "🛡️ Antecedentes verificados",
  "hp.b3": "📅 7 años",
  "rv.morebtn": "Ver 11 reseñas más",
  "rv.yelp": "Ver las 59 reseñas en Yelp",
  "coin.tt": "Thumbtack<br>Verificado",
  "coin.ttb": "Top Pro<br>2025",
  "coin.y": "Yelp<br>Reclamado ✓",
  "coin.yb": "59 reseñas<br>en Yelp",
  "coin.b": "Antecedentes<br>Verificados",
  "coin.bb": "Trabajos<br>hechos",
  "rv.yelpby": "Reseña en Yelp",
  "hp.ycount": "59 reseñas en Yelp · Negocio reclamado",
  "rv.ysum": "59 reseñas en Yelp · 100% de respuesta",
  "hp.b4": "🔧 Más de 1,000 trabajos"
};

const nodes = document.querySelectorAll("[data-i18n]");
const EN = {};
nodes.forEach(n => { EN[n.dataset.i18n] = n.innerHTML; });

const toggle = document.getElementById("langToggle");
const formLang = document.getElementById("formLang");

function setLang(lang) {
  const dict = lang === "es" ? ES : EN;
  nodes.forEach(n => {
    const v = dict[n.dataset.i18n];
    if (v !== undefined) n.innerHTML = v;
  });
  document.documentElement.lang = lang;
  if (toggle) {
    toggle.textContent = lang === "es" ? "EN" : "ES";
    toggle.setAttribute("aria-label", lang === "es" ? "View in English" : "Ver en español");
  }
  if (formLang) formLang.value = lang;
  const wa = document.getElementById("waBtn");
  if (wa) {
    const msg = lang === "es"
      ? "Hola, me gustaría una cotización de Cleaner Texan."
      : "Hi, I'd like a quote from Cleaner Texan.";
    wa.href = "https://wa.me/12818537564?text=" + encodeURIComponent(msg);
    wa.setAttribute("aria-label", lang === "es" ? "Escríbanos por WhatsApp" : "Chat with us on WhatsApp");
  }
}

// The English page lives at / and the Spanish page at /es/. Pages without their
// own Spanish copy (the thank-you page) switch with ?lang=es.
const params = new URLSearchParams(location.search);
if (params.get("lang") === "es" && document.documentElement.lang !== "es") setLang("es");

if (toggle) {
  toggle.addEventListener("click", () => {
    setLang(document.documentElement.lang === "es" ? "en" : "es");
  });
}

const yr = document.getElementById("yr");
if (yr) yr.textContent = new Date().getFullYear();

// Scroll-in animation for service cards (staggered)
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const group = [...e.target.parentElement.children];
      e.target.style.transitionDelay = (group.indexOf(e.target) * 90) + "ms";
      e.target.classList.add("in");
      io.unobserve(e.target);
    });
  }, { threshold: 0.15 });
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("in"));
}

// Before / after slider
const ba = document.getElementById("baSlider");
if (ba) {
  const r = ba.querySelector(".ba-range");
  r.addEventListener("input", () => ba.style.setProperty("--pos", r.value + "%"));
}

// Rising embers over the hero fire
(function () {
  const c = document.getElementById("embers");
  if (!c || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const ctx = c.getContext("2d");
  let w, h, dpr, parts = [];
  function size() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    w = c.clientWidth; h = c.clientHeight;
    c.width = w * dpr; c.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function spawn() {
    return { x: w * (0.35 + Math.random() * 0.65), y: h + 10, r: 0.8 + Math.random() * 2.2,
      vy: 0.4 + Math.random() * 1.1, vx: (Math.random() - 0.5) * 0.4, life: 0, max: 220 + Math.random() * 260,
      hue: 18 + Math.random() * 25 };
  }
  size(); addEventListener("resize", size);
  const count = innerWidth < 700 ? 28 : 60;
  for (let i = 0; i < count; i++) { const p = spawn(); p.y = Math.random() * h; p.life = Math.random() * p.max; parts.push(p); }
  let visible = true;
  new IntersectionObserver(e => { visible = e[0].isIntersecting; }).observe(c);
  (function tick(t) {
    if (visible) {
      ctx.clearRect(0, 0, w, h);
      for (const p of parts) {
        p.life++; p.y -= p.vy; p.x += p.vx + Math.sin((p.life + p.r * 50) / 30) * 0.3;
        const k = 1 - p.life / p.max;
        if (k <= 0 || p.y < -10) Object.assign(p, spawn());
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue},100%,60%,${Math.max(k, 0) * 0.9})`;
        ctx.shadowColor = `hsla(${p.hue},100%,55%,1)`; ctx.shadowBlur = 8;
        ctx.fill();
      }
    }
    requestAnimationFrame(tick);
  })();
})();

// Reviews: show the rest
const rvMore = document.getElementById("rvMore");
if (rvMore) rvMore.addEventListener("click", () => {
  const g = document.querySelector(".rv-grid");
  g.classList.add("open");
  g.querySelectorAll(".rv-more").forEach(el => el.classList.add("in"));
  rvMore.remove();
});

// Live flames on the gas logs (hero background)
(function () {
  const c = document.getElementById("flames"), img = document.querySelector(".hero-bg img");
  if (!c || !img || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const ctx = c.getContext("2d"), IW = 1599, IH = 1200;
  // burner line in photo pixels
  const X0 = 360, X1 = 1270, BY = 790;
  let w, h, sc, ox, oy, parts = [];
  const sprites = [[255,250,220],[255,200,90],[255,130,30],[220,60,15],[110,170,255]].map(([r,g,b]) => {
    const s = document.createElement("canvas"); s.width = s.height = 64; const x = s.getContext("2d");
    const gr = x.createRadialGradient(32,32,0,32,32,32);
    gr.addColorStop(0,`rgba(${r},${g},${b},1)`); gr.addColorStop(.4,`rgba(${r},${g},${b},.55)`); gr.addColorStop(1,`rgba(${r},${g},${b},0)`);
    x.fillStyle = gr; x.fillRect(0,0,64,64); return s;
  });
  function size() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    w = c.clientWidth; h = c.clientHeight; c.width = w*dpr; c.height = h*dpr; ctx.setTransform(dpr,0,0,dpr,0,0);
    sc = Math.max(w/IW, h/IH); ox = (w - IW*sc)/2; oy = (h - IH*sc)/2;
  }
  function spawn(p) {
    p = p || {};
    const u = Math.random();
    p.x = X0 + (X1-X0)*u + (Math.random()-.5)*30;
    p.y = BY + Math.random()*20;
    p.life = 0; p.max = 45 + Math.random()*70;
    p.vy = 2.2 + Math.random()*3.2; p.vx = (Math.random()-.5)*.8;
    p.r = 30 + Math.random()*40; p.seed = Math.random()*1000;
    p.blue = Math.random() < .12;
    return p;
  }
  size(); addEventListener("resize", size);
  const N = innerWidth < 700 ? 160 : 320;
  for (let i=0;i<N;i++){ const p=spawn(); p.life=Math.random()*p.max; parts.push(p); }
  let vis = true; new IntersectionObserver(e => { vis = e[0].isIntersecting; }).observe(c);
  let t = 0;
  (function tick() {
    if (vis) {
      t++;
      ctx.clearRect(0,0,w,h);
      ctx.globalCompositeOperation = "lighter";
      for (const p of parts) {
        p.life++;
        const k = p.life/p.max;
        if (k >= 1) { spawn(p); continue; }
        p.y -= p.vy*(1+k*.6);
        p.x += p.vx + Math.sin((t+p.seed)*.12)*1.4*k + Math.sin((t*.03)+p.x*.01)*.8;
        const rad = p.r*(1-k*.75)*sc*1.35;
        let spr;
        if (p.blue && k < .25) spr = sprites[4];
        else spr = sprites[k<.15?0:k<.4?1:k<.7?2:3];
        ctx.globalAlpha = (k<.1? k*10 : 1-k) * .45;
        ctx.drawImage(spr, ox + p.x*sc - rad, oy + p.y*sc - rad, rad*2, rad*2);
      }
      ctx.globalAlpha = 1; ctx.globalCompositeOperation = "source-over";
    }
    requestAnimationFrame(tick);
  })();
})();
