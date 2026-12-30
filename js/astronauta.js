// El astronauta de Bortle Uno: un bocadillo que dice dónde estás y adónde puedes ir.
// No guarda nada en el navegador.
(function () {
  var base = document.currentScript.src.replace(/js\/astronauta\.js.*$/, "");
  var ruta = location.pathname.replace(/\\/g, "/");
  var paginas = [
    [/catalogo-messier/, "Estás en el catálogo Messier. Busca por número o filtra por tipo y estación."],
    [/regal/, "Ideas para regalar. Recuerda: al Sol, nunca sin protección."],
    [/merch/, "Aquí están los diseños de Bortle Uno. Cada prenda tiene su botón de compra en Redbubble."],
    [/material/, "Aquí tienes en qué fijarte para elegir prismáticos y gafas de eclipse."],
    [/agenda-2027/, "Esta es la ficha de la Agenda 2027. Ya está a la venta en Amazon."],
    [/cuaderno-messier/, "Esta es la ficha del cuaderno Messier. Ya está a la venta en Amazon."],
    [/cuadernos\.html/, "Aquí están los cuadernos. Te diré cuál está listo y cuáles en preparación."],
    [/guias\/index|guias\/$/, "Estas son las guías. Si empiezas ahora, prueba la de prismáticos."],
    [/escala-bortle/, "Guía de la escala de Bortle: sirve para saber cómo de oscuro es tu cielo."],
    [/eclipse/, "Guía del eclipse de 2027. Nunca mires al Sol sin filtro homologado."],
    [/prismaticos/, "Guía para observar con prismáticos. No hace falta telescopio para empezar."],
    [/empezar-catalogo/, "Guía para empezar con los objetos Messier, paso a paso."],
    [/noticias/, "Esta es la agenda del cielo y del espacio. Las fechas de lanzamientos pueden cambiar: mira la fuente de cada una."],
    [/sobre/, "Aquí te contamos quiénes somos y de dónde salen los datos."],
    [/aviso-legal/, "Privacidad y cookies. Este sitio no usa cookies."]
  ];
  var frase = "¡Hola! Estás en la portada de Bortle Uno. ¿Qué quieres mirar hoy?";
  paginas.some(function (p) { if (p[0].test(ruta)) { frase = p[1]; return true; } return false; });

  var caja = document.createElement("aside");
  caja.className = "astro";
  caja.setAttribute("aria-label", "Guía del sitio");
  caja.innerHTML =
    '<div class="astro-bocadillo"><p></p><ul>' +
    '<li><a href="' + base + 'catalogo-messier.html">Buscar un objeto</a></li>' +
    '<li><a href="' + base + 'guias/index.html">Leer una guía</a></li>' +
    '<li><a href="' + base + 'cuadernos.html">Ver cuadernos</a></li>' +
    '</ul></div>' +
    '<button type="button" class="astro-boton" aria-label="Abrir o cerrar la guía del sitio"><img alt="" width="76" height="76"></button>';
  caja.querySelector("p").textContent = frase;
  var img = caja.querySelector("img");
  img.onerror = function () { img.onerror = null; img.className = "sin-foto"; img.src = base + "img/simbolo.svg"; };
  img.src = base + "img/astronauta.png";
  var bocadillo = caja.querySelector(".astro-bocadillo");
  var boton = caja.querySelector("button");
  function abrir(si) { bocadillo.hidden = !si; boton.setAttribute("aria-expanded", si); }
  abrir(window.matchMedia("(min-width: 900px)").matches);
  boton.addEventListener("click", function () { abrir(bocadillo.hidden); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") abrir(false); });
  document.body.appendChild(caja);
})();
