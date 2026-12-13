
// ======================================================
// EL FANTASMA DEL TRABAJO
// Cuestionarios de autoconocimiento y bienestar laboral
// ======================================================

document.addEventListener("DOMContentLoaded", () => {

    // --------------------------------------------------
    // 1. REFERENCIAS A LOS ELEMENTOS DE LA PÁGINA
    // --------------------------------------------------

    const obtener = (id) => document.getElementById(id);

    const elementos = {
        // Cuestionario rápido
        inicioRapido: obtener("inicio-rapido"),
        contenidoRapido: obtener("contenido-rapido"),
        resultadoRapido: obtener("resultado-rapido"),
        preguntaRapida: obtener("pregunta-rapida"),
        opcionesRapidas: obtener("opciones-rapidas"),
        numeroPregunta: obtener("numero-pregunta"),
        porcentajeRapido: obtener("porcentaje-progreso"),
        rellenoRapido: obtener("relleno-progreso"),
        interpretacionRapida: obtener("interpretacion-rapida"),
        recomendacionesRapidas: obtener("recomendaciones-rapidas"),

        // Cuestionario profundo
        inicioProfundo: obtener("inicio-profundo"),
        contenidoProfundo: obtener("contenido-profundo"),
        resultadoProfundo: obtener("resultado-profundo"),
        preguntaProfunda: obtener("pregunta-profunda"),
        opcionesProfundas: obtener("opciones-profundas"),
        numeroPreguntaProfunda: obtener("numero-pregunta-profunda"),
        porcentajeProfundo: obtener("porcentaje-progreso-profundo"),
        rellenoProfundo: obtener("relleno-progreso-profundo"),
        resultadosDimensiones: obtener("resultados-dimensiones"),
        interpretacionProfunda: obtener("interpretacion-profunda"),
        recomendacionesProfundas: obtener("recomendaciones-profundas"),
        graficaDimensiones: obtener("grafica-dimensiones")
    };

    // --------------------------------------------------
    // 2. CUESTIONARIO RÁPIDO
    // --------------------------------------------------

    const preguntasRapidas = [
        "Después de terminar mi jornada, sigo pensando en asuntos pendientes del trabajo.",
        "Me cuesta dejar de preocuparme por situaciones laborales cuando estoy en casa.",
        "Reviso mensajes, correos o notificaciones de trabajo durante mi tiempo libre.",
        "Siento que las preocupaciones laborales afectan mi descanso.",
        "Me resulta difícil concentrarme en actividades personales porque pienso en el trabajo.",
        "Tengo dificultades para separar mi vida laboral de mi vida personal.",
        "Durante mi tiempo libre puedo disfrutar actividades sin pensar constantemente en mis responsabilidades laborales.",
        "Consigo dedicar tiempo a mis actividades personales sin sentir culpa por no estar trabajando."
    ];

    const opcionesRespuesta = [
        "Nunca",
        "Rara vez",
        "A veces",
        "Frecuentemente",
        "Siempre"
    ];

    // Las preguntas 7 y 8 expresan situaciones favorables.
    // Por ello, su puntuación se invierte para que un valor
    // alto represente mayor dificultad percibida.
    const preguntasRapidasInversas = [6, 7];

    let respuestasRapidas = [];
    let preguntaRapidaActual = 0;

    // --------------------------------------------------
    // 3. CUESTIONARIO PROFUNDO
    // --------------------------------------------------

    const preguntasProfundas = [
        // Dimensión 1: Desconexión mental
        "Al terminar mi jornada, sigo pensando en los problemas que ocurrieron en el trabajo.",
        "Durante mi tiempo libre me cuesta dejar de pensar en mis responsabilidades laborales.",
        "Las situaciones del trabajo continúan ocupando mi mente incluso cuando ya estoy descansando.",
        "Me resulta difícil dejar de preocuparme por asuntos laborales al finalizar el día.",
        "Siento que mi mente permanece conectada al trabajo aunque esté realizando actividades personales.",

        // Dimensión 2: Control del tiempo libre
        "Puedo decidir libremente cómo organizar mi tiempo después del trabajo.",
        "Tengo la posibilidad de elegir actividades personales sin que el trabajo interfiera.",
        "Logro establecer límites entre mis horarios laborales y mi tiempo personal.",
        "Puedo decir que no a actividades laborales que invaden injustificadamente mi tiempo libre.",
        "Siento que tengo control sobre la manera en que utilizo mi tiempo fuera del trabajo.",

        // Dimensión 3: Relajación
        "Después de trabajar, encuentro dificultades para sentirme tranquilo.",
        "Al finalizar mi jornada, continúo experimentando tensión relacionada con el trabajo.",
        "Me cuesta realizar actividades que me permitan descansar mentalmente.",
        "Durante mi tiempo libre siento que debo mantenerme ocupado y no logro relajarme.",
        "Tengo dificultades para recuperar mi energía después de una jornada laboral.",

        // Dimensión 4: Actividades enriquecedoras
        "Dedico tiempo a actividades personales que disfruto y que me hacen sentir bien.",
        "Realizo actividades que me permiten aprender, desarrollar habilidades o descubrir intereses.",
        "Busco espacios para convivir con familiares, amistades o personas importantes para mí.",
        "Practico actividades recreativas, deportivas o culturales durante mi tiempo libre.",
        "Procuro realizar actividades que contribuyen a mi crecimiento y bienestar personal."
    ];

    // Escala de respuesta del cuestionario profundo:
    // 0 = Nunca, 1 = Rara vez, 2 = A veces,
    // 3 = Frecuentemente, 4 = Siempre.

    const dimensiones = [
        {
            nombre: "Desconexión mental",
            inicio: 0,
            fin: 5,
            descripcion: "Capacidad para dejar de pensar en las responsabilidades y preocupaciones laborales durante el tiempo libre."
        },
        {
            nombre: "Control del tiempo libre",
            inicio: 5,
            fin: 10,
            descripcion: "Percepción de autonomía para decidir cómo utilizar el tiempo fuera de la jornada laboral."
        },
        {
            nombre: "Relajación",
            inicio: 10,
            fin: 15,
            descripcion: "Posibilidad de disminuir la tensión y alcanzar estados de tranquilidad después del trabajo."
        },
        {
            nombre: "Actividades enriquecedoras",
            inicio: 15,
            fin: 20,
            descripcion: "Participación en actividades personales que favorecen el desarrollo, la satisfacción y el bienestar."
        }
    ];

    // Preguntas favorables: una respuesta frecuente
    // representa una condición positiva. Se invierte
    // su puntuación para mantener el mismo criterio:
    // mayor puntuación = mayor dificultad percibida.
    const preguntasProfundasInversas = [
        5, 6, 7, 8, 9,
        15, 16, 17, 18, 19
    ];

    let respuestasProfundas = [];
    let preguntaProfundaActual = 0;

    // --------------------------------------------------
    // 4. FUNCIONES GENERALES
    // --------------------------------------------------

    function mostrarElemento(elemento, mostrar) {
        if (elemento) {
            elemento.hidden = !mostrar;
        }
    }

    function desplazarA(elemento) {
        if (elemento) {
            elemento.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    }

    function calcularPuntuacion(respuesta, indice, preguntasInversas) {
        return preguntasInversas.includes(indice)
            ? 4 - respuesta
            : respuesta;
    }

    function clasificarResultado(puntuacion, limiteFavorable, limiteIntermedio) {
        if (puntuacion <= limiteFavorable) {
            return "favorable";
        }

        if (puntuacion <= limiteIntermedio) {
            return "fortalecer";
        }

        return "atencion";
    }

// --------------------------------------------------
// 5. INICIO Y NAVEGACIÓN DEL CUESTIONARIO RÁPIDO
// --------------------------------------------------

function iniciarCuestionarioRapido() {
    respuestasRapidas = [];
    preguntaRapidaActual = 0;

    mostrarElemento(elementos.inicioRapido, false);
    mostrarElemento(elementos.contenidoRapido, true);
    mostrarElemento(elementos.resultadoRapido, false);

    mostrarPreguntaRapida();
    desplazarA(elementos.contenidoRapido);
}

// --------------------------------------------------
// 6. MOSTRAR PREGUNTA RÁPIDA
// --------------------------------------------------

function mostrarPreguntaRapida() {
    const indice = preguntaRapidaActual;
    const total = preguntasRapidas.length;

    if (!elementos.preguntaRapida || !elementos.opcionesRapidas) {
        return;
    }

    elementos.preguntaRapida.textContent = preguntasRapidas[indice];

    elementos.opcionesRapidas.innerHTML = "";

    opcionesRespuesta.forEach((opcion, valor) => {
        const boton = document.createElement("button");

        boton.type = "button";
        boton.className = "opcion-respuesta";
        boton.textContent = opcion;

        if (respuestasRapidas[indice] === valor) {
            boton.classList.add("seleccionada");
            boton.setAttribute("aria-pressed", "true");
        } else {
            boton.setAttribute("aria-pressed", "false");
        }

        boton.addEventListener("click", () => {
            respuestasRapidas[indice] = valor;

            mostrarPreguntaRapida();

            const siguiente = obtener("siguiente-rapido");
            if (siguiente) {
                siguiente.disabled = false;
            }
        });

        elementos.opcionesRapidas.appendChild(boton);
    });

    if (elementos.numeroPregunta) {
        elementos.numeroPregunta.textContent =
            `Pregunta ${indice + 1} de ${total}`;
    }

    const porcentaje = Math.round((indice / total) * 100);

    if (elementos.porcentajeRapido) {
        elementos.porcentajeRapido.textContent = `${porcentaje}%`;
    }

    if (elementos.rellenoRapido) {
        elementos.rellenoRapido.style.width = `${porcentaje}%`;
    }

    const anterior = obtener("anterior-rapido");
    const siguiente = obtener("siguiente-rapido");

    if (anterior) {
        anterior.disabled = indice === 0;
    }

    if (siguiente) {
        siguiente.disabled = respuestasRapidas[indice] === undefined;
        siguiente.textContent =
            indice === total - 1 ? "Ver resultados" : "Siguiente";
    }
}

// --------------------------------------------------
// 7. AVANZAR Y RETROCEDER
// --------------------------------------------------

function avanzarPreguntaRapida() {
    if (respuestasRapidas[preguntaRapidaActual] === undefined) {
        return;
    }

    if (preguntaRapidaActual < preguntasRapidas.length - 1) {
        preguntaRapidaActual++;
        mostrarPreguntaRapida();
    } else {
        calcularResultadoRapido();
    }
}

function retrocederPreguntaRapida() {
    if (preguntaRapidaActual > 0) {
        preguntaRapidaActual--;
        mostrarPreguntaRapida();
    }
}

// --------------------------------------------------
// 8. CALCULAR RESULTADO DEL CUESTIONARIO RÁPIDO
// --------------------------------------------------

function calcularResultadoRapido() {
    const puntuacion = respuestasRapidas.reduce(
        (total, respuesta, indice) => {
            return total + calcularPuntuacion(
                respuesta,
                indice,
                preguntasRapidasInversas
            );
        },
        0
    );

    const clasificacion = clasificarResultado(puntuacion, 7, 15);

    const interpretaciones = {
        favorable: {
            titulo: "Recursos favorables",
            texto: "Tus respuestas sugieren que, en general, cuentas con recursos para separar tus responsabilidades laborales de tu vida personal. Parece que puedes disponer de momentos de descanso y realizar actividades fuera del trabajo. Es importante mantener estos hábitos y continuar protegiendo tus espacios personales."
        },

        fortalecer: {
            titulo: "Aspectos por fortalecer",
            texto: "Tus respuestas muestran algunas dificultades para desconectarte de las responsabilidades laborales. Es posible que ciertos pensamientos, pendientes o preocupaciones continúen presentes durante tu tiempo libre. Identificar estos momentos y establecer límites puede ayudarte a favorecer tu recuperación."
        },

        atencion: {
            titulo: "Mayor dificultad percibida",
            texto: "Tus respuestas reflejan dificultades importantes para separar las preocupaciones laborales de tu vida personal. Esto puede interferir con tus espacios de descanso, convivencia y actividades personales. Conviene prestar atención a estos patrones y considerar estrategias de recuperación y apoyo cuando sea necesario."
        }
    };

    const recomendaciones = {
        favorable: [
            "Conserva horarios definidos para tus actividades laborales y personales.",
            "Continúa realizando actividades recreativas que favorezcan tu bienestar.",
            "Protege tus momentos de descanso y evita interrupciones laborales innecesarias.",
            "Mantén espacios de convivencia y actividades que disfrutes."
        ],

        fortalecer: [
            "Establece un horario para finalizar tus actividades laborales.",
            "Evita revisar mensajes y correos de trabajo durante tus momentos de descanso, cuando sea posible.",
            "Realiza actividades que te permitan cambiar el foco de atención.",
            "Identifica las preocupaciones laborales que aparecen con mayor frecuencia.",
            "Procura mantener una rutina de sueño y descanso."
        ],

        atencion: [
            "Establece límites claros entre tus responsabilidades laborales y personales.",
            "Identifica qué situaciones dificultan tu desconexión después de la jornada.",
            "Incorpora pausas, actividades recreativas y momentos de relajación.",
            "Busca apoyo en personas de confianza cuando las preocupaciones sean persistentes.",
            "Si el malestar interfiere con tu vida cotidiana, considera acudir con un profesional de la salud mental."
        ]
    };

    const resultado = interpretaciones[clasificacion];

    if (elementos.interpretacionRapida) {
        elementos.interpretacionRapida.innerHTML = `
            <h3>${resultado.titulo}</h3>
            <p>${resultado.texto}</p>
            <p><strong>Puntuación obtenida:</strong> ${puntuacion} de 32</p>
        `;
    }

    if (elementos.recomendacionesRapidas) {
        elementos.recomendacionesRapidas.innerHTML = `
            <h3>Recomendaciones orientativas</h3>
            <ul>
                ${recomendaciones[clasificacion]
                    .map(item => `<li>${item}</li>`)
                    .join("")}
            </ul>
        `;
    }

    mostrarElemento(elementos.contenidoRapido, false);
    mostrarElemento(elementos.resultadoRapido, true);

    if (elementos.porcentajeRapido) {
        elementos.porcentajeRapido.textContent = "100%";
    }

    if (elementos.rellenoRapido) {
        elementos.rellenoRapido.style.width = "100%";
    }

    desplazarA(elementos.resultadoRapido);
}

// --------------------------------------------------
// 9. REINICIAR CUESTIONARIO RÁPIDO
// --------------------------------------------------

function reiniciarCuestionarioRapido() {
    respuestasRapidas = [];
    preguntaRapidaActual = 0;

    mostrarElemento(elementos.resultadoRapido, false);
    mostrarElemento(elementos.contenidoRapido, false);
    mostrarElemento(elementos.inicioRapido, true);

    const siguiente = obtener("siguiente-rapido");

    if (siguiente) {
        siguiente.disabled = true;
        siguiente.textContent = "Siguiente";
    }

    if (elementos.porcentajeRapido) {
        elementos.porcentajeRapido.textContent = "0%";
    }

    if (elementos.rellenoRapido) {
        elementos.rellenoRapido.style.width = "0%";
    }

    desplazarA(elementos.inicioRapido);
}

// --------------------------------------------------
// 10. CONECTAR BOTONES DEL CUESTIONARIO RÁPIDO
// --------------------------------------------------

const botonComenzarRapido = obtener("comenzar-rapido");
const botonAnteriorRapido = obtener("anterior-rapido");
const botonSiguienteRapido = obtener("siguiente-rapido");
const botonReiniciarRapido = obtener("reiniciar-rapido");

if (botonComenzarRapido) {
    botonComenzarRapido.addEventListener(
        "click",
        iniciarCuestionarioRapido
    );
}

if (botonAnteriorRapido) {
    botonAnteriorRapido.addEventListener(
        "click",
        retrocederPreguntaRapida
    );
}

if (botonSiguienteRapido) {
    botonSiguienteRapido.addEventListener(
        "click",
        avanzarPreguntaRapida
    );
}

if (botonReiniciarRapido) {
    botonReiniciarRapido.addEventListener(
        "click",
        reiniciarCuestionarioRapido
    );
}

// --------------------------------------------------
// 11. INICIAR CUESTIONARIO PROFUNDO
// --------------------------------------------------

function iniciarCuestionarioProfundo() {
    respuestasProfundas = [];
    preguntaProfundaActual = 0;

    mostrarElemento(elementos.inicioProfundo, false);
    mostrarElemento(elementos.contenidoProfundo, true);
    mostrarElemento(elementos.resultadoProfundo, false);

    mostrarPreguntaProfunda();
    desplazarA(elementos.contenidoProfundo);
}

// --------------------------------------------------
// 12. MOSTRAR PREGUNTA PROFUNDA
// --------------------------------------------------

function mostrarPreguntaProfunda() {
    const indice = preguntaProfundaActual;
    const total = preguntasProfundas.length;

    if (!elementos.preguntaProfunda || !elementos.opcionesProfundas) {
        return;
    }

    elementos.preguntaProfunda.textContent = preguntasProfundas[indice];
    elementos.opcionesProfundas.innerHTML = "";

    opcionesRespuesta.forEach((opcion, valor) => {
        const boton = document.createElement("button");

        boton.type = "button";
        boton.className = "opcion-respuesta";
        boton.textContent = opcion;

        if (respuestasProfundas[indice] === valor) {
            boton.classList.add("seleccionada");
            boton.setAttribute("aria-pressed", "true");
        } else {
            boton.setAttribute("aria-pressed", "false");
        }

        boton.addEventListener("click", () => {
            respuestasProfundas[indice] = valor;
            mostrarPreguntaProfunda();

            const siguiente = obtener("siguiente-profundo");

            if (siguiente) {
                siguiente.disabled = false;
            }
        });

        elementos.opcionesProfundas.appendChild(boton);
    });

    if (elementos.numeroPreguntaProfunda) {
        elementos.numeroPreguntaProfunda.textContent =
            `Pregunta ${indice + 1} de ${total}`;
    }

    const porcentaje = Math.round((indice / total) * 100);

    if (elementos.porcentajeProfundo) {
        elementos.porcentajeProfundo.textContent = `${porcentaje}%`;
    }

    if (elementos.rellenoProfundo) {
        elementos.rellenoProfundo.style.width = `${porcentaje}%`;
    }

    const anterior = obtener("anterior-profundo");
    const siguiente = obtener("siguiente-profundo");

    if (anterior) {
        anterior.disabled = indice === 0;
    }

    if (siguiente) {
        siguiente.disabled = respuestasProfundas[indice] === undefined;
        siguiente.textContent =
            indice === total - 1 ? "Ver resultados" : "Siguiente";
    }
}

// --------------------------------------------------
// 13. NAVEGACIÓN DEL CUESTIONARIO PROFUNDO
// --------------------------------------------------

function avanzarPreguntaProfunda() {
    if (respuestasProfundas[preguntaProfundaActual] === undefined) {
        return;
    }

    if (preguntaProfundaActual < preguntasProfundas.length - 1) {
        preguntaProfundaActual++;
        mostrarPreguntaProfunda();
    } else {
        calcularResultadoProfundo();
    }
}

function retrocederPreguntaProfunda() {
    if (preguntaProfundaActual > 0) {
        preguntaProfundaActual--;
        mostrarPreguntaProfunda();
    }
}

// --------------------------------------------------
// 14. CALCULAR RESULTADOS POR DIMENSIÓN
// --------------------------------------------------

function calcularResultadoProfundo() {
    const puntuaciones = dimensiones.map(dimension => {
        let puntuacion = 0;

        for (let i = dimension.inicio; i < dimension.fin; i++) {
            puntuacion += calcularPuntuacion(
                respuestasProfundas[i],
                i,
                preguntasProfundasInversas
            );
        }

        return {
            nombre: dimension.nombre,
            descripcion: dimension.descripcion,
            puntuacion,
            clasificacion: clasificarResultado(puntuacion, 6, 13)
        };
    });

    const puntuacionTotal = puntuaciones.reduce(
        (total, dimension) => total + dimension.puntuacion,
        0
    );

    const clasificacionTotal = clasificarResultado(
        puntuacionTotal,
        26,
        53
    );

    mostrarResultadosDimensiones(puntuaciones);

    const textosGenerales = {
        favorable: "Tus respuestas sugieren que cuentas con recursos favorables para recuperarte después de tu jornada laboral. Es importante conservar tus hábitos de descanso, autonomía y actividades personales.",

        fortalecer: "Tus respuestas muestran aspectos que pueden fortalecerse en tu proceso de recuperación. Conviene identificar qué dimensiones requieren mayor atención y desarrollar estrategias que favorezcan tu bienestar fuera del trabajo.",

        atencion: "Tus respuestas reflejan dificultades importantes en tu recuperación después del trabajo. Es recomendable prestar atención a tus hábitos, límites personales y condiciones laborales, así como considerar apoyo profesional si estas dificultades afectan tu vida cotidiana."
    };

    if (elementos.interpretacionProfunda) {
        elementos.interpretacionProfunda.innerHTML = `
            <h3>Interpretación general</h3>
            <p>${textosGenerales[clasificacionTotal]}</p>
            <p><strong>Puntuación total:</strong> ${puntuacionTotal} de 80</p>
        `;
    }

    generarRecomendacionesProfundas(puntuaciones);

    mostrarElemento(elementos.contenidoProfundo, false);
    mostrarElemento(elementos.resultadoProfundo, true);

    if (elementos.porcentajeProfundo) {
        elementos.porcentajeProfundo.textContent = "100%";
    }

    if (elementos.rellenoProfundo) {
        elementos.rellenoProfundo.style.width = "100%";
    }

    crearGraficaDimensiones(puntuaciones);

    desplazarA(elementos.resultadoProfundo);
}

// --------------------------------------------------
// 15. MOSTRAR RESULTADOS DE LAS CUATRO DIMENSIONES
// --------------------------------------------------

function mostrarResultadosDimensiones(puntuaciones) {
    if (!elementos.resultadosDimensiones) {
        return;
    }

    elementos.resultadosDimensiones.innerHTML = "";

    puntuaciones.forEach(dimension => {
        const tarjeta = document.createElement("article");

        tarjeta.className = `tarjeta-dimension ${dimension.clasificacion}`;

        let estado = "";

        if (dimension.clasificacion === "favorable") {
            estado = "Recursos favorables";
        } else if (dimension.clasificacion === "fortalecer") {
            estado = "Aspectos por fortalecer";
        } else {
            estado = "Mayor dificultad percibida";
        }

        tarjeta.innerHTML = `
            <h3>${dimension.nombre}</h3>
            <p>${dimension.descripcion}</p>
            <p><strong>Resultado:</strong> ${dimension.puntuacion} de 20</p>
            <p><strong>Interpretación:</strong> ${estado}</p>
        `;

        elementos.resultadosDimensiones.appendChild(tarjeta);
    });
}

// --------------------------------------------------
// 16. RECOMENDACIONES POR DIMENSIÓN
// --------------------------------------------------

function generarRecomendacionesProfundas(puntuaciones) {
    if (!elementos.recomendacionesProfundas) {
        return;
    }

    const recomendaciones = {
        "Desconexión mental": [
            "Establece un ritual para cerrar tu jornada laboral.",
            "Evita trasladar pendientes laborales a tus espacios personales.",
            "Realiza actividades que dirijan tu atención hacia el presente."
        ],

        "Control del tiempo libre": [
            "Define horarios de disponibilidad y de descanso.",
            "Organiza tu tiempo libre de acuerdo con tus intereses.",
            "Establece límites razonables ante las solicitudes laborales fuera de horario."
        ],

        "Relajación": [
            "Incorpora ejercicios de respiración y relajación.",
            "Busca momentos de tranquilidad sin exigencias de productividad.",
            "Mantén hábitos de sueño y descanso adecuados."
        ],

        "Actividades enriquecedoras": [
            "Dedica tiempo a pasatiempos que disfrutes.",
            "Retoma actividades recreativas, deportivas o culturales.",
            "Fortalece tus vínculos personales y espacios de convivencia."
        ]
    };

    let contenido = "<h3>Recomendaciones por dimensión</h3>";

    puntuaciones.forEach(dimension => {
        contenido += `<h4>${dimension.nombre}</h4>`;

        if (dimension.clasificacion === "favorable") {
            contenido += "<p>Continúa fortaleciendo los hábitos positivos que ya forman parte de tu vida cotidiana.</p>";
        } else {
            contenido += "<ul>";

            recomendaciones[dimension.nombre].forEach(item => {
                contenido += `<li>${item}</li>`;
            });

            contenido += "</ul>";
        }
    });

    elementos.recomendacionesProfundas.innerHTML = contenido;
}

// --------------------------------------------------
// 17. GRÁFICA DE LAS CUATRO DIMENSIONES
// --------------------------------------------------

let graficaDimensiones = null;

function crearGraficaDimensiones(puntuaciones) {
    const canvas = elementos.graficaDimensiones;

    if (!canvas || typeof Chart === "undefined") {
        return;
    }

    if (graficaDimensiones) {
        graficaDimensiones.destroy();
        graficaDimensiones = null;
    }

    graficaDimensiones = new Chart(canvas, {
        type: "bar",

        data: {
            labels: puntuaciones.map(d => d.nombre),

            datasets: [{
                label: "Puntuación obtenida",
                data: puntuaciones.map(d => d.puntuacion),
                backgroundColor: [
                    "#173F35",
                    "#397466",
                    "#A8B9A1",
                    "#6D927F"
                ],
                borderColor: [
                    "#173F35",
                    "#397466",
                    "#A8B9A1",
                    "#6D927F"
                ],
                borderWidth: 1,
                borderRadius: 8
            }]
        },

        options: {
            responsive: true,
            maintainAspectRatio: false,

            scales: {
                y: {
                    beginAtZero: true,
                    max: 20,
                    ticks: {
                        stepSize: 5
                    },
                    title: {
                        display: true,
                        text: "Puntuación"
                    }
                }
            },

            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    callbacks: {
                        label: context =>
                            `${context.parsed.y} de 20 puntos`
                    }
                }
            }
        }
    });
}

// --------------------------------------------------
// 18. REINICIAR CUESTIONARIO PROFUNDO
// --------------------------------------------------

function reiniciarCuestionarioProfundo() {
    respuestasProfundas = [];
    preguntaProfundaActual = 0;

    if (graficaDimensiones) {
        graficaDimensiones.destroy();
        graficaDimensiones = null;
    }

    mostrarElemento(elementos.resultadoProfundo, false);
    mostrarElemento(elementos.contenidoProfundo, false);
    mostrarElemento(elementos.inicioProfundo, true);

    const siguiente = obtener("siguiente-profundo");

    if (siguiente) {
        siguiente.disabled = true;
        siguiente.textContent = "Siguiente";
    }

    if (elementos.porcentajeProfundo) {
        elementos.porcentajeProfundo.textContent = "0%";
    }

    if (elementos.rellenoProfundo) {
        elementos.rellenoProfundo.style.width = "0%";
    }

    desplazarA(elementos.inicioProfundo);
}

// --------------------------------------------------
// 19. CONECTAR BOTONES DEL CUESTIONARIO PROFUNDO
// --------------------------------------------------

const botonComenzarProfundo = obtener("comenzar-profundo");
const botonAnteriorProfundo = obtener("anterior-profundo");
const botonSiguienteProfundo = obtener("siguiente-profundo");
const botonReiniciarProfundo = obtener("reiniciar-profundo");

if (botonComenzarProfundo) {
    botonComenzarProfundo.addEventListener(
        "click",
        iniciarCuestionarioProfundo
    );
}

if (botonAnteriorProfundo) {
    botonAnteriorProfundo.addEventListener(
        "click",
        retrocederPreguntaProfunda
    );
}

if (botonSiguienteProfundo) {
    botonSiguienteProfundo.addEventListener(
        "click",
        avanzarPreguntaProfunda
    );
}

if (botonReiniciarProfundo) {
    botonReiniciarProfundo.addEventListener(
        "click",
        reiniciarCuestionarioProfundo
    );
}

// --------------------------------------------------
// 20. MENÚ DE NAVEGACIÓN PARA CELULARES
// --------------------------------------------------

const botonMenu = document.querySelector(".menu-toggle");
const enlacesMenu = document.querySelector(".enlaces");

if (botonMenu && enlacesMenu) {
    botonMenu.addEventListener("click", () => {
        const abierto = enlacesMenu.classList.toggle("abierto");

        botonMenu.setAttribute("aria-expanded", String(abierto));
        botonMenu.setAttribute(
            "aria-label",
            abierto ? "Cerrar menú" : "Abrir menú"
        );
    });

    enlacesMenu.querySelectorAll("a").forEach(enlace => {
        enlace.addEventListener("click", () => {
            enlacesMenu.classList.remove("abierto");
            botonMenu.setAttribute("aria-expanded", "false");
            botonMenu.setAttribute("aria-label", "Abrir menú");
        });
    });
}

// --------------------------------------------------
// 21. CURSOR DECORATIVO DEL FANTASMA
// --------------------------------------------------

// --------------------------------------------------
// 21. CURSOR DECORATIVO DEL FANTASMA
// --------------------------------------------------

let cursorFantasma = document.querySelector(".ghost-cursor");

// Crear el fantasma si todavía no existe en el HTML.
if (!cursorFantasma) {
    cursorFantasma = document.createElement("div");
    cursorFantasma.className = "ghost-cursor";
    cursorFantasma.setAttribute("aria-hidden", "true");
    cursorFantasma.textContent = "👻";
    document.body.appendChild(cursorFantasma);
}

if (window.matchMedia("(pointer: fine)").matches) {

    let posicionX = window.innerWidth / 2;
    let posicionY = window.innerHeight / 2;

    let objetivoX = posicionX;
    let objetivoY = posicionY;

    cursorFantasma.style.position = "fixed";
    cursorFantasma.style.left = "0";
    cursorFantasma.style.top = "0";
    cursorFantasma.style.fontSize = "46px";
    cursorFantasma.style.opacity = "1";
    cursorFantasma.style.visibility = "visible";
    cursorFantasma.style.pointerEvents = "none";
    cursorFantasma.style.zIndex = "999999";

    document.addEventListener("mousemove", (evento) => {
        objetivoX = evento.clientX;
        objetivoY = evento.clientY;
    });

   
function animarFantasma() {
    posicionX += (objetivoX - posicionX) * 0.13;
    posicionY += (objetivoY - posicionY) * 0.13;

    cursorFantasma.style.transform =
        `translate(${posicionX}px, ${posicionY}px) translate(-50%, -50%)`;

    requestAnimationFrame(animarFantasma);
}

animarFantasma();

} // Cierre del if del cursor

}); // Cierre del DOMContentLoaded principal

// --------------------------------------------------
// FIN DEL JAVASCRIPT PRINCIPAL
// EL FANTASMA DEL TRABAJO
// --------------------------------------------------


/* ==========================================
   ANIMACIONES AL DESPLAZARSE POR LA PÁGINA
   ========================================== */

document.addEventListener("DOMContentLoaded", () => {
  const elementosAnimados = document.querySelectorAll(
    ".seccion, .bloque-institucional, .identidad-proyecto, " +
    ".objetivo-institucional, .mision-vision-institucional, " +
    ".seccion-filosofia, .seccion-valores, .cultura-institucional, " +
    ".tarjeta, .recurso-card, .capsula-card, " +
    ".investigacion-card, .mito-card"
  );

  elementosAnimados.forEach(elemento => {
    elemento.classList.add("revelar");
  });

  if ("IntersectionObserver" in window) {
    const observador = new IntersectionObserver((entradas, observer) => {
      entradas.forEach(entrada => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("visible");
          observer.unobserve(entrada.target);
        }
      });
    }, {
      threshold: 0.12
    });

    elementosAnimados.forEach(elemento => {
      observador.observe(elemento);
    });
  } else {
    elementosAnimados.forEach(elemento => {
      elemento.classList.add("visible");
    });
  }
});
