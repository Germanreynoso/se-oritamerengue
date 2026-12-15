// Cortar la torta: alterna entre la foto entera y la cortada.
for (const corte of document.querySelectorAll('[data-corte]')) {
  const boton = corte.querySelector('button');
  const etiqueta = boton.querySelector('span');
  const [entera, adentro] = corte.querySelectorAll('img');
  const pintar = (cortada) => {
    corte.classList.toggle('cortada', cortada);
    etiqueta.textContent = cortada ? corte.dataset.entera : 'Cortar';
    entera.toggleAttribute('aria-hidden', cortada);
    adentro.toggleAttribute('aria-hidden', !cortada);
    for (const img of [entera, adentro]) {
      if (img.hasAttribute('aria-hidden')) img.setAttribute('aria-hidden', 'true');
    }
  };
  pintar(false);
  boton.hidden = false;
  boton.addEventListener('click', () => pintar(!corte.classList.contains('cortada')));
}

// Budines: el sabor elegido pasa al mensaje de WhatsApp.
const sabores = document.querySelector('[data-sabores]');
const consultaSabor = document.querySelector('[data-consulta-sabor]');
sabores.addEventListener('change', ({ target }) => {
  const url = new URL(consultaSabor.href);
  const mensaje = `¡Hola, Señorita Merengue! Se me antoja un budín de ${target.value}. ¿Me pasás precio y disponibilidad?`;
  consultaSabor.href = `${url.origin}${url.pathname}?text=${encodeURIComponent(mensaje)}`;
  consultaSabor.querySelector('span').textContent = `Consultar por budín de ${target.value}`;
});

// La frase de las fiestas solo se muestra del 1 de noviembre al 6 de enero.
const hoy = new Date();
const mes = hoy.getMonth() + 1;
const hayFiestas = mes >= 11 || (mes === 1 && hoy.getDate() <= 6);
document.querySelector('[data-temporada]').hidden = !hayFiestas;

// Botón flotante: aparece al pasar la portada y se va cuando ya está el botón del cierre.
const flotante = document.querySelector('[data-flotante]');
const aLaVista = new Set();
const observador = new IntersectionObserver((entradas) => {
  for (const { target, isIntersecting } of entradas) {
    if (isIntersecting) aLaVista.add(target);
    else aLaVista.delete(target);
  }
  flotante.classList.toggle('visible', aLaVista.size === 0);
});
observador.observe(document.querySelector('.portada .acciones'));
observador.observe(document.querySelector('.cierre'));
