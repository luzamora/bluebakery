/* Bluebakery · lógica de la web: rutas, carta, carrusel, animaciones */
const IM = {
  french: "img/french.jpg",
  ham: "img/ham.jpg",
  waffle: "img/waffle.jpg",
  egg: "img/egg.jpg",
  smoothie: "img/smoothie.jpg",
  mark: "img/mark.png",
  word: "img/word.png",
  markb: "img/markb.png",
  wordb: "img/wordb.png",
  salmon: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80",
  pancakes: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=800&q=80",
  matcha: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=800&q=80",
  cheesecake: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=80"
};

const OP = { waffle: "50% 72%", smoothie: "50% 58%", ham: "50% 45%" };

const F = [
  ["french", "Tostada francesa", "7,20 €"],
  ["ham", "Tostada de aguacate y jamón", "6,50 €"],
  ["waffle", "Gofre con fresas", "6,90 €"],
  ["smoothie", "Batido de frutos rojos", "4,80 €"],
  ["egg", "Tostada de aguacate y huevo", "5,90 €"],
  ["salmon", "Tostada de salmón", "7,20 €"],
  ["pancakes", "Pancakes con sirope", "6,50 €"],
  ["matcha", "Matcha latte", "3,50 €"],
  ["cheesecake", "Tarta de queso", "4,80 €"]
];

const D = {
  desayunos: {
    m: [
      ["Clásico", "6,90 €", "Café o infusión, zumo de naranja y tostada con tomate o con mantequilla y mermelada."],
      ["Salado", "8,50 €", "Café o infusión, zumo de naranja y tostada de aguacate con huevo o con jamón."],
      ["Dulce", "8,20 €", "Café o infusión, zumo de naranja y croissant o tostada francesa."],
      ["Ligero", "7,90 €", "Café o infusión, zumo verde y bol de yogur con fruta y granola."]
    ],
    g: [
      ["Tostadas", [
        ["Tostada de aguacate y jamón", "6,50 €", "Pan de masa madre, aguacate, jamón ibérico y sésamo negro."],
        ["Tostada de aguacate y huevo", "5,90 €", "Pan de semillas, aguacate, huevo a la plancha y chile."],
        ["Tostada de salmón", "7,20 €", "Queso crema, salmón ahumado, eneldo y limón."],
        ["Tostada con tomate", "3,20 €", "Tomate rallado y aceite de oliva virgen extra."],
        ["Tostada con mantequilla y mermelada", "2,80 €", "Mermelada casera del día."],
        ["Pan con tortilla", "4,20 €", "Tortilla de patata y pan crujiente."]
      ]],
      ["Bollería y cuchara", [
        ["Croissant mixto", "3,80 €", "Jamón cocido y queso, al horno."],
        ["Croissant de mantequilla", "2,00 €"],
        ["Napolitana de chocolate", "2,20 €"],
        ["Bol de yogur y fruta", "4,50 €", "Yogur natural, fruta de temporada y granola."],
        ["Porridge de avena", "4,80 €", "Con plátano, canela y miel."],
        ["Pancakes con sirope", "6,50 €", "Tres pancakes con mantequilla y sirope de arce."]
      ]]
    ]
  },
  meriendas: {
    m: [
      ["Para uno", "8,90 €", "Un gofre a elegir y una bebida."],
      ["Para compartir", "15,50 €", "Dos gofres a elegir y dos bebidas."],
      ["Peque", "5,90 €", "Mini gofre con fresas y zumo o chocolate caliente."]
    ],
    g: [
      ["Dulces", [
        ["Gofre con fresas", "6,90 €", "Nata montada, fresas y chocolate caliente."],
        ["Gofre de chocolate y plátano", "6,50 €", "Crema de cacao, plátano y almendra."],
        ["Gofre de frutos rojos", "7,20 €", "Nata, frutos rojos y sirope."],
        ["Tostada francesa", "7,20 €", "Brioche con plátano, arándanos y sirope."],
        ["Tarta de queso", "4,80 €", "Al horno, con mermelada de frutos rojos."],
        ["Brownie", "3,50 €", "Con nueces."],
        ["Cookie", "2,20 €", "Chips de chocolate."],
        ["Tarta del día", "4,20 €"]
      ]]
    ]
  },
  bebidas: {
    g: [
      ["Cafés e infusiones", [
        ["Café solo", "1,50 €"],
        ["Cortado", "1,70 €"],
        ["Café con leche", "1,80 €"],
        ["Capuchino", "2,20 €"],
        ["Latte de vainilla", "2,80 €"],
        ["Matcha latte", "3,50 €"],
        ["Chocolate caliente", "2,80 €"],
        ["Té e infusiones", "2,00 €"]
      ]],
      ["Frescos", [
        ["Batido de frutos rojos", "4,80 €", "Arándanos, fresas y yogur."],
        ["Batido de mango y plátano", "4,80 €"],
        ["Batido de chocolate", "3,80 €"],
        ["Zumo de naranja", "3,00 €"],
        ["Zumo verde", "3,50 €", "Manzana, pepino, apio y limón."],
        ["Limonada casera", "3,20 €"]
      ]]
    ]
  }
};

