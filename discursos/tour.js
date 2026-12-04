/* ---------- Recorrido guiado (tutorial) de CRABS ----------
   Se muestra una vez a cada persona en cada celular la primera vez que entra a esta versión.
   Se puede repetir desde Apariencia → "Ver el recorrido de la app". */
const TOUR_VER = "2";
const tourVisto = () => { try { return localStorage.getItem("crabs_tour_" + TOUR_VER + "_" + (localStorage.getItem("dtb_uid") || "x")) === "1"; } catch (e) { return true; } };
const tourMarcar = () => { try { localStorage.setItem("crabs_tour_" + TOUR_VER + "_" + (localStorage.getItem("dtb_uid") || "x"), "1"); } catch (e) {} };

const TOUR_TIPS = {
  t: "Tips para el día a día",
  x: `<ul class="tr-ul">
    <li><b>Para entrar:</b> escribe 3 letras de tu nombre, tócalo y marca tu PIN. La app te deja dentro hasta 30 días.</li>
    <li><b>Tu PIN es personal:</b> no lo compartas. Si fallas 5 veces seguidas, espera 15 minutos.</li>
    <li><b>Instálala como app:</b> en iPhone, Safari → Compartir → <i>Agregar a inicio</i>. En Android, Chrome → menú ⋮ → <i>Instalar app</i>.</li>
    <li><b>Compartir:</b> donde veas el ícono de compartir, mandas una imagen lista para WhatsApp.</li>
  </ul>`
};

