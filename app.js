const $ = s => document.querySelector(s);
const grid = $("#grid"), modal = $("#modal"), sheet = $("#sheet");
$("#fIg").href = LOJA.instagram;
$("#fWa").href = `https://wa.me/${LOJA.whatsapp}?text=${encodeURIComponent("Olá! Vim pelo site da Vértice Motors.")}`;

const SIL = c => `<svg viewBox="0 0 200 80" fill="none"><path d="M10 58l8-14q6-6 22-8l22-14q8-5 22-5h36q14 1 24 11l16 8q24 2 30 14l2 8z" fill="${c.hex}" fill-opacity=".25" stroke="${c.hex}" stroke-width="1.5"/><circle cx="52" cy="60" r="11" fill="#06080d" stroke="#19f0ff"/><circle cx="150" cy="60" r="11" fill="#06080d" stroke="#19f0ff"/></svg>`;
const foto = c => `<div class="ph" style="--paint:${c.hex}"><div class="fb">${SIL(c)}<span>${c.modelo}</span></div><img src="${c.foto}" alt="${c.modelo} ${c.ano}" loading="lazy" onerror="this.remove()"></div>`;

let filtro = "Todos";
const tipos = ["Todos", ...new Set(CARROS.map(c => c.tipo))];
$("#chips").innerHTML = tipos.map(t => `<button aria-pressed="${t === filtro}">${t}</button>`).join("");
$("#chips").onclick = e => {
  if (e.target.tagName !== "BUTTON") return;
  filtro = e.target.textContent;
  [...$("#chips").children].forEach(b => b.setAttribute("aria-pressed", b === e.target));
  render();
};

function render() {
  grid.innerHTML = CARROS.filter(c => filtro === "Todos" || c.tipo === filtro).map((c, i) => `
    <button class="card tilt" data-id="${c.id}" style="--i:${i};--paint:${c.hex}" aria-label="Ver detalhes: ${c.modelo}">
      ${foto(c)}
      <span class="chip-cor" style="position:absolute;left:14px;top:14px"><i></i>${c.cor}</span>
      <div class="info"><h3>${c.modelo}</h3><p>${c.ano} · ${c.km}</p><b>${c.preco}</b></div>
    </button>`).join("");
}
render();

/* inclinação 3D só com mouse */
grid.addEventListener("pointermove", e => {
  if (e.pointerType !== "mouse") return;
  const k = e.target.closest(".card"); if (!k) return;
  const b = k.getBoundingClientRect();
  k.style.setProperty("--ry", ((e.clientX - b.left) / b.width - .5) * 8 + "deg");
  k.style.setProperty("--rx", ((e.clientY - b.top) / b.height - .5) * -8 + "deg");
});
grid.addEventListener("pointerout", e => { const k = e.target.closest(".card"); if (k) { k.style.setProperty("--rx", "0"); k.style.setProperty("--ry", "0"); } });
grid.onclick = e => { const k = e.target.closest(".card"); if (k) detalhes(CARROS.find(c => c.id == k.dataset.id)); };

function abrir(html, c) {
  sheet.style.setProperty("--paint", c.hex);
  sheet.innerHTML = `<button class="x" aria-label="Fechar">×</button>${html}`;
  modal.classList.add("open"); modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden"; sheet.scrollTop = 0;
  sheet.querySelector(".x").onclick = fechar; sheet.querySelector(".x").focus();
}
function fechar() { modal.classList.remove("open"); modal.setAttribute("aria-hidden", "true"); document.body.style.overflow = ""; }
modal.onclick = e => { if (e.target === modal) fechar(); };
addEventListener("keydown", e => { if (e.key === "Escape") fechar(); });

function detalhes(c) {
  abrir(`<div class="det">${foto(c)}<div class="txt">
    <h3>${c.modelo}</h3><div class="pr">${c.preco}</div>
    <dl><dt>Ano</dt><dd>${c.ano}</dd><dt>Quilometragem</dt><dd>${c.km}</dd><dt>Motor</dt><dd>${c.motor}</dd><dt>Câmbio</dt><dd>${c.cambio}</dd><dt>Combustível</dt><dd>${c.comb}</dd><dt>Cor</dt><dd>${c.cor}</dd></dl>
    <div class="pills"><span>Laudo cautelar aprovado</span><span>Revisão de 60 itens</span><span>Aceitamos troca</span></div>
    <div class="acts"><button class="btn" data-a="Quero comprar">Comprar</button><button class="btn ghost" data-a="Quero mais informações">Pedir informações</button></div>
  </div></div>`, c);
  sheet.querySelectorAll("[data-a]").forEach(b => b.onclick = () => formulario(c, b.dataset.a));
}

function formulario(c, intencao) {
  abrir(`<div class="det">${foto(c)}<div class="txt">
    <h3>${intencao === "Quero comprar" ? "Vamos fechar negócio" : "Peça informações"}</h3>
    <div class="interesse"><span>Carro de interesse:</span><b>${c.modelo} ${c.ano.slice(0, 4)}</b></div>
    <form id="f" novalidate>
      <label for="n">Seu nome</label><input id="n" autocomplete="name" required>
      <label for="t">Seu WhatsApp</label><input id="t" type="tel" inputmode="tel" autocomplete="tel" placeholder="(11) 90000-0000" required>
      <p class="err" id="err" role="alert"></p>
      <div class="acts"><button class="btn" type="submit">Enviar para a loja</button><button class="btn ghost" type="button" id="v">Voltar</button></div>
    </form></div></div>`, c);
  $("#v").onclick = () => detalhes(c);
  $("#f").onsubmit = e => {
    e.preventDefault();
    const n = $("#n").value.trim(), t = $("#t").value.replace(/\D/g, "");
    if (n.length < 2) return $("#err").textContent = "Digite seu nome.";
    if (t.length < 10) return $("#err").textContent = "Digite o número com DDD.";
    const msg = `*${intencao}*\nCarro: ${c.modelo} ${c.ano} (${c.preco})\nCliente: ${n}\nWhatsApp: ${$("#t").value}`;
    window.open(`https://wa.me/${LOJA.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
    fechar();
  };
}
