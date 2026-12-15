document.documentElement.classList.add("js");
// English <-> Spanish toggle. English lives in the HTML; Spanish lives here.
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
  "ba.bad": "Lo que encontramos",
  "ba.good": "Lo que dejamos",
  "ba.badcap": "Una corona desmoronada. Ladrillos sueltos, varilla expuesta y un conducto abierto que deja entrar la lluvia.",
  "ba.goodcap": "Corona sellada y tapa nueva. El agua, los animales y las hojas se quedan afuera.",
  "nav.faq": "Preguntas",
  "nav.quote": "Cotización",
  "hero.eyebrow": "Área de Houston · Abierto 7 días · 9am–8pm",
  "hero.h1": "Chimenea limpia. Casa segura. <span>Al estilo Texas.</span>",
  "hero.lead": "Limpieza de chimeneas, inspección y reparación de chimeneas y hogares, servicio de leños de gas, limpieza de ductos de secadora y canaletas. Una sola llamada para las partes de su casa que causan problemas serios cuando se olvidan.",
  "cta.call": "Llame al (281) 853-7564",
  "cta.quote": "Cotización gratis",
  "hero.p1": "Abierto todos los días, incluso fines de semana",
  "hero.p2": "Hablamos español",
  "hero.p3": "Chimenea, secadora y canaletas en una visita",
  "strip.1a": "7 días",
  "strip.1b": "a la semana, 9am–8pm",
  "strip.2a": "7 ciudades",
  "strip.2b": "en el área de Houston",
  "strip.3a": "3 en 1",
  "strip.3b": "chimenea, secadora, canaletas",
  "strip.4a": "Español",
  "strip.4b": "and English",
  "svc.eyebrow": "Lo que hacemos",
  "svc.h2": "Servicios pensados en una sola cosa: la seguridad de su hogar",
  "svc.g1": "Chimeneas y hogares",
  "svc.c1.t": "Limpieza de chimeneas",
  "svc.c1.d": "Quitamos hollín, creosota y basura para que su fuego queme limpio y la chimenea tire bien. La creosota es inflamable y se acumula cada vez que prende un fuego.",
  "svc.c2.t": "Inspección de chimenea y hogar",
  "svc.c2.d": "Revisión completa del hogar, regulador, conducto, corona y tapa. Le decimos claramente qué está bien, qué necesita atención y qué puede esperar.",
  "svc.c3.t": "Reparación de chimenea y hogar",
  "svc.c3.d": "Coronas agrietadas, tapas dañadas, reguladores rotos, mortero gastado y desgaste del hogar. Arreglamos lo que deja entrar agua, animales y humo.",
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
  "thanks.back": "Volver al inicio"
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
      ? "Hola, me gustaría una cotización de The Texan Cleaner."
      : "Hi, I'd like a quote from The Texan Cleaner.";
    wa.href = "https://wa.me/12818537564?text=" + encodeURIComponent(msg);
    wa.setAttribute("aria-label", lang === "es" ? "Escríbanos por WhatsApp" : "Chat with us on WhatsApp");
  }
  try { localStorage.setItem("ttc-lang", lang); } catch (e) {}
}

let saved = null;
try { saved = localStorage.getItem("ttc-lang"); } catch (e) {}
const params = new URLSearchParams(location.search);
const initial = params.get("lang") || saved;
if (initial === "es") setLang("es");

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
