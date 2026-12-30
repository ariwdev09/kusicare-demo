// Va dentro de la copia pública: hace que botones y formularios respondan sin servidor.
(() => {
  const BASE = "/kusicare-demo";
  const slug = (v) => (v || "").normalize("NFD").replace(/[^\w]+/g, "") || "todo";
  const go = (p) => { location.href = BASE + p; };
  const search = (q) => {
    const v = ["nivel", "zona", "habilidad"].map((k) => q.get(k) || "");
    go(v.some(Boolean) ? `/buscar/f/${v.map(slug).join("/")}/` : "/buscar/");
  };
  const note = (text) => {
    document.getElementById("demo-nota")?.remove();
    const n = document.createElement("div");
    n.id = "demo-nota"; n.setAttribute("role", "status"); n.textContent = text;
    n.style.cssText = "position:fixed;left:50%;bottom:64px;transform:translateX(-50%);z-index:99;width:max-content;max-width:88vw;padding:14px 20px;border-radius:16px;background:#0b4f73;color:#fff;font:600 16px/1.4 system-ui,sans-serif;box-shadow:0 10px 30px rgb(0 0 0/.4)";
    document.body.append(n);
    setTimeout(() => n.remove(), 5000);
  };

  // Enlaces internos: siempre abren la página completa
  addEventListener("click", (e) => {
    const a = e.target.closest?.("a[href]");
    if (!a || a.target === "_blank" || e.ctrlKey || e.metaKey || e.button) return;
    const u = new URL(a.href);
    if (/wa\.me|whatsapp/.test(u.host)) { e.preventDefault(); e.stopImmediatePropagation(); return note("Demostración: aquí se abriría WhatsApp."); }
    if (u.origin !== location.origin || !u.pathname.startsWith(BASE)) return;
    if (u.hash && u.pathname.replace(/\/$/, "") === location.pathname.replace(/\/$/, "")) return;
    e.preventDefault(); e.stopImmediatePropagation();
    const p = u.pathname.slice(BASE.length).replace(/\/?$/, "/");
    if (p === "/buscar/" && u.search) return search(u.searchParams);
    go(p + u.hash);
  }, true);

  // Formularios: no envían nada
  addEventListener("submit", (e) => {
    e.preventDefault(); e.stopImmediatePropagation();
    const f = e.target, here = location.pathname.slice(BASE.length).replace(/\/$/, "");
    if (here.startsWith("/buscar") && f.elements.nivel) return search(new URLSearchParams(new FormData(f)));
    if (here === "/ingresar" || here === "/registro") return go("/cuenta/");
    if (here === "/solicitar") return go("/gracias/");
    if (/cerrar sesión/i.test(f.textContent) && !f.querySelector("input:not([type=hidden])")) return go("/");
    note("Demostración: aquí no se guarda ni se envía nada.");
  }, true);

  addEventListener("load", () => {
    const b = document.createElement("div");
    b.textContent = "Demostración con datos de ejemplo · no ingreses datos reales";
    b.style.cssText = "position:fixed;inset:auto 0 0;z-index:98;padding:8px 14px;text-align:center;background:#0b4f73;color:#fff;font:600 14px/1.35 system-ui,sans-serif";
    document.body.append(b); document.body.style.paddingBottom = "40px";
  });
})();
