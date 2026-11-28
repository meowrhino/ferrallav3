/*
  FERRALLA v3 · main.js
  Una sola pàgina: tres columnes (taller · agenda · manuals) i dos panells.
  L'estat viu a l'adreça (?sessio=… o ?manual=…), així que un enllaç
  obre directament el panell i el botó enrere del navegador el tanca.
  Cap llibreria.
*/
(() => {
  const F = window.FERRALLA;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  const MESOS = ["gener", "febrer", "març", "abril", "maig", "juny", "juliol", "agost", "setembre", "octubre", "novembre", "desembre"];
  const DIES = ["diumenge", "dilluns", "dimarts", "dimecres", "dijous", "divendres", "dissabte"];
  const COLORS = ["coure", "grafit", "llauto", "mono", "galva", "fusta"];

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pad = (n) => String(n).padStart(2, "0");
  const when = (s) => new Date(`${s.data}T${s.hora}:00`);
  const passada = (s) => when(s).getTime() + 3 * 3600e3 < Date.now();
  const perData = (a, b) => when(a) - when(b);
  const curta = (s) => { const d = when(s); return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ${s.hora}`; };
  const preuSocies = (p) => { const n = parseFloat(String(p).replace(",", ".")); return Number.isNaN(n) ? "" : `${(n / 2).toLocaleString("ca-ES", { maximumFractionDigits: 2 })} €`; };

  // color de cada sessió = color del seu mes a l'agenda
  const colorDe = new Map();

  // ---------- avís i copiar ----------
  let toastT = 0;
  function avisa(text) {
    const t = $(".toast");
    t.textContent = text;
    t.classList.add("is-on");
    clearTimeout(toastT);
    toastT = setTimeout(() => t.classList.remove("is-on"), 2600);
  }
  async function copia(text, missatge) {
    try { await navigator.clipboard.writeText(text); avisa(missatge || `Copiat: ${text}`); }
    catch (_) { avisa(text); }
  }

  // ---------- AGENDA ----------
  function item(s) {
    const d = when(s);
    const feta = passada(s);
    return `<li><a class="item" href="?sessio=${encodeURIComponent(s.id)}" data-sessio="${esc(s.id)}">
      <span class="item-l">${DIES[d.getDay()]}<br>${curta(s)}<br>${feta ? "feta" : esc(s.preu)}</span>
      <span class="item-r">${esc(s.titol)}</span>
    </a></li>`;
  }

  function agenda() {
    const futures = F.sessions.filter((s) => !passada(s)).sort(perData);
    const fetes = F.sessions.filter(passada).sort((a, b) => perData(b, a));
    const mesos = [];
    futures.forEach((s) => {
      const k = s.data.slice(0, 7);
      let m = mesos.find((x) => x.k === k);
      if (!m) mesos.push((m = { k, d: when(s), s: [] }));
      m.s.push(s);
    });
    let html = mesos.map((m, i) => {
      const c = COLORS[i % COLORS.length];
      m.s.forEach((s) => colorDe.set(s.id, c));
      return `<section class="mes c-${c}" aria-label="${MESOS[m.d.getMonth()]} ${m.d.getFullYear()}">
        <h2 class="mes-title">Agenda ${MESOS[m.d.getMonth()]} ${m.d.getFullYear()}</h2>
        <ul class="llista reveal">${m.s.map(item).join("")}</ul>
      </section>`;
    }).join("");
    if (!futures.length) {
      html = `<section class="mes c-coure"><h2 class="mes-title">Agenda</h2><p class="reveal" style="font-size:var(--t-row);text-transform:uppercase">Ara no hi ha sessions programades.</p></section>`;
    }
    if (fetes.length) {
      fetes.forEach((s) => colorDe.set(s.id, "galva"));
      html += `<section class="mes mes--fetes c-galva" aria-label="Sessions ja fetes">
        <h2 class="mes-title">Ja fetes</h2>
        <ul class="llista reveal">${fetes.map(item).join("")}</ul>
      </section>`;
    }
    $("#agenda-in").innerHTML = html;
  }

  // ---------- MANUALS (columna dreta) ----------
  function manuals() {
    $("#manuals-llista").innerHTML = F.manuals.map((m, i) => `
      <li><a class="item" href="?manual=${encodeURIComponent(m.id)}" data-manual="${esc(m.id)}">
        <span class="item-l">Fitxa ${pad(i + 1)}<br>${esc(m.cicle)}<br>${esc(m.temps.split(" + ")[0])}</span>
        <span class="item-r">${esc(m.titol)}</span>
      </a></li>`).join("");
  }

  // ---------- TALLER (columna esquerra) ----------
  function estat() {
    const h = F.taller.horari;
    const ara = new Date();
    const hm = `${pad(ara.getHours())}:${pad(ara.getMinutes())}`;
    const avui = h[ara.getDay()];
    if (avui && hm >= avui[0] && hm < avui[1]) return { obert: true, text: `Obert ara · fins a les ${avui[1]}` };
    for (let k = 0; k < 8; k++) {
      const d = (ara.getDay() + k) % 7;
      if (h[d] && (k > 0 || hm < h[d][0])) {
        const quan = k === 0 ? "avui" : k === 1 ? "demà" : DIES[d];
        return { obert: false, text: `Tancat · obrim ${quan} a les ${h[d][0]}` };
      }
    }
    return { obert: false, text: "Tancat" };
  }
  function pintaEstat() {
    const e = estat();
    $$(".live").forEach((el) => { el.textContent = e.text; el.classList.toggle("is-open", e.obert); });
    const dia = new Date().getDay();
    $$("[data-dia]").forEach((r) => r.classList.toggle("avui", Number(r.dataset.dia) === dia));
    const disp = F.eines.filter((x) => x.estat === "disponible").length;
    const n = $("#eines-n");
    if (n) n.textContent = `${disp} de ${F.eines.length}`;
  }

  // ---------- PANELLS ----------
  const mS = $("#modal-sessio");
  const mM = $("#modal-manual");
  const backdrop = $(".backdrop");
  let tornaFocus = null;

  function panellSessio(s) {
    const totes = [...F.sessions].sort(perData);
    const d = when(s);
    const feta = passada(s);
    const c = colorDe.get(s.id) || "coure";
    const seg = totes.filter((x) => !passada(x)).find((x) => when(x) > d) || null;
    const socies = preuSocies(s.preu);
    const url = location.origin + location.pathname + `?sessio=${encodeURIComponent(s.id)}`;
    const text = encodeURIComponent(`Ferralla · ${s.titol}`);
    const img = s.img ? ` has-img" style="--img:url('${esc(s.img)}')` : "";
    mS.innerHTML = `
      <header class="m-head">
        <div><p id="ms-title">${esc(s.titol)}</p><p>${DIES[d.getDay()]} ${curta(s)}</p></div>
        <button class="m-close" type="button" aria-label="Tanca">×</button>
      </header>
      <div class="m-scroll">
        <div class="m-cover c-${c}${img}"><span class="m-glyph" aria-hidden="true">${esc(s.glyph)}</span></div>
        <div class="m-body">
          <div class="m-side">
            <p>${esc(s.titol)}</p>
            <p class="meta">${esc(s.cicle)} · nivell ${esc(s.nivell).toLowerCase()}<br>${esc(s.durada)} · ${esc(s.places)} places</p>
            <button class="m-link" type="button" data-share aria-expanded="false">Compartir</button>
            <div class="share" hidden>
              <a href="https://wa.me/?text=${text}%20${encodeURIComponent(url)}" target="_blank" rel="noopener">WhatsApp</a>
              <a href="https://t.me/share/url?url=${encodeURIComponent(url)}&text=${text}" target="_blank" rel="noopener">Telegram</a>
              <a href="mailto:?subject=${text}&body=${encodeURIComponent(url)}">Correu</a>
              <button type="button" data-copy="${esc(url)}" data-msg="Enllaç copiat">Copia l'enllaç</button>
            </div>
          </div>
          <div class="m-text">
            <p>${esc(s.text)}</p>
            <p class="h">Al banc</p>
            <ul>${s.eines.map((e) => `<li>${esc(e)}</li>`).join("")}</ul>
            <p class="h">Què has de portar</p>
            <p>${esc(s.porta)}</p>
            ${feta ? "" : `<button class="m-link" type="button" data-ics="${esc(s.id)}">Afegeix al calendari</button>`}
          </div>
        </div>
        ${seg ? `<a class="m-next" href="?sessio=${encodeURIComponent(seg.id)}" data-sessio="${esc(seg.id)}"><span>Següent · ${esc(seg.titol)}</span><span aria-hidden="true">→</span></a>` : ""}
      </div>
      ${feta
        ? `<div class="m-bar c-galva">Sessió feta</div>`
        : `<button class="m-bar c-${c}" type="button" data-copy="${esc(F.taller.correu)}" data-msg="Correu copiat: ${esc(F.taller.correu)}. Escriu-hi el nom de la sessió.">
            Reserva plaça · ${esc(s.preu)}${socies ? ` <small>sòcies ${socies}</small>` : ""}
          </button>`}`;
    mS.setAttribute("aria-labelledby", "ms-title");
  }

  function panellManual(m) {
    const i = F.manuals.indexOf(m);
    mM.innerHTML = `
      <header class="m-head c-kraft">
        <div><p id="mm-title">Fitxa ${pad(i + 1)} · ${esc(m.titol)}</p><p>${esc(m.cicle)} · ${esc(m.temps)} · ${esc(m.dificultat)}</p></div>
        <button class="m-close" type="button" aria-label="Tanca">×</button>
      </header>
      <div class="m-scroll">
        <div class="m-body">
          <nav class="m-side m-list" aria-label="Totes les fitxes">
            ${F.manuals.map((x, j) => `<a href="?manual=${encodeURIComponent(x.id)}" data-manual="${esc(x.id)}"${x === m ? ' aria-current="true"' : ""}>${pad(j + 1)} · ${esc(x.titol)}</a>`).join("")}
          </nav>
          <div class="m-text">
            <p class="h">Eines</p>
            <ul>${m.eines.map((e) => `<li>${esc(e)}</li>`).join("")}</ul>
            <p class="h">Passos</p>
            <ol>${m.passos.map((p) => `<li><span>${esc(p)}</span></li>`).join("")}</ol>
            <p class="nota">${esc(m.nota)}</p>
          </div>
        </div>
      </div>`;
    mM.setAttribute("aria-labelledby", "mm-title");
  }

  function obre(modal, anim) {
    const altre = modal === mS ? mM : mS;
    tanca(altre, false);
    if (!modal.classList.contains("is-open")) tornaFocus = document.activeElement;
    modal.classList.toggle("no-anim", !anim);
    modal.inert = false;
    modal.classList.add("is-open");
    modal.querySelector(".m-scroll").scrollTop = 0;
    backdrop.classList.add("is-on");
    document.body.classList.add("has-modal");
    requestAnimationFrame(() => modal.querySelector(".m-close")?.focus({ preventScroll: true }));
  }
  function tanca(modal, focus = true) {
    if (!modal.classList.contains("is-open")) return;
    modal.classList.remove("is-open", "no-anim");
    modal.inert = true;
    if (!mS.classList.contains("is-open") && !mM.classList.contains("is-open")) {
      backdrop.classList.remove("is-on");
      document.body.classList.remove("has-modal");
      if (focus && tornaFocus?.isConnected) tornaFocus.focus({ preventScroll: true });
    }
  }

  function marca(id) {
    $$(".item.is-active").forEach((x) => x.classList.remove("is-active"));
    if (id) $$(`[data-sessio="${CSS.escape(id)}"].item, [data-manual="${CSS.escape(id)}"].item`).forEach((x) => x.classList.add("is-active"));
  }

  // llegeix l'adreça i posa la pàgina en l'estat que toca
  function aplica(anim = true) {
    const q = new URLSearchParams(location.search);
    const s = F.sessions.find((x) => x.id === q.get("sessio"));
    const m = F.manuals.find((x) => x.id === q.get("manual"));
    if (s) { panellSessio(s); obre(mS, anim); document.title = `${s.titol} · Ferralla`; marca(s.id); return; }
    if (m) { panellManual(m); obre(mM, anim); document.title = `${m.titol} · Ferralla`; marca(m.id); return; }
    tanca(mS); tanca(mM);
    document.title = "Ferralla";
    marca(null);
  }
  function navega(query) {
    const url = location.pathname + (query ? `?${query}` : "");
    try { history.pushState(null, "", url); } catch (_) { /* sense history */ }
    aplica(true);
  }
  addEventListener("popstate", () => aplica(true));

  // ---------- clics ----------
  document.addEventListener("click", (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest("[data-sessio], [data-manual]");
    if (a) {
      e.preventDefault();
      navega(a.dataset.sessio ? `sessio=${encodeURIComponent(a.dataset.sessio)}` : `manual=${encodeURIComponent(a.dataset.manual)}`);
      return;
    }
    if (e.target.closest(".m-close") || e.target === backdrop) { navega(""); return; }
    if (e.target.closest(".logo")) {
      e.preventDefault();
      navega("");
      $$(".col").forEach((c) => c.scrollTo({ top: 0, behavior: "smooth" }));
      return;
    }
    const c = e.target.closest("[data-copy]");
    if (c) { copia(c.dataset.copy, c.dataset.msg); return; }
    const sh = e.target.closest("[data-share]");
    if (sh) {
      const box = sh.nextElementSibling;
      box.hidden = !box.hidden;
      sh.setAttribute("aria-expanded", String(!box.hidden));
      return;
    }
    const ics = e.target.closest("[data-ics]");
    if (ics) calendari(F.sessions.find((s) => s.id === ics.dataset.ics));
    const t = e.target.closest(".col-toggle");
    if (t) {
      const col = t.closest(".col");
      const open = col.classList.toggle("is-closed") === false;
      t.setAttribute("aria-expanded", String(open));
    }
  });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && document.body.classList.contains("has-modal")) navega(""); });

  // ---------- calendari (.ics) ----------
  function calendari(s) {
    if (!s) return;
    const ini = when(s);
    const fi = new Date(ini.getTime() + (parseFloat(String(s.durada).replace(",", ".")) || 2) * 3600e3);
    const f = (d) => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`;
    const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Ferralla//ca", "BEGIN:VEVENT", `UID:${s.id}@ferralla`,
      `DTSTART:${f(ini)}`, `DTEND:${f(fi)}`, `SUMMARY:Ferralla · ${s.titol}`, `DESCRIPTION:${s.porta}`, "END:VEVENT", "END:VCALENDAR"].join("\r\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
    a.download = `ferralla-${s.id}.ics`;
    document.body.append(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }

  // ---------- formulari ----------
  $("#subscriu")?.addEventListener("submit", (e) => {
    e.preventDefault();
    $(".form-msg").textContent = "Gràcies. Això és un projecte d'estudi, així que el formulari no envia res.";
  });

  // ---------- inici ----------
  agenda();
  manuals();
  pintaEstat();
  setInterval(pintaEstat, 60_000);
  mS.inert = true;
  mM.inert = true;

  // l'entrada només la primera vegada de cada visita
  let vist = false;
  try { vist = sessionStorage.getItem("ferralla:intro") === "1"; sessionStorage.setItem("ferralla:intro", "1"); } catch (_) {}
  if (!vist && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const cols = $(".cols");
    cols.classList.add("is-intro");
    setTimeout(() => cols.classList.remove("is-intro"), 1400);
  }

  // al mòbil, el taller i els manuals comencen plegats
  if (matchMedia("(max-width: 820px)").matches) {
    ["#taller", "#manuals"].forEach((id) => {
      const col = $(id);
      col.classList.add("is-closed");
      $(".col-toggle", col).setAttribute("aria-expanded", "false");
    });
  }

  aplica(false);
})();
