/*
  router.js · transicions entre pàgines sense recarregar (la idea de Swup, en ~100 línies)

  1. Intercepta els clics als enllaços interns.
  2. Baixa la persiana (html.is-leaving) mentre fa fetch de la pàgina nova.
  3. Substitueix només <main id="swup">, el <title> i l'estat de la capçalera.
  4. Puja la persiana (html.is-entering) i crida Ferralla.enter() per pintar la pàgina.
  Si alguna cosa falla (p. ex. obrint els fitxers amb file://), navega de manera normal.
*/
(() => {
  const html = document.documentElement;
  const cache = new Map();
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const DUR = 500;                                   // ha de coincidir amb la transició de .persiana
  const COLORS = ["--oxid", "--groc", "--blau", "--verd", "--fosc"];
  let busy = false;
  let lastPage = location.pathname + location.search;

  const wait = (ms) => new Promise((r) => setTimeout(r, ms));

  function handles(a, e) {
    if (!a || !a.href) return false;
    if (e && (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)) return false;
    if (a.target && a.target !== "_self") return false;
    if (a.hasAttribute("download") || a.hasAttribute("data-no-swup")) return false;
    if (a.origin !== location.origin) return false;
    if (/\.(jpe?g|png|webp|gif|svg|pdf|zip)$/i.test(a.pathname)) return false;
    // un ancoratge dins la mateixa pàgina el deixem al navegador
    if (a.hash && a.pathname === location.pathname && a.search === location.search) return false;
    return true;
  }

  function get(url) {
    const key = url.split("#")[0];
    if (!cache.has(key)) {
      const req = fetch(key, { credentials: "same-origin" })
        .then((r) => { if (!r.ok) throw new Error(r.status); return r.text(); })
        .catch((err) => { cache.delete(key); throw err; });
      cache.set(key, req);
    }
    return cache.get(key);
  }

  async function go(url, { push = true } = {}) {
    if (busy) return;
    busy = true;
    const motion = !reduce.matches;
    const persiana = document.querySelector(".persiana");
    if (persiana) persiana.style.setProperty("--p", `var(${COLORS[Math.floor(Math.random() * COLORS.length)]})`);

    html.classList.add("is-leaving");
    try {
      const [text] = await Promise.all([get(url), motion ? wait(DUR) : null]);
      const doc = new DOMParser().parseFromString(text, "text/html");
      const next = doc.querySelector("#swup");
      if (!next) throw new Error("La pàgina no té #swup");

      const current = document.querySelector("#swup");
      window.Ferralla?.leave?.(current);
      current.replaceWith(document.importNode(next, true));
      document.title = doc.title;
      if (push) { try { history.pushState({ swup: true }, "", url); } catch (_) { /* entorn sense history */ } }
      lastPage = location.pathname + location.search;
      window.scrollTo(0, 0);
      window.Ferralla?.enter?.(document.querySelector("#swup"), new URL(url, location.href));

      html.classList.remove("is-leaving");
      html.classList.add("is-entering");
      await wait(motion ? DUR : 0);
      // tornem la persiana a dalt sense que es vegi
      html.classList.add("is-resetting");
      html.classList.remove("is-entering");
      void persiana?.offsetWidth;
      html.classList.remove("is-resetting");
    } catch (err) {
      location.href = url;                        // pla B: navegació clàssica
    }
    busy = false;
  }

  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[href]");
    if (!handles(a, e)) return;
    e.preventDefault();
    if (a.href === location.href) return;
    go(a.href);
  });

  // precàrrega quan el ratolí passa per sobre d'un enllaç (com el preload de Swup)
  document.addEventListener("pointerover", (e) => {
    const a = e.target.closest?.("a[href]");
    if (a && handles(a)) get(a.href).catch(() => {});
  }, { passive: true });

  addEventListener("popstate", () => {
    // un canvi només de #ancoratge no és una pàgina nova
    const page = location.pathname + location.search;
    if (page === lastPage) return;
    go(location.href, { push: false });
  });
})();