const N = { desayunos: "Desayunos", meriendas: "Meriendas", bebidas: "Bebidas" };
const DM = [["french", 50, 52, 52, 0.6], ["waffle", 81, 23, 32, 1.2], ["smoothie", 19, 81, 32, 1], ["egg", 84, 82, 22, 1.6]];
const FAQ = [
  ["¿Se puede reservar mesa?", "Sí. Puedes llamarnos o escribirnos por Instagram. Para grupos de más de 6 personas, mejor con un día de antelación."],
  ["¿Tenéis opciones sin gluten o veganas?", "Tenemos pan sin gluten y bebidas vegetales para todos los cafés y batidos. Cada día hay al menos una tostada y un dulce veganos."],
  ["¿Puedo pedir para llevar?", "Claro. Todo lo de la carta se puede pedir para llevar, y las bebidas van en vaso reciclable."],
  ["¿Hacéis tartas por encargo?", "Sí, con 48 horas de antelación. Escríbenos con el tamaño y el sabor que quieres."],
  ["¿Admitís mascotas?", "Sí, siempre que estén tranquilas."],
  ["¿Hay wifi y tronas?", "Hay wifi gratuito y tronas para los más pequeños."]
];
const HRS = [["Lunes", 1], ["Martes", 2], ["Miércoles", 3], ["Jueves", 4], ["Viernes", 5], ["Sábado", 6], ["Domingo", 0]];
const MAP_LINK = "https://www.google.com/maps/search/?api=1&query=Ctra.%20d%27Escriv%C3%A0%2C%2031%2C%2046007%20Val%C3%A8ncia";
const MAP_EMBED = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3080.499220931065!2d-0.3893164233963235!3d39.45804931342818!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd604f3bb28be48d%3A0x56af5498dc7c2789!2sBluebakery!5e0!3m2!1ses!2ses!4v1796064522314!5m2!1ses!2ses";
const OPEN = 390, CLOSE = 1320, RM = matchMedia("(prefers-reduced-motion:reduce)").matches;
let AP = 0;

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const im = (k, s) => `<img${s ? ' class="p" loading="lazy"' : ''} src="${IM[k]}" alt=""${OP[k] ? ` style="object-position:${OP[k]}"` : ''}>`;
const li = x => `<div class="li rv"><div><span>${x[0]}</span>${x[2] ? `<i>${x[2]}</i>` : ''}</div><span class="pr">${x[1]}</span></div>`;
const words = t => t.split(" ").map((w, i) => `<span class="w" style="--i:${i}">${w}</span>`).join(" ");

function madrid() {
  const o = {};
  new Intl.DateTimeFormat("en-US", { timeZone: "Europe/Madrid", weekday: "short", hour: "numeric", minute: "numeric", hour12: false })
    .formatToParts(new Date()).forEach(x => { o[x.type] = x.value; });
  return { d: { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }[o.weekday], m: (+o.hour % 24) * 60 + +o.minute };
}