function pasosHub() {
  const nombre = (typeof ETIQ !== "undefined" && ETIQ && !/admin/i.test(ETIQ)) ? ", " + String(ETIQ).split(" ")[0] : "";
  return [
    { t: `¡Bienvenido a CRABS${nombre}!`, x: "Es la app de la Congregación Tierra Baja para organizar discursos, reuniones, predicación e informes. En un minuto te muestro dónde está todo. Toca <b>Siguiente</b>." },
    { sel: "#hello", t: "Tu inicio", x: "Aquí te saluda con tu nombre y tu rol. Desde cualquier sección vuelves aquí con la flecha <b>‹</b> de arriba." },
    { sel: "#hubweek .hweek, #hubweek", t: "Esta semana", x: "Lo más importante de los próximos días: la reunión entre semana, el discurso del sábado y las asambleas. <b>Verde</b> es que está listo; <b>naranja o rojo</b>, que falta algo." },
    { sel: '[data-sec="disc"]', t: "Discursos públicos", x: "El programa de los sábados de tu horario: orador, bosquejo, confirmación y canción. Toca un sábado para verlo o editarlo." },
    { sel: '[data-sec="reu"]', t: "Reuniones", x: "<b>Vida y Ministerio</b> (el programa se trae de JW y se asigna aquí), <b>acomodadores</b> y <b>asistencia</b>. Cada semana se comparte como imagen o PDF por WhatsApp." },
    { sel: '[data-sec="pred"]', t: "Predicación", x: "Las salidas de la semana con su capitán y punto de encuentro, y los territorios con mapa." },
    { sel: '[data-sec="inf"]', t: "Informes", x: "El informe mensual por grupo: quién falta por entregar, totales para la sucursal y la tarjeta S-88." },
    { sel: '[data-sec="rec"]', t: "Recordatorios", x: "Aseo por grupos, eventos (asambleas, visita del superintendente, Conmemoración) y el <b>tablero de anuncios</b> con cartas y documentos." },
    { sel: '[data-sec="pub"]', t: "Publicadores", x: "Los hermanos, grupos de servicio y privilegios. Los administradores también crean aquí los accesos a la app." },
    { sel: "#hubnext .hweek, #hubnext", t: "Lo que viene", x: "Tus próximas asignaciones y la cuenta regresiva de los eventos." },
    { sel: "#hub .btnTema", t: "Apariencia y seguridad", x: "Modo claro u oscuro, <b>tamaño de la letra</b> (como en JW Library) y cerrar tu sesión en otros celulares. Aquí también puedes <b>repetir este recorrido</b>." },
    { sel: "#hubBell", t: "Avisos", x: "Cuando alguien cambia una asignación o un programa, aparece aquí con un número." },
    { sel: "#hubSalir", t: "Salir", x: "Cierra tu sesión en este celular. Úsalo si el celular no es tuyo." },
    TOUR_TIPS
  ];
}
function pasosMie() {
  const n = (typeof CG !== "undefined" && CG.me && CG.me.nombre) ? ", " + CG.me.nombre.split(" ")[0] : "";
  return [
    { t: `¡Bienvenido a CRABS${n}!`, x: "Es la app de la Congregación Tierra Baja. Aquí ves <b>tus asignaciones</b>, la predicación, los anuncios y envías <b>tu informe</b>. Te muestro en un minuto. Toca <b>Siguiente</b>." },
    { sel: "#cview .hweek:not(.tab)", t: "Mi semana", x: "Tus asignaciones de los próximos 7 días (resaltadas), el discurso del sábado y la reunión del jueves." },
    { sel: "#cview .mcard.ci", t: "Tu informe", x: "Te dice si ya enviaste el del mes pasado. Tócalo para enviarlo: se puede desde el <b>1 de cada mes</b>." },
    { sel: "#cview .mcard.cp", t: "Próximos", x: "Lo siguiente que te toca: lectura, partes, acomodador o predicación." },
    { sel: "#cview .hweek.tab", t: "Tablero de anuncios", x: "Anuncios y cartas de la congregación. El número rojo indica que hay algo nuevo sin leer." },
    { sel: '#cview .hubgrid [data-ir="mieA"]', t: "Mis asignaciones", x: "La lista completa de lo que te toca hasta el próximo mes. Cada una se puede compartir por WhatsApp." },
    { sel: '#cview .hubgrid [data-ir="mieP"]', t: "Predicación", x: "Las salidas de la semana con capitán, hora y punto de encuentro." },
    { sel: '#cview .hubgrid [data-ir="mieR"]', t: "Recordatorios", x: "El aseo que le toca a tu grupo." },
    { sel: '#cview .hubgrid [data-ir="mieE"]', t: "Eventos", x: "Asambleas, visitas y campañas, con cuenta regresiva." },
    { sel: '#cview .hubgrid [data-ir="mieI"]', t: "Mi informe", x: "Aquí envías tu informe mensual en segundos." },
    { sel: "#mieTema", t: "Apariencia y seguridad", x: "Modo oscuro, <b>tamaño de la letra</b> y cerrar tu sesión en otros celulares. Aquí también puedes <b>repetir este recorrido</b>." },
    { sel: "#mieSalir", t: "Salir", x: "Cierra tu sesión en este celular. Úsalo si el celular no es tuyo." },
    TOUR_TIPS
  ];
}
const tourContexto = () => { const hub = document.getElementById("hub"); return hub && !hub.hidden ? "hub" : "mie"; };
const trVisible = el => { if (!el) return false; const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && !el.closest("[hidden]"); };
function trBuscar(sel) { for (const s of sel.split(",")) { const el = document.querySelector(s.trim()); if (trVisible(el)) return el; } return null; }

