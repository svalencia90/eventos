// 1. Evento click: cambia el color de fondo de la página 
const botonColor = document.querySelector("#boton-color");
 
function generarColorAleatorio() { 
  const rojo = Math.floor(Math.random() * 256); 
  const verde = Math.floor(Math.random() * 256); 
  const azul = Math.floor(Math.random() * 256); 
  return `rgb(${rojo}, ${verde}, ${azul})`; 
}
 
botonColor.addEventListener("click", () => { 
  document.body.style.backgroundColor = generarColorAleatorio(); 
});
 
// 2. Evento keydown: detecta la tecla presionada 
const campoTexto = document.querySelector("#campo-texto"); 
const salidaTecla = document.querySelector("#salida-tecla");
 
campoTexto.addEventListener("keydown", (evento) => { 
  salidaTecla.textContent = `Presionaste la tecla: ${evento.key}`; 
});
 
// 3. Evento submit: valida el formulario 
const formulario = document.querySelector("#formulario"); 
const campoNombre = document.querySelector("#nombre"); 
const campoApellido = document.querySelector("#apellido"); 
const mensajeFormulario = document.querySelector("#mensaje-formulario");
 
formulario.addEventListener("submit", (evento) => { 
  evento.preventDefault();
 
  if (campoNombre.value.trim() === "" || campoApellido.value.trim() === "") { 
    mensajeFormulario.textContent = "Error: debes completar ambos campos."; 
    mensajeFormulario.style.color = "red"; 
  } else { 
    mensajeFormulario.textContent = "Formulario enviado correctamente."; 
    mensajeFormulario.style.color = "green"; 
    campoNombre.value = ""; 
    campoApellido.value = ""; 
  } 
}); 

// 4. Burbujeo de eventos 
const contenedorBurbujeo = document.querySelector("#contenedor-burbujeo"); 
const botonBurbujeo = document.querySelector("#boton-burbujeo"); 
const registroBurbujeo = document.querySelector("#registro-burbujeo");
 
function registrarEvento(evento) { 
  const objetivo = evento.target.tagName; 
  const manejadorActual = evento.currentTarget.tagName; 
  registroBurbujeo.textContent += 
    `target: ${objetivo} | currentTarget: ${manejadorActual}\n`; 
}
 
botonBurbujeo.addEventListener("click", registrarEvento); 
contenedorBurbujeo.addEventListener("click", registrarEvento); 
document.body.addEventListener("click", registrarEvento);

// 5. Detener el burbujeo con stopPropagation() 
botonBurbujeo.addEventListener("click", (evento) => { 
  evento.stopPropagation(); 
  registroBurbujeo.textContent += "El burbujeo fue detenido en BUTTON\n"; 
});

// 6. Delegación de eventos
const contenedorRecuadros = document.querySelector("#contenedor-recuadros");
contenedorRecuadros.addEventListener("click", (evento) => {
if (evento.target.classList.contains("recuadro")) {
evento.target.style.backgroundColor = generarColorAleatorio();
}
});

document.body.addEventListener("click", registrarEvento, { capture: true });
contenedorBurbujeo.addEventListener("click", registrarEvento, { capture: true });
botonBurbujeo.addEventListener("click", registrarEvento);

const nuevaTarea = document.querySelector("#nueva-tarea"); 
const botonAgregar = document.querySelector("#agregar-tarea"); 
const listaTareas = document.querySelector("#lista-tareas"); 

botonAgregar.addEventListener("click", () => { 
  const texto = nuevaTarea.value.trim(); 
  if (texto === "") { 
    alert("Escribe una tarea antes de agregarla."); 
    return; 
  } 
  const tarea = document.createElement("li"); 
  tarea.textContent = texto; 
  tarea.className = "tarea"; 
  listaTareas.appendChild(tarea); 
  nuevaTarea.value = ""; 
});
 
listaTareas.addEventListener("click", (evento) => { 
  if (evento.target.classList.contains("tarea")) { 
    evento.target.remove(); 
  } 
});