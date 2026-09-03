// SACIPS - Sistema de Asignación de Citas en una IPS
// Script general: validaciones de formularios y manejo de citas

document.addEventListener("DOMContentLoaded", function () {

  // --- Validación genérica: evita enviar formularios con campos vacíos ---
  const formularios = document.querySelectorAll("form[data-validar]");
  formularios.forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const campos = form.querySelectorAll("input[required], select[required]");
      let valido = true;

      campos.forEach(function (campo) {
        if (!campo.value.trim()) {
          valido = false;
          campo.style.borderColor = "#ef4444";
        } else {
          campo.style.borderColor = "#d1d5db";
        }
      });

      if (!valido) {
        mostrarMensaje(form, "Por favor completa todos los campos.", "error");
        return;
      }

      // Acción según la página (definida en data-accion del formulario)
      const accion = form.getAttribute("data-accion");
      if (accion === "login") {
        window.location.href = "agendar.html";
      } else if (accion === "registro") {
        mostrarMensaje(form, "Cuenta creada correctamente. Redirigiendo...", "exito");
        setTimeout(function () { window.location.href = "index.html"; }, 1200);
      } else if (accion === "recuperar") {
        mostrarMensaje(form, "Enlace de recuperación enviado a tu correo.", "exito");
        setTimeout(function () { window.location.href = "index.html"; }, 1200);
      } else if (accion === "agendar") {
        guardarCita(form);
        window.location.href = "mis-citas.html";
      }
    });
  });

  function mostrarMensaje(form, texto, tipo) {
    let aviso = form.querySelector(".aviso");
    if (!aviso) {
      aviso = document.createElement("p");
      aviso.className = "aviso";
      aviso.style.fontSize = "13px";
      aviso.style.marginTop = "10px";
      aviso.style.textAlign = "center";
      form.appendChild(aviso);
    }
    aviso.textContent = texto;
    aviso.style.color = tipo === "error" ? "#ef4444" : "#10b981";
  }

  // --- Guardar una nueva cita en localStorage ---
  function guardarCita(form) {
    const especialidad = form.querySelector("#especialidad").value;
    const medico = form.querySelector("#medico").value;
    const fecha = form.querySelector("#fecha").value;
    const hora = form.querySelector("#hora").value;

    const citas = JSON.parse(localStorage.getItem("sacips_citas") || "[]");
    citas.push({ especialidad, medico, fecha, hora });
    localStorage.setItem("sacips_citas", JSON.stringify(citas));
  }

  // --- Listar citas guardadas en la pantalla "Mis Citas" ---
  const listaCitas = document.getElementById("lista-citas");
  if (listaCitas) {
    renderizarCitas();
  }

  function renderizarCitas() {
    const citas = JSON.parse(localStorage.getItem("sacips_citas") || "[]");
    listaCitas.innerHTML = "";

    if (citas.length === 0) {
      listaCitas.innerHTML = '<p class="mensaje-vacio">Aún no tienes citas agendadas.</p>';
      return;
    }

    citas.forEach(function (cita, index) {
      const div = document.createElement("div");
      div.className = "tarjeta-cita";
      div.innerHTML =
        "<strong>" + cita.especialidad + "</strong> &mdash; " + cita.medico + "<br>" +
        cita.fecha + " a las " + cita.hora +
        '<br><button class="boton cancelar" style="margin-top:8px;padding:6px 12px;font-size:12px;width:auto" data-index="' + index + '">Cancelar</button>';
      listaCitas.appendChild(div);
    });

    // Botones de cancelar
    listaCitas.querySelectorAll("button[data-index]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const citas = JSON.parse(localStorage.getItem("sacips_citas") || "[]");
        citas.splice(parseInt(btn.getAttribute("data-index")), 1);
        localStorage.setItem("sacips_citas", JSON.stringify(citas));
        renderizarCitas();
      });
    });
  }

});
