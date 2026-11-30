
const formulario = document.getElementById("formularioEvaluacion");
const resultado = document.getElementById("resultado");

// Respuestas correctas
const respuestas = {
    p1: "b",
    p2: "c",
    p3: "d",
    p4: "b",
    p5: "a"
};

formulario.addEventListener("submit", function(evento) {

    evento.preventDefault();

    let puntaje = 0;

    // Revisar las cinco preguntas
    for (let pregunta in respuestas) {

        let seleccionada = document.querySelector(
            `input[name="${pregunta}"]:checked`
        );

        if (seleccionada && seleccionada.value === respuestas[pregunta]) {
            puntaje++;
        }
    }

    let mensaje = "";

    if (puntaje === 5) {
        mensaje = "¡Excelente! Conoces muy bien Pekín.";
    } else if (puntaje >= 3) {
        mensaje = "¡Buen trabajo! Sigue aprendiendo sobre Pekín.";
    } else {
        mensaje = "Puedes mejorar. Revisa la información del blog.";
    }

    resultado.textContent =
        `Tu calificación es ${puntaje}/5. ${mensaje}`;

});

formulario.addEventListener("reset", function() {
    resultado.textContent =
        "Tu calificación aparecerá aquí cuando termines la evaluación.";
});
