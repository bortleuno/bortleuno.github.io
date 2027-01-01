// Botón «Compartir» y aviso para instalar la web como app. No envía nada a terceros.
(function () {
  var b = document.getElementById("compartir");
  if (b) b.addEventListener("click", function () {
    var c = document.querySelector('link[rel="canonical"]');
    var url = (c ? c.href : location.origin + location.pathname) + location.hash;
    function copiado() {
      var d = document.createElement("div");
      d.className = "copiado"; d.setAttribute("role", "status"); d.textContent = "¡Enlace copiado!";
      document.body.appendChild(d); setTimeout(function () { d.remove(); }, 2000);
    }
    function copia() { navigator.clipboard.writeText(url).then(copiado, function () { prompt("Copia este enlace:", url); }); }
    if (navigator.share) navigator.share({ title: document.title, url: url }).catch(function (e) { if (e.name !== "AbortError") copia(); });
    else copia();
  });

  var oferta = null, cerrado = false;
  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault();
    if (cerrado || document.getElementById("instala")) return;
    oferta = e;
    var d = document.createElement("div");
    d.id = "instala";
    d.innerHTML = '<button type="button" id="instala-ok">Instalar la app</button><button type="button" id="instala-no" aria-label="Cerrar">×</button>';
    document.body.appendChild(d);
    d.querySelector("#instala-ok").onclick = function () { oferta.prompt(); d.remove(); };
    d.querySelector("#instala-no").onclick = function () { cerrado = true; d.remove(); };
  });
})();
