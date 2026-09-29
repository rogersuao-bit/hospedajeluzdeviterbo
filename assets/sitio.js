(function () {
  "use strict";

  var TELEFONO = "573117724631";
  var PRECIOS = { 1: 45000, 2: 65000 };
  var MAX_NOCHES = 30;

  var pesos = new Intl.NumberFormat("es-CO", { maximumFractionDigits: 0 });
  var fechaLarga = new Intl.DateTimeFormat("es-CO", { weekday: "long", day: "numeric", month: "long" });

  /* ---------- Reserva: arma el mensaje de WhatsApp ---------- */
  var form = document.getElementById("reserva");
  if (form) {
    var llegada = document.getElementById("llegada");
    var salidaNoches = document.getElementById("noches");
    var menos = document.getElementById("menos");
    var mas = document.getElementById("mas");
    var total = document.getElementById("total");
    var detalle = document.getElementById("detalle");
    var boton = document.getElementById("btn-reserva");
    var noches = 1;

    var hoy = new Date();
    var hoyISO = [
      hoy.getFullYear(),
      String(hoy.getMonth() + 1).padStart(2, "0"),
      String(hoy.getDate()).padStart(2, "0")
    ].join("-");
    llegada.min = hoyISO;
    if (!llegada.value) llegada.value = hoyISO;

    var leerFecha = function (iso) {
      if (!iso) return null;
      var p = iso.split("-");
      return new Date(+p[0], +p[1] - 1, +p[2]);
    };

    var personas = function () {
      var elegida = form.querySelector('input[name="personas"]:checked');
      return elegida ? +elegida.value : 1;
    };

    var actualizar = function () {
      var n = personas();
      var suma = PRECIOS[n] * noches;
      var textoNoches = noches + (noches === 1 ? " noche" : " noches");

      salidaNoches.textContent = noches;
      menos.disabled = noches <= 1;
      mas.disabled = noches >= MAX_NOCHES;
      total.textContent = "$" + pesos.format(suma);

      form.querySelectorAll(".opcion").forEach(function (op) {
        op.classList.toggle("activa", op.querySelector("input").checked);
      });

      var lineas = [
        "Hola, quiero reservar en Hospedaje Luz de Viterbo:",
        "• Personas: " + n
      ];
      var entrada = leerFecha(llegada.value);
      if (entrada) {
        var salida = new Date(entrada);
        salida.setDate(salida.getDate() + noches);
        lineas.push("• Llegada: " + fechaLarga.format(entrada));
        lineas.push("• Salida: " + fechaLarga.format(salida) + " (" + textoNoches + ")");
        detalle.textContent = textoNoches + " · salida el " + fechaLarga.format(salida);
      } else {
        lineas.push("• " + textoNoches);
        detalle.textContent = textoNoches;
      }
      lineas.push("• Total estimado: $" + pesos.format(suma));
      lineas.push("¿Tienen disponibilidad?");

      boton.href = "https://wa.me/" + TELEFONO + "?text=" + encodeURIComponent(lineas.join("\n"));
    };

    menos.addEventListener("click", function () {
      if (noches > 1) noches--;
      actualizar();
    });
    mas.addEventListener("click", function () {
      if (noches < MAX_NOCHES) noches++;
      actualizar();
    });
    form.addEventListener("change", actualizar);
    form.addEventListener("submit", function (e) {
      e.preventDefault();
    });
    actualizar();
  }

  /* ---------- Visor de fotos ---------- */
  var visor = document.getElementById("visor");
  if (visor && typeof visor.showModal === "function") {
    var visorImg = document.getElementById("visor-img");
    var visorTexto = document.getElementById("visor-texto");

    document.querySelectorAll(".foto-btn").forEach(function (enlace) {
      enlace.addEventListener("click", function (e) {
        e.preventDefault();
        var miniatura = enlace.querySelector("img");
        visorImg.src = enlace.getAttribute("href");
        visorImg.alt = miniatura.alt;
        visorTexto.textContent = enlace.dataset.texto || "";
        visor.showModal();
      });
    });

    document.getElementById("visor-cerrar").addEventListener("click", function () {
      visor.close();
    });
    visor.addEventListener("click", function (e) {
      if (e.target === visor) visor.close();
    });
  }

  /* ---------- Barra fija: se esconde cuando ya hay un botón de reserva a la vista ---------- */
  var barra = document.querySelector(".barra-movil");
  if (barra && "IntersectionObserver" in window) {
    var aLaVista = new Set();
    var observador = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) {
        if (en.isIntersecting && en.intersectionRatio >= 0.3) aLaVista.add(en.target);
        else aLaVista.delete(en.target);
      });
      barra.classList.toggle("oculta", aLaVista.size > 0);
    }, { threshold: 0.3 });
    document.querySelectorAll("[data-oculta-barra]").forEach(function (el) {
      observador.observe(el);
    });
  }
})();