function status() {
  const t = madrid(), open = t.d !== 0 && t.m >= OPEN && t.m < CLOSE;
  const text = open ? "Abrimos hoy hasta las 22:00"
    : (t.d !== 0 && t.m < OPEN) ? "Hoy abrimos a las 6:30"
    : t.d === 6 ? "Abrimos el lunes a las 6:30" : "Mañana abrimos a las 6:30";
  return { open, day: t.d, text };
}

function ns() {
  const st = status();
  return `
    <div class="lead">
      <p class="big rv">Cafetería de barrio en Jesús con producto fresco, pan del día y buen café para disfrutar sin prisas.</p>
    </div>
    <div class="cg">
      <div class="mapc rv">
        <iframe src="${MAP_EMBED}" title="Mapa de Bluebakery en Jesús, València" loading="lazy" allowfullscreen="" referrerpolicy="strict-origin-when-cross-origin"></iframe>
        <span class="pill">${st.open ? "Abierto ahora" : "Cerrado ahora"}</span>
        <div>
          <p class="ad">Ctra. d’Escrivà, 31, Jesús<br>46007 València</p>
          <a class="btn" href="${MAP_LINK}" target="_blank" rel="noopener">Cómo llegar</a>
        </div>
      </div>
      <div class="cc rv">
        <small>Horario</small>
        ${HRS.map(h => `<div class="hr${h[1] === st.day ? ' today' : ''}"><span>${h[0]}</span><span>${h[1] ? '6:30 a 22:00' : 'Cerrado'}</span></div>`).join("")}
        <p class="stt">${st.text}</p>
      </div>
      <a class="cc a rv" href="tel:+34600337182"><small>Teléfono</small><span class="v">600 33 71 82</span><i>→</i></a>
      <a class="cc a rv" href="https://www.instagram.com/bluebakery.laraiosa/" target="_blank" rel="noopener"><small>Instagram</small><span class="v">@bluebakery.laraiosa</span><i>→</i></a>
    </div>
    <div class="fqs">
      <div class="fl">
        <h2 class="rv">Preguntas frecuentes</h2>
        <p class="rv">¿No encuentras lo que buscas? Llámanos al <a href="tel:+34600337182">600 33 71 82</a>.</p>
      </div>
      <div>
        ${FAQ.map(x => `<div class="fa rv"><button class="fq" aria-expanded="false"><span>${x[0]}</span><i>+</i></button><div class="an"><div><p>${x[1]}</p></div></div></div>`).join("")}
      </div>
    </div>`;
}

