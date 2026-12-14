// Catálogo Messier: búsqueda, filtros y orden sobre la tabla ya escrita en el HTML.
// Sin dependencias. Si el JavaScript falla, la tabla completa sigue visible.
(function () {
  'use strict';

  var tabla = document.getElementById('tabla-messier');
  if (!tabla) { return; }

  var cuerpo = tabla.tBodies[0];
  var filas = Array.prototype.slice.call(cuerpo.rows);
  var buscar = document.getElementById('buscar');
  var tipo = document.getElementById('filtro-tipo');
  var estacion = document.getElementById('filtro-estacion');
  var limpiar = document.getElementById('limpiar');
  var recuento = document.getElementById('recuento');
  var vacio = document.getElementById('sin-resultados');

  function normalizar(texto) {
    return texto.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').trim();
  }

  function aplicar() {
    var palabras = normalizar(buscar.value).split(/\s+/).filter(Boolean);
    var t = tipo.value;
    var e = estacion.value;
    var visibles = 0;

    filas.forEach(function (fila) {
      var texto = fila.getAttribute('data-buscar');
      var ok = (!t || fila.getAttribute('data-grupo') === t) &&
               (!e || fila.getAttribute('data-estacion') === e) &&
               palabras.every(function (p) {
                 // "m31" o "31" deben dar M31 y no M3 ni M310
                 if (/^m?\d+$/.test(p)) {
                   return fila.getAttribute('data-m') === p.replace('m', '');
                 }
                 return texto.indexOf(p) !== -1;
               });
      fila.hidden = !ok;
      if (ok) { visibles += 1; }
    });

    recuento.textContent = visibles === filas.length
      ? 'Se muestran los ' + filas.length + ' objetos.'
      : 'Se muestran ' + visibles + ' de ' + filas.length + ' objetos.';
    vacio.hidden = visibles !== 0;
    tabla.hidden = visibles === 0;
  }

  function ordenar(cabecera) {
    var clave = cabecera.getAttribute('data-orden');
    var numerico = cabecera.getAttribute('data-numerico') === 'si';
    var sentido = cabecera.getAttribute('aria-sort') === 'ascending' ? -1 : 1;

    Array.prototype.forEach.call(tabla.tHead.rows[0].cells, function (c) {
      c.removeAttribute('aria-sort');
    });
    cabecera.setAttribute('aria-sort', sentido === 1 ? 'ascending' : 'descending');

    filas.sort(function (a, b) {
      var x = a.getAttribute('data-' + clave);
      var y = b.getAttribute('data-' + clave);
      var r = numerico ? parseFloat(x) - parseFloat(y) : x.localeCompare(y, 'es');
      if (r === 0) { r = parseFloat(a.getAttribute('data-m')) - parseFloat(b.getAttribute('data-m')); }
      return r * sentido;
    });
    filas.forEach(function (fila) { cuerpo.appendChild(fila); });
  }

  Array.prototype.forEach.call(tabla.querySelectorAll('button.orden'), function (boton) {
    boton.addEventListener('click', function () { ordenar(boton.parentNode); });
  });

  buscar.addEventListener('input', aplicar);
  tipo.addEventListener('change', aplicar);
  estacion.addEventListener('change', aplicar);
  limpiar.addEventListener('click', function () {
    buscar.value = '';
    tipo.value = '';
    estacion.value = '';
    aplicar();
    buscar.focus();
  });

  // Permite enlazar a una estación: catalogo-messier.html#verano
  var ancla = decodeURIComponent(window.location.hash.replace('#', ''));
  if (['invierno', 'primavera', 'verano', 'otono'].indexOf(ancla) !== -1) {
    estacion.value = ancla;
  }

  aplicar();
}());
