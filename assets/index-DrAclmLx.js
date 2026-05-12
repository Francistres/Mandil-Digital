(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e={nombre:`Mandil de Desarrollador`,usuario:`Francis Tapia`,herramientas:[`TypeScript`,`VS Code`,`Node.js`]},t=document.querySelector(`#app`);function n(){t&&(t.innerHTML=`
      <div class="mandil">
        <h1>${e.nombre}</h1>
        <p>Propietario: <strong>${e.usuario}</strong></p>
        
        <div class="bolsillo">
          <h3>📦 Bolsillo de Herramientas:</h3>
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
    `,document.querySelector(`#btn-agregar`)?.addEventListener(`click`,r),document.querySelectorAll(`.btn-borrar`).forEach(e=>{e.addEventListener(`click`,e=>{let t=e.target;i(parseInt(t.getAttribute(`data-index`)||`0`))})}))}function r(){let t=prompt(`¿Qué herramienta quieres guardar?`);t&&(e.herramientas.push(t),n())}function i(t){e.herramientas.splice(t,1),n()}n();