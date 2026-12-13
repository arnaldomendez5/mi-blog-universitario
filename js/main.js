// SoyUnVirus — scripts de la portada
// Carga progresiva: la lista HTML sigue disponible si JavaScript o JSON fallan.
const esc = value => String(value ?? "").replace(/[&<>\"']/g, char => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;"
}[char]));

const lista = document.getElementById("lista-articulos");
if (lista) {
  fetch("entradas/lista.json")
    .then(response => {
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return response.json();
    })
    .then(articulos => {
      if (!Array.isArray(articulos)) throw new Error("El catálogo no tiene el formato esperado.");
      articulos.sort((a, b) => new Date(b.fecha) - new Date(a.fecha));
      lista.innerHTML = articulos.map(post => `
        <article class="post-preview">
          <h2><a href="entradas/${esc(post.archivo)}">${esc(post.titulo)}</a></h2>
          <p class="resumen">${esc(post.resumen)}</p>
          <div class="meta">
            <span class="fecha">${post.fecha ? new Date(`${esc(post.fecha)}T12:00:00`).toLocaleDateString("es-AR") : ""}</span>
            <div class="etiquetas">${(Array.isArray(post.etiquetas) ? post.etiquetas : []).map(tag => `<span class="etiqueta">#${esc(tag)}</span>`).join("")}</div>
          </div>
        </article>`).join("");
    })
    .catch(error => {
      console.warn("No se pudo actualizar el catálogo dinámico; se conserva la lista HTML.", error);
      const aviso = document.createElement("p");
      aviso.className = "estado-catalogo";
      aviso.setAttribute("role", "status");
      aviso.textContent = "Mostrando el índice disponible. Algunas novedades pueden no estar actualizadas.";
      lista.prepend(aviso);
    });
}

// Terminal del encabezado
const frases = ["Apuntes, código y proyectos", "Biofísica y universidad", "Electrónica y reparaciones", "Inteligencia artificial"];
const tipeo = document.getElementById("tipeo");
let fr = 0, largo = frases[0].length, borrando = true;
function escribir(){
  largo += borrando ? -1 : 1;
  if (largo === 0) { borrando = false; fr = (fr + 1) % frases.length; }
  tipeo.textContent = frases[fr].slice(0, largo);
  let espera = borrando ? 35 : 80;
  if (!borrando && largo === frases[fr].length) { borrando = true; espera = 2200; }
  setTimeout(escribir, espera);
}
const reloj = () => document.getElementById("reloj").textContent = new Date().toLocaleTimeString("es-AR", { hour12: false });
reloj(); setInterval(reloj, 1000);
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) setTimeout(escribir, 2200);

// Lluvia de caracteres
const c = document.getElementById("lluvia");
const x = c ? c.getContext("2d") : null;
const letras = "アイウエオカキクケコサシスセソ0123456789";
const t = 16;
let gotas = [];
function ajustar(){
  c.width = innerWidth; c.height = innerHeight;
  gotas = Array.from({ length: Math.ceil(c.width / t) }, () => Math.random() * c.height / t);
}
function dibujar(){
  if (!x) return;
  x.fillStyle = "rgba(0,0,0,.08)";
  x.fillRect(0, 0, c.width, c.height);
  x.fillStyle = "#ff1744";
  x.font = t + "px monospace";
  gotas.forEach((y, i) => {
    x.fillText(letras[Math.floor(Math.random() * letras.length)], i * t, y * t);
    gotas[i] = (y * t > c.height && Math.random() > .97) ? 0 : y + 1;
  });
}
ajustar();
addEventListener("resize", ajustar);
if (x && !matchMedia("(prefers-reduced-motion: reduce)").matches) setInterval(dibujar, 60);
