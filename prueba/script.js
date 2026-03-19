// Selecciona el formulario del DOM para escuchar el evento de envío
const form = document.querySelector('form');

// Escucha el evento submit del formulario
form.addEventListener('submit', async (e) => {
    // Previene el comportamiento por defecto del navegador (recargar la página)
    e.preventDefault();

    // Construye el objeto con los datos ingresados por el usuario
    const data = {
        nombre: document.getElementById("nombre").value,
        producto: document.getElementById("producto").value,
        comentario: document.getElementById("comentario").value
    };

    // Validación básica: producto y comentario son campos obligatorios
    if (!data.producto || !data.comentario) {
        alert("Completa los campos obligatorios");
        return;
    }

    try {
        // Envía los datos al Web App de Google Apps Script mediante POST
        // El body se serializa a JSON para que el script pueda parsearlo con JSON.parse()
        const respuesta = await fetch('https://script.google.com/macros/s/AKfycbzrkLpKCtfsPNqEedV5O4o-5YYOLf7jMWKeekCA6xrTKXSlyttB1GVyTvaO7hwfeIpwoA/exec', {
            method: "post",
            body: JSON.stringify(data)
        });

        // Parsea la respuesta JSON devuelta por el Apps Script (ej: { mensaje: "OK" })
        const resultado = await respuesta.json();
        console.log("Respuesta del servidor:", resultado);

        // Notifica al usuario que el envío fue exitoso
        alert("Tu feedback ha sido enviado con éxito.");

        // Limpia el formulario para permitir un nuevo envío
        form.reset();

    } catch (error) {
        // Captura errores de red o de parseo y notifica al usuario
        alert("Hubo un error al enviar tu feedback.");
        console.error("Error:", error);
    }
});