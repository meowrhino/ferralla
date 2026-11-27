/*
  app.js · pinta cada pàgina a partir de data/agenda.js
  El router crida Ferralla.enter(main, url) cada cop que canvia de pàgina
  i Ferralla.leave(main) abans de treure l'antiga (per aturar temporitzadors).
*/
(() => {
  const D = window.FERRALLA;
  const MESOS = ["gen", "febr", "març", "abr", "maig", "juny", "jul", "ag", "set", "oct", "nov", "des"];
  const MESOS_LLARGS = ["gener", "febrer", "març", "abril", "maig", "juny", "juliol", "agost", "setembre", "octubre", "novembre", "desembre"];
  const DIES = ["Dg", "Dl", "Dt", "Dc", "Dj", "Dv", "Ds"];
  const DIES_LLARGS = ["diumenge", "dilluns", "dimarts", "dimecres", "dijous", "divendres", "dissabte"];

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pad = (n) => String(n).padStart(2, "0");
  const when = (s) => new Date(`${s.data}T${s.hora}:00`);
  const sorted = () => [...D.sessions].sort((a, b) => when(a) - when(b));
  const numero = (s) => pad(sorted().indexOf(s) + 1);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");

  // Properes sessions. Si ja han passat totes (web vista més endavant), ensenya les últimes.
  function properes() {
    const ara = Date.now() - 3 * 3600e3;
    const totes = sorted();
    const futures = totes.filter((s) => when(s) >= ara);
    return futures.length >= 3 ? futures : totes.slice(-6);
  }

  // Parteix un títol en línies d'una llargada màxima: cada línia serà una etiqueta
  function linies(text, max) {
    const out = [];
    let cur = "";
    for (const w of String(text).split(/\s+/)) {
      if (cur && (cur + " " + w).length > max) { out.push(cur); cur = w; }
      else cur = cur ? cur + " " + w : w;
    }
    if (cur) out.push(cur);
    return out;
  }

  const regle = `<span class="regle" aria-hidden="true"></span>`;

  function portada(s) {
    const img = s.img ? ` has-img" style="--img:url('${esc(s.img)}')` : "";
    return `<div class="cover c-${esc(s.color)}${img}">
      <span class="cover-glyph" aria-hidden="true">${esc(s.glyph)}</span>
      <span class="cover-etiqueta mono">Ferralla · sessió ${numero(s)} · ${esc(s.cicle)}</span>
    </div>`;
  }

  function bandaData(s) {
    const d = when(s);
    return `<div class="band band-data c-paper">
      <span class="rw"><span class="rv box gran" style="--d:0">${pad(d.getDate())} ${MESOS[d.getMonth()]}</span></span>
      <span class="dia mono">${DIES_LLARGS[d.getDay()]} · ${esc(s.durada)}</span>
      ${regle}
      <span class="rw"><span class="rv box hora" style="--d:1">${esc(s.hora)}h</span></span>
    </div>`;
  }

  function bandaTitol(s, max) {
    const ls = linies(s.titol, max);
    return `<div class="band band-titol c-${esc(s.color)}">
      ${ls.map((l, j) => `<span class="rw"><span class="rv box" style="--d:${j + 1}">${esc(l)}</span></span>`).join("")}
      <span class="rw tag"><span class="rv box" style="--d:${ls.length + 1}">${esc(s.cicle)} · ${esc(s.nivell)}</span></span>
    </div>`;
  }

  // ---------- estat obert / tancat a la capçalera ----------
  function estat() {
    const el = document.querySelector(".estat");
    if (!el) return;
    const h = D.taller.horari;
    const ara = new Date();
    const hm = `${pad(ara.getHours())}:${pad(ara.getMinutes())}`;
    const avui = h[ara.getDay()];
    if (avui && hm >= avui[0] && hm < avui[1]) {
      el.textContent = `Obert fins a les ${avui[1]}`;
      el.dataset.obert = "1";
      return;
    }
    el.dataset.obert = "0";
    for (let k = 0; k < 8; k++) {
      const d = (ara.getDay() + k) % 7;
      if (h[d] && (k > 0 || hm < h[d][0])) {
        const quan = k === 0 ? "avui" : k === 1 ? "demà" : DIES_LLARGS[d];
        el.textContent = `Tancat · obre ${quan} a les ${h[d][0]}`;
        return;
      }
    }
    el.textContent = "Tancat";
  }

  // ---------- pàgines ----------
  let neteja = [];                                    // funcions per aturar el que deixa una pàgina

  const pagines = {
    home(root) {
      const llista = properes().slice(0, 6);
      const max = innerWidth < 720 ? 14 : 22;
      root.innerHTML = `
        <section class="home" aria-roledescription="carrusel" aria-label="Properes sessions">
          <h1 class="sr-only">Ferralla, taller de reparació · properes sessions</h1>
          <div class="stage">
            ${llista.map((s, i) => `
              <a class="slide" href="sessio.html?id=${encodeURIComponent(s.id)}"
                 style="transform:translateX(${i === 0 ? 0 : 100}%)" ${i ? 'aria-hidden="true" tabindex="-1"' : ""}>
                ${portada(s)}${bandaData(s)}${bandaTitol(s, max)}
              </a>`).join("")}
          </div>
          <div class="bar band c-fosc">
            <button class="arrow" type="button" data-dir="-1" aria-label="Sessió anterior">←</button>
            <span class="count mono"><b>01</b> / ${pad(llista.length)}</span>
            <button class="arrow" type="button" data-dir="1" aria-label="Sessió següent">→</button>
            <span class="progress">${regle}<i></i></span>
            <a class="bar-link box" href="agenda.html">Tota l'agenda</a>
          </div>
        </section>`;

      const slides = [...root.querySelectorAll(".slide")];
      const count = root.querySelector(".count b");
      const barra = root.querySelector(".progress i");
      const T = 7000;
      let cur = 0, timer = 0, aturat = false;

      function mostra(n, dir) {
        n = (n + slides.length) % slides.length;
        if (n === cur) return;
        const a = slides[cur], b = slides[n];
        b.classList.add("no-t");
        b.style.transform = `translateX(${dir * 100}%)`;
        void b.offsetWidth;
        b.classList.remove("no-t");
        a.style.transform = `translateX(${-dir * 100}%)`;
        b.style.transform = "translateX(0)";
        a.classList.remove("is-active");
        b.classList.add("is-active");
        a.setAttribute("aria-hidden", "true"); a.tabIndex = -1;
        b.removeAttribute("aria-hidden"); b.removeAttribute("tabindex");
        cur = n;
        count.textContent = pad(n + 1);
        programa();
      }

      function programa() {
        clearTimeout(timer);
        barra.classList.remove("run");
        if (aturat || reduce.matches || slides.length < 2) return;
        void barra.offsetWidth;
        barra.style.setProperty("--t", `${T}ms`);
        barra.classList.add("run");
        timer = setTimeout(() => mostra(cur + 1, 1), T);
      }

      root.querySelectorAll(".arrow").forEach((b) =>
        b.addEventListener("click", () => mostra(cur + Number(b.dataset.dir), Number(b.dataset.dir))));

      // lliscar amb el dit o el ratolí
      const stage = root.querySelector(".stage");
      let x0 = null, llisca = false;
      stage.addEventListener("pointerdown", (e) => { x0 = e.clientX; llisca = false; });
      stage.addEventListener("pointerup", (e) => {
        if (x0 === null) return;
        const dx = e.clientX - x0;
        x0 = null;
        if (Math.abs(dx) > 45) { llisca = true; mostra(cur - Math.sign(dx), -Math.sign(dx)); }
      });
      stage.addEventListener("click", (e) => { if (llisca) { e.preventDefault(); e.stopPropagation(); llisca = false; } }, true);
      stage.addEventListener("dragstart", (e) => e.preventDefault());

      // pausa amb el ratolí a sobre o la pestanya amagada
      stage.addEventListener("pointerenter", () => { aturat = true; programa(); });
      stage.addEventListener("pointerleave", () => { aturat = false; programa(); });
      const vis = () => { aturat = document.hidden; programa(); };
      const tecles = (e) => {
        if (e.key === "ArrowRight") mostra(cur + 1, 1);
        if (e.key === "ArrowLeft") mostra(cur - 1, -1);
      };
      document.addEventListener("visibilitychange", vis);
      document.addEventListener("keydown", tecles);
      // la primera entra amb el mateix moviment que les altres
      setTimeout(() => slides[0]?.classList.add("is-active"), 60);

      neteja.push(() => {
        clearTimeout(timer);
        document.removeEventListener("visibilitychange", vis);
        document.removeEventListener("keydown", tecles);
      });
      programa();
    },

    agenda(root) {
      const totes = sorted();
      const cicles = [...new Set(totes.map((s) => s.cicle))];
      const ara = Date.now();
      const mesos = [];
      for (const s of totes) {
        const d = when(s);
        const clau = `${d.getFullYear()}-${d.getMonth()}`;
        let m = mesos.find((x) => x.clau === clau);
        if (!m) mesos.push((m = { clau, any: d.getFullYear(), mes: d.getMonth(), sessions: [] }));
        m.sessions.push(s);
      }
      let i = 0;
      root.innerHTML = `
        <header class="band c-fosc cap-pagina">
          <h1><span class="box">Agenda</span></h1>
          <p>Sessions de reparació de dues o tres hores. Places limitades: inscriu-t'hi per correu des de cada sessió.</p>
        </header>
        <div class="band c-paper filtres" role="group" aria-label="Filtra per cicle">
          <button class="chip" type="button" aria-pressed="true" data-c="">Tot</button>
          ${cicles.map((c) => `<button class="chip" type="button" aria-pressed="false" data-c="${esc(c)}">${esc(c)}</button>`).join("")}
        </div>
        ${mesos.map((m, k) => `
          <section class="mes" aria-label="${MESOS_LLARGS[m.mes]} ${m.any}">
            <h2 class="band mes-titol ${k % 2 ? "c-fosc" : "c-acer"}">
              <span class="box">${MESOS_LLARGS[m.mes]} ${m.any}</span>${regle}
            </h2>
            ${m.sessions.map((s) => {
              const d = when(s);
              const feta = d.getTime() < ara;
              return `<a class="band fila c-${esc(s.color)}${feta ? " is-past" : ""}" style="--i:${i++}"
                         href="sessio.html?id=${encodeURIComponent(s.id)}" data-c="${esc(s.cicle)}">
                <span class="fila-dia box">${pad(d.getDate())}</span>
                <span class="fila-info">
                  <span class="box">${esc(s.cicle)} · ${esc(s.titol)}</span>
                  <span class="fila-meta mono">${esc(s.hora)}h · ${esc(s.durada)} · ${esc(s.nivell)} · ${esc(s.places)} places</span>
                </span>
                <span class="fila-preu">${feta ? "Feta" : esc(s.preu)}</span>
                <span class="fila-setm box">${DIES[d.getDay()]}</span>
              </a>`;
            }).join("")}
          </section>`).join("")}`;

      root.querySelectorAll(".chip").forEach((b) => b.addEventListener("click", () => {
        root.querySelectorAll(".chip").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
        const c = b.dataset.c;
        root.querySelectorAll(".fila").forEach((f) => { f.hidden = !!c && f.dataset.c !== c; });
        root.querySelectorAll(".mes").forEach((m) => { m.hidden = !m.querySelector(".fila:not([hidden])"); });
      }));
    },

    sessio(root, url) {
      const id = url.searchParams.get("id");
      const totes = sorted();
      const s = totes.find((x) => x.id === id);
      if (!s) {
        root.innerHTML = `
          <header class="band c-fosc cap-pagina"><h1><span class="box">No trobada</span></h1>
          <p>Aquesta sessió no existeix o ja no és a l'agenda.</p></header>
          <a class="band c-groc seguent" href="agenda.html">Torna a l'agenda <span class="fletxa">→</span></a>`;
        return;
      }
      document.title = `${s.titol} · Ferralla`;
      const seg = totes[(totes.indexOf(s) + 1) % totes.length];
      const correu = D.taller.correu;
      root.innerHTML = `
        <div class="sessio-cover">${portada(s)}</div>
        ${bandaData(s)}
        ${bandaTitol(s, innerWidth < 720 ? 14 : 26).replace('class="band band-titol', 'role="heading" aria-level="1" class="band band-titol')}
        <section class="band c-paper sessio-cos">
          <dl class="fitxa">
            <div><dt class="mono">Cicle</dt><dd>${esc(s.cicle)}</dd></div>
            <div><dt class="mono">Nivell</dt><dd>${esc(s.nivell)}</dd></div>
            <div><dt class="mono">Durada</dt><dd>${esc(s.durada)}</dd></div>
            <div><dt class="mono">Places</dt><dd>${esc(s.places)}</dd></div>
            <div><dt class="mono">Preu</dt><dd>${esc(s.preu)}</dd></div>
          </dl>
          <div class="sessio-text">
            <p>${esc(s.text)}</p>
            <h2 class="mono"><span class="box">Eines que posa el taller</span></h2>
            <ul class="eines">${s.eines.map((e) => `<li>${esc(e)}</li>`).join("")}</ul>
            <h2 class="mono"><span class="box">Què has de portar</span></h2>
            <p>${esc(s.porta)}</p>
          </div>
        </section>
        <section class="band c-${esc(s.color)} reserva">
          <span>Reserva plaça a</span>
          <span class="box correu">${esc(correu)}</span>
          <button class="btn copia" type="button">Copia l'adreça</button>
        </section>
        <a class="band c-fosc seguent" href="sessio.html?id=${encodeURIComponent(seg.id)}">
          <span class="mono">Següent sessió</span>
          <span class="box">${esc(seg.titol)}</span>
          <span class="fletxa" aria-hidden="true">→</span>
        </a>`;

      const btn = root.querySelector(".copia");
      btn.addEventListener("click", async () => {
        try { await navigator.clipboard.writeText(correu); btn.textContent = "Copiada"; }
        catch (_) {
          const r = document.createRange(); r.selectNodeContents(root.querySelector(".correu"));
          const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r);
          btn.textContent = "Seleccionada: copia-la";
        }
        setTimeout(() => { btn.textContent = "Copia l'adreça"; }, 2200);
      });
      setTimeout(() => root.classList.add("is-active"), 60);
    },

    taller(root) {
      const dia = new Date().getDay();
      root.querySelectorAll(".horari tr[data-dia]").forEach((tr) => tr.classList.toggle("avui", Number(tr.dataset.dia) === dia));
      setTimeout(() => root.classList.add("is-active"), 60);
    }
  };

  window.Ferralla = {
    enter(root, url) {
      const page = root.dataset.page;
      document.documentElement.dataset.page = page;
      document.querySelectorAll(".nav a").forEach((a) => {
        if (a.dataset.nav === page || (page === "sessio" && a.dataset.nav === "agenda")) a.setAttribute("aria-current", "page");
        else a.removeAttribute("aria-current");
      });
      pagines[page]?.(root, url);
    },
    leave() {
      neteja.forEach((f) => f());
      neteja = [];
    }
  };

  estat();
  setInterval(estat, 60_000);
  window.Ferralla.enter(document.querySelector("#swup"), new URL(location.href));
})();
