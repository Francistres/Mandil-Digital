(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e={nombre:`Mandil de Desarrollador`,usuario:`Francis Tapia`,herramientas:[`TypeScript`,`VS Code`,`Node.js`]};function t(){let n=document.querySelector(`#app`);if(!n){console.error(`No se encontró el elemento #app en el HTML`);return}console.log(`¡El mandil se está dibujando!`),n.innerHTML=`
    <div class="mandil">
      <h1 style="color: white;">${e.nombre}</h1>
      <p style="color: #bdc3c7;">Propietario: <strong>${e.usuario}</strong></p>
      
      <div class="bolsillo">
        <h3 style="color: white;">📦 Bolsillo de Herramientas:</h3>
        <div id="lista-herramientas">
          ${e.herramientas.map((e,t)=>`
            <span class="herramienta-tag">
              ${e} 
              <button class="btn-borrar" data-index="${t}">×</button>
            </span>
          `).join(``)}
        </div>
      </div>

      <button id="btn-agregar">Añadir Herramienta</button>
    </div>
  `,document.querySelector(`#btn-agregar`)?.addEventListener(`click`,()=>{let n=prompt(`¿Qué herramienta quieres guardar?`);n&&(e.herramientas.push(n),t())}),document.querySelectorAll(`.btn-borrar`).forEach(n=>{n.addEventListener(`click`,n=>{let r=n.target,i=parseInt(r.getAttribute(`data-index`)||`0`);e.herramientas.splice(i,1),t()})})}document.readyState===`loading`?document.addEventListener(`DOMContentLoaded`,t):t();