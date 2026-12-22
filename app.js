const services = [
  { title: "Páginas web informativas", cat: "web", tag: "Web", desc: "Sitios rápidos, responsivos y con movimiento UI para presentar tu marca y convertir visitantes." },
  { title: "Aplicaciones web", cat: "web", tag: "Apps", desc: "Sistemas accesibles desde navegador con cuentas, paneles y flujos interactivos." },
  { title: "Programas a la medida", cat: "web", tag: "Custom", desc: "Software adaptado exactamente a las reglas y operaciones de tu negocio." },
  { title: "Automatizaciones", cat: "auto", tag: "Flujos", desc: "Conecta formularios, hojas, CRM, correos y bases de datos sin trabajo repetitivo." },
  { title: "Bots por WhatsApp", cat: "auto", tag: "WhatsApp", desc: "Atención 24/7, captura de prospectos, cotizaciones rápidas y agendamiento." },
  { title: "Dashboards y análisis de datos", cat: "data", tag: "BI", desc: "Tableros visuales para ventas, inventario, gastos y KPIs en tiempo real." },
  { title: "Integración de IA", cat: "data", tag: "IA", desc: "Asistentes internos sobre tus PDFs/manuales, clasificación de correos y apoyo operativo." },
  { title: "Tiendas en línea (E-commerce)", cat: "ops", tag: "Pagos", desc: "Catálogo, carrito y pasarelas certificadas con verificación de pagos en servidor." },
  { title: "Mantenimiento y soporte", cat: "ops", tag: "SLA", desc: "Actualizaciones, respaldos, optimización de velocidad y mejoras continuas." },
  { title: "Digitalización de documentos", cat: "data", tag: "Procesos", desc: "Convierte papel o Excels dispersos en registros ordenados y consultables." },
  { title: "Rediseño y modernización web", cat: "web", tag: "UX/UI", desc: "Renueva sitios antiguos o lentos hacia una estética moderna y clara en móviles." }
];

const grid = document.getElementById("services-grid");
const filters = document.getElementById("filters");

function renderServices(filter = "all") {
  const items = filter === "all" ? services : services.filter((s) => s.cat === filter);
  grid.innerHTML = items.map((s) => `
    <article class="card tilt-card">
      <span class="card-tag">${s.tag}</span>
      <h3>${s.title}</h3>
      <p>${s.desc}</p>
    </article>
  `).join("");
  attachTilt();
}

function attachTilt() {
  document.querySelectorAll(".tilt-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(800px) rotateX(${(-y * 8).toFixed(2)}deg) rotateY(${(x * 8).toFixed(2)}deg) translateY(-4px)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
}

filters.addEventListener("click", (e) => {
  const btn = e.target.closest(".filter-btn");
  if (!btn) return;
  document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  renderServices(btn.dataset.filter);
});

renderServices();

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

const form = document.getElementById("contact-form");
const statusEl = document.getElementById("form-status");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(form);
  statusEl.textContent = `Listo, ${data.get("nombre")}: solicitud preparada para "${data.get("servicio")}". Conecta este formulario a tu webhook o WhatsApp API para recibirlo.`;
  form.reset();
});

const canvas = document.getElementById("neural-canvas");
const ctx = canvas.getContext("2d");
let nodes = [];
const mouse = { x: -9999, y: -9999 };

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const count = Math.min(75, Math.floor((canvas.width * canvas.height) / 22000));
  nodes = Array.from({ length: count }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    vx: (Math.random() - 0.5) * 0.45,
    vy: (Math.random() - 0.5) * 0.45
  }));
}

window.addEventListener("resize", resize);
window.addEventListener("mousemove", (e) => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
});
resize();

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let i = 0; i < nodes.length; i++) {
    const a = nodes[i];
    a.x += a.vx;
    a.y += a.vy;
    if (a.x < 0 || a.x > canvas.width) a.vx *= -1;
    if (a.y < 0 || a.y > canvas.height) a.vy *= -1;

    ctx.fillStyle = "rgba(34, 211, 238, 0.55)";
    ctx.beginPath();
    ctx.arc(a.x, a.y, 1.8, 0, Math.PI * 2);
    ctx.fill();

    for (let j = i + 1; j < nodes.length; j++) {
      const b = nodes[j];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d < 130) {
        ctx.strokeStyle = `rgba(148, 163, 184, ${(1 - d / 130) * 0.16})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
    }

    const dm = Math.hypot(a.x - mouse.x, a.y - mouse.y);
    if (dm < 160) {
      ctx.strokeStyle = `rgba(168, 85, 247, ${(1 - dm / 160) * 0.45})`;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(mouse.x, mouse.y);
      ctx.stroke();
    }
  }
  requestAnimationFrame(draw);
}
draw();
