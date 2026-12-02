{
  // número de WhatsApp con el código de Costa Rica (506) - CONFIRMAR con Jacky
  const whatsapp = "50672946790";
  const textoWhatsapp = "Hola, quiero colaborar con la actividad navideña de los niños y adultos mayores.";

  // armo el enlace de WhatsApp con el mensaje ya escrito
  const enlace = "https://wa.me/" + whatsapp + "?text=" + encodeURIComponent(textoWhatsapp);

  // le pongo ese enlace a todos los botones de WhatsApp
  document.querySelectorAll(".js-whatsapp").forEach(function (boton) {
    boton.href = enlace;
    boton.target = "_blank";
    boton.rel = "noopener";
  });

  // botón para copiar el número de SINPE
  const btnCopiar = document.getElementById("btnCopiar");
  const mensaje = document.getElementById("mensajeCopiar");

  btnCopiar.addEventListener("click", function () {
    // copio el número sin el guion
    navigator.clipboard.writeText("72946790")
      .then(function () {
        btnCopiar.textContent = "¡Copiado!";
        mensaje.textContent = "Ya lo puede pegar en la app de su banco. ¡Gracias!";
      })
      .catch(function () {
        // si el navegador no deja copiar, le aviso que lo copie a mano
        mensaje.textContent = "No se pudo copiar. El número es 7294-6790.";
      });
  });
}