function reveal(root) {
  const els = $$(".rv", root);
  if (RM || !("IntersectionObserver" in window)) return els.forEach(e => e.classList.add("on"));
  const io = new IntersectionObserver(es => {
    es.forEach((e, i) => {
      if (!e.isIntersecting) return;
      e.target.style.transitionDelay = `${i * 70}ms`;
      e.target.classList.add("on");
      io.unobserve(e.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
  els.forEach(e => io.observe(e));
}

function carousel(m) {
  const t = $(".trk", m);
  let hov = 0, drag = 0, sx = 0, sl = 0;
  const step = () => $(".sl", t).offsetWidth + 28;

  $(".arr.l", m).onclick = () => t.scrollBy({ left: -step(), behavior: "smooth" });
  $(".arr.r", m).onclick = () => t.scrollBy({ left: step(), behavior: "smooth" });
  t.addEventListener("pointerdown", e => { if (e.pointerType === "mouse") { drag = 1; sx = e.clientX; sl = t.scrollLeft; t.classList.add("drag"); } });
  addEventListener("pointermove", e => { if (drag) t.scrollLeft = sl - (e.clientX - sx); });
  addEventListener("pointerup", () => { if (drag) { drag = 0; t.classList.remove("drag"); } });
  t.addEventListener("pointerenter", () => hov = 1);
  t.addEventListener("pointerleave", () => hov = 0);

  if (!RM) {
    AP = setInterval(() => {
      if (hov || drag || document.hidden) return;
      if (t.scrollLeft + t.clientWidth >= t.scrollWidth - 4) t.scrollTo({ left: 0, behavior: "smooth" });
      else t.scrollBy({ left: step(), behavior: "smooth" });
    }, 4200);
  }
}

function route() {
  clearInterval(AP);
  let h = location.hash.slice(1);
  if (h !== "inicio" && h !== "nosotros" && !D[h]) h = "inicio";

  const c = h === "inicio", n = h === "nosotros", m = $("#m"), d = D[h], hh = $("#hh");
  document.body.className = c ? "h" : "";
  hh.hidden = c;
  $("#bt").textContent = n ? "Nosotros" : "Carta";
  hh.style.paddingBottom = n ? "56px" : "";
  $("#ft").hidden = c;

  if (c) {
    m.innerHTML = `
      <section class="hero top">
        <div>
          <h1>${words("Empieza el día con buen sabor (y sin prisas)")}</h1>
          <p class="hp">Desayunos completos, meriendas dulces y smoothies frescos hechos con cariño cada mañana.</p>
          <a class="btn hb" href="#desayunos">Ver la carta</a>
        </div>
        <div class="cl">
          ${DM.map((e, i) => `<div class="dm" data-d="${e[4]}" style="--i:${i};left:${e[1]}%;top:${e[2]}%;width:${e[3]}%">${im(e[0])}</div>`).join("")}
        </div>
      </section>`;
  } else if (n) {
    $("#tb").innerHTML = "";
    m.innerHTML = ns();
  } else {
    $("#tb").innerHTML = Object.keys(N).map(k => `<a href="#${k}"${k === h ? ' aria-current="page"' : ''}>${N[k]}</a>`).join("");
    m.innerHTML = `
      <div class="car">
        <button class="arr l" aria-label="Anterior">‹</button>
        <button class="arr r" aria-label="Siguiente">›</button>
        <div class="trk">
          ${F.map(f => `<div class="sl"><div class="im">${im(f[0], 1)}<span class="pr">${f[2]}</span></div><div class="nm">${f[1]}</div></div>`).join("")}
        </div>
      </div>
      ${d.m ? `<section class="sec"><h2 class="rv">Menús</h2><div class="mn">${d.m.map(x => `<div class="mc rv"><b>${x[0]}</b><p>${x[2]}</p><span class="pr">${x[1]}</span></div>`).join("")}</div></section>` : ''}
      ${d.g.map(g => `<section class="sec"><h2 class="rv">${g[0]}</h2><div class="gl">${g[1].map(li).join("")}</div></section>`).join("")}`;
    carousel(m);
  }

  $$("[data-n]").forEach(a => a.dataset.n === (c ? "inicio" : n ? "nosotros" : "carta") ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
  document.title = c ? "Bluebakery" : n ? "Nosotros · Bluebakery" : `${N[h]} · Bluebakery`;
  m.classList.remove("in");
  void m.offsetWidth;
  m.classList.add("in");
  reveal(m);
  scrollTo(0, 0);
}

/* Eventos globales */
document.addEventListener("click", e => {
  const b = e.target.closest(".fq");
  if (!b) return;
  const fa = b.parentNode, o = fa.classList.contains("open");
  $$(".fa.open").forEach(x => { x.classList.remove("open"); $(".fq", x).setAttribute("aria-expanded", "false"); });
  if (!o) { fa.classList.add("open"); b.setAttribute("aria-expanded", "true"); }
});

let px = 0, py = 0, raf = 0;
addEventListener("pointermove", e => {
  if (RM || e.pointerType !== "mouse" || !document.body.classList.contains("h")) return;
  px = e.clientX / innerWidth - 0.5;
  py = e.clientY / innerHeight - 0.5;
  if (raf) return;
  raf = requestAnimationFrame(() => {
    raf = 0;
    const r = document.documentElement.style;
    r.setProperty("--px", `${px * -26}px`);
    r.setProperty("--py", `${py * -26}px`);
    $$(".dm").forEach(el => {
      const k = +el.dataset.d * -34;
      el.style.translate = `${px * k}px ${py * k}px`;
    });
  });
});

$$("[data-im]").forEach(i => { i.src = IM[i.dataset.im]; });
$("#yr").textContent = new Date().getFullYear();
addEventListener("hashchange", route);
route();