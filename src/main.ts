// 1. Definimos la estructura de datos (Interfaz)
interface MandilDatos {
  nombre: string;
  usuario: string;
  herramientas: string[];
}

// 2. Creamos el objeto inicial
const miMandil: MandilDatos = {
  nombre: "Mandil de Desarrollador",
  usuario: "Francis Tapia",
  herramientas: ["TypeScript", "VS Code", "Node.js"]
};

// 3. Seleccionamos el elemento del DOM (con Generics)
const app = document.querySelector<HTMLDivElement>('#app');

// 4. Función para renderizar (dibujar) la página
function render() {
  if (app) {
    app.innerHTML = `
      <div class="mandil">
        <h1>${miMandil.nombre}</h1>
        <p>Propietario: <strong>${miMandil.usuario}</strong></p>
        
        <div class="bolsillo">
          <h3> Bolsillo de Herramientas:</h3>
          <div id="lista-herramientas">
            ${miMandil.herramientas.map(h => `<span class="herramienta-tag">${h}</span>`).join('')}
          </div>
        </div>

        <button id="btn-agregar">Añadir Herramienta</button>
      </div>
    `;

    // Asignar evento al botón
    const btn = document.querySelector<HTMLButtonElement>('#btn-agregar');
    btn?.addEventListener('click', agregarHerramienta);
  }
}

// 5. Lógica para agregar elementos
function agregarHerramienta() {
  const nueva = prompt("¿Qué herramienta quieres guardar?");
  if (nueva) {
    miMandil.herramientas.push(nueva);
    render(); 
  }
}

render();