let TOUR_ON = false;
function iniciarTour(ctx) {
  if (TOUR_ON) return; ctx = ctx || tourContexto();
  const pasos = (ctx === "hub" ? pasosHub() : pasosMie()).filter(p => !p.sel || trBuscar(p.sel));
  if (!pasos.length) return;
  TOUR_ON = true; let i = 0;
  const cap = document.createElement("div"); cap.className = "tr-capa";
  cap.innerHTML = `<div class="tr-sonda"></div><div class="tr-hueco"></div><div class="tr-card" role="dialog" aria-live="polite"><div class="tr-top"><span class="tr-n"></span><button class="tr-x" aria-label="Saltar recorrido">Saltar</button></div><h3></h3><div class="tr-txt"></div><div class="tr-dots"></div><div class="tr-btns"><button class="btn line tr-ant">Atrás</button><button class="btn pri tr-sig">Siguiente</button></div></div>`;
  document.body.appendChild(cap);
  const hueco = cap.querySelector(".tr-hueco"), card = cap.querySelector(".tr-card");
  const fin = () => { tourMarcar(); TOUR_ON = false; removeEventListener("resize", ubicar); removeEventListener("scroll", ubicar, true); cap.classList.add("tr-sale"); setTimeout(() => cap.remove(), 220); };
  // Calibración: con el tamaño de letra (zoom) las medidas de pantalla y las de posición no coinciden en todos los celulares.
  // La sonda ocupa toda la pantalla en coordenadas de posición; su tamaño medido da el factor de conversión.
  const sonda = cap.querySelector(".tr-sonda");
  const escala = () => { const r = sonda.getBoundingClientRect(); const f = r.width / 1000 || 1; return { f, vw: (cap.getBoundingClientRect().width || innerWidth) / f, vh: (cap.getBoundingClientRect().height || innerHeight) / f }; };
  function ubicar() {
    const p = pasos[i], el = p.sel ? trBuscar(p.sel) : null; const { f, vw, vh } = escala();
    const w = Math.min(380, vw - 24); card.style.width = w + "px"; card.style.maxHeight = (vh - 24) + "px";
    if (!el) { hueco.style.cssText = `left:${vw / 2}px;top:${vh / 2}px;width:0;height:0;`; card.style.left = (vw - w) / 2 + "px"; card.style.top = Math.max(16, (vh - card.offsetHeight) / 2) + "px"; return; }
    const r0 = el.getBoundingClientRect(), pad = 6; const r = { left: r0.left / f, top: r0.top / f, width: r0.width / f, height: r0.height / f, bottom: r0.bottom / f };
    hueco.style.cssText = `left:${r.left - pad}px;top:${r.top - pad}px;width:${r.width + pad * 2}px;height:${r.height + pad * 2}px;`;
    const ch = card.offsetHeight; let top = r.bottom + 14;
    if (top + ch > vh - 12) top = r.top - ch - 14;
    if (top < 12) top = Math.min(vh - ch - 12, Math.max(12, r.bottom + 14));
    top = Math.max(12, Math.min(top, vh - ch - 12));
    card.style.top = top + "px"; card.style.left = Math.min(vw - w - 12, Math.max(12, r.left + r.width / 2 - w / 2)) + "px";
  }
  function pintar() {
    const p = pasos[i], el = p.sel ? trBuscar(p.sel) : null;
    card.querySelector(".tr-n").textContent = `${i + 1} de ${pasos.length}`;
    card.querySelector("h3").textContent = p.t; card.querySelector(".tr-txt").innerHTML = p.x;
    card.querySelector(".tr-dots").innerHTML = pasos.map((_, k) => `<i class="${k === i ? "on" : k < i ? "ya" : ""}"></i>`).join("");
    card.querySelector(".tr-ant").style.visibility = i ? "visible" : "hidden";
    card.querySelector(".tr-sig").textContent = i === pasos.length - 1 ? "¡Listo, a usarla!" : i === 0 ? "Empezar" : "Siguiente";
    cap.classList.toggle("centro", !el);
    card.classList.remove("tr-in"); void card.offsetWidth; card.classList.add("tr-in");
    if (el) { const r = el.getBoundingClientRect(); if (r.top < 70 || r.bottom > innerHeight - 200) el.scrollIntoView({ block: "center", behavior: "smooth" }); setTimeout(ubicar, 380); setTimeout(ubicar, 900); }
    ubicar();
  }
  card.querySelector(".tr-sig").onclick = () => { if (i < pasos.length - 1) { i++; pintar(); } else fin(); };
  card.querySelector(".tr-ant").onclick = () => { if (i) { i--; pintar(); } };
  card.querySelector(".tr-x").onclick = fin;
  cap.addEventListener("click", e => { if (e.target === cap || e.target === hueco) { if (i < pasos.length - 1) { i++; pintar(); } else fin(); } });
  addEventListener("resize", ubicar); addEventListener("scroll", ubicar, true);
  pintar();
}
// Arranque automático: la primera vez de cada persona, cuando no haya otra ventana abierta
function tourAuto() {
  if (tourVisto() || TOUR_ON) return;
  let n = 0; const t = setInterval(() => {
    n++; if (n > 40 || tourVisto()) return clearInterval(t);
    if (document.querySelector(".sheet-bg") || document.querySelector(".skel")) return;
    clearInterval(t); setTimeout(() => { if (!document.querySelector(".sheet-bg")) iniciarTour(); }, 500);
  }, 500);
}
