// Tema claro/oscuro: respeta el del computador y recuerda la elección manual.
const raiz = document.documentElement;
const boton = document.getElementById("tema");

function temaActual() {
  if (raiz.dataset.theme) return raiz.dataset.theme;
  return matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

function etiqueta() {
  // El botón ofrece el tema contrario al que se está viendo.
  boton.textContent = temaActual() === "dark" ? "Tema claro" : "Tema oscuro";
}

try {
  const guardado = localStorage.getItem("minvox-tema");
  if (guardado) raiz.dataset.theme = guardado;
} catch (e) { /* sin almacenamiento: se usa el tema del sistema */ }

boton.addEventListener("click", () => {
  const nuevo = temaActual() === "dark" ? "light" : "dark";
  raiz.dataset.theme = nuevo;
  try { localStorage.setItem("minvox-tema", nuevo); } catch (e) {}
  etiqueta();
});

etiqueta();

// ===== Pedido de código por WhatsApp =====
const NUMERO_WHATSAPP = "573028030839";
const formulario = document.getElementById("pedido");

if (formulario) {
  const campoId = document.getElementById("equipo");
  const aviso = document.getElementById("aviso");

  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();                       // evita que el formulario recargue la página
    aviso.textContent = "";
    aviso.classList.remove("error");

    const plan = formulario.querySelector('input[name="plan"]:checked');
    const id = campoId.value.trim().toUpperCase();

    // El ID es opcional, pero si se escribe debe tener el formato XXXX-XXXX-XXXX
    if (id && !/^[A-Z0-9]{4}(-[A-Z0-9]{4}){2}$/.test(id)) {
      aviso.textContent = "El ID debe tener el formato ABCD-EFGH-1234. Cópialo desde Configuración en MinVox.";
      aviso.classList.add("error");
      campoId.focus();
      return;
    }

    const detalle = id
      ? `Mi ID de equipo es: ${id}.`
      : "Todavía no tengo mi ID; te lo envío cuando instale la app.";
    const mensaje = `Hola, quiero activar MinVox con el plan ${plan.value} (${plan.dataset.precio}). ${detalle}`;

    window.open(`https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(mensaje)}`, "_blank", "noopener");
  });
}
