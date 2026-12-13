
/* =====================================================
   EL FANTASMA DEL TRABAJO
   IDENTIDAD VISUAL INSTITUCIONAL
   CSS - PARTE 1 DE 2
   ===================================================== */

/* -----------------------------------------------------
   1. VARIABLES Y CONFIGURACIÓN GENERAL
   ----------------------------------------------------- */

:root {
    --verde-oscuro: #173F35;
    --verde-azulado: #397466;
    --verde-salvia: #A8B9A1;
    --verde-medio: #6D927F;
    --verde-profundo: #071B14;

    --blanco: #FFFFFF;
    --blanco-suave: #F7F9F6;
    --salvia-claro: #EEF2EC;

    --texto: #344B41;
    --texto-suave: #65766C;
    --dorado: #D8C58A;

    --sombra: 0 12px 35px rgba(7, 27, 20, 0.09);
    --sombra-fuerte: 0 18px 45px rgba(7, 27, 20, 0.15);

    --radio: 20px;
    --transicion: all 0.3s ease;
}

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

html {
    scroll-behavior: smooth;
    scroll-padding-top: 100px;
}

body {
    font-family: "DM Sans", sans-serif;
    background: var(--blanco-suave);
    color: var(--texto);
    line-height: 1.7;
    overflow-x: hidden;
}

img {
    max-width: 100%;
    display: block;
}

a {
    color: inherit;
    text-decoration: none;
}

button {
    font-family: inherit;
    cursor: pointer;
}

section {
    position: relative;
    padding: 100px 8%;
}

h1,
h2,
h3,
h4 {
    font-family: "Playfair Display", serif;
    line-height: 1.25;
    color: var(--verde-oscuro);
}

h2 {
    font-size: clamp(2rem, 4vw, 3rem);
    margin-bottom: 22px;
}

p {
    margin-bottom: 15px;
}

::selection {
    background: var(--verde-salvia);
    color: var(--verde-profundo);
}

/* -----------------------------------------------------
   2. BARRA SUPERIOR Y NAVEGACIÓN
   ----------------------------------------------------- */

.barra-superior {
    width: 100%;
    min-height: 85px;
    padding: 12px 7%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 25px;

    background: rgba(255, 255, 255, 0.96);
    backdrop-filter: blur(14px);

    position: sticky;
    top: 0;
    z-index: 1000;

    box-shadow: 0 3px 20px rgba(7, 27, 20, 0.06);
}

.logo,
.logo-contenedor {
    display: flex;
    align-items: center;
    gap: 12px;
}

.logo img,
.logo-contenedor img {
    width: 58px;
    height: 58px;
    object-fit: contain;
}

.logo h1,
.logo-contenedor h1 {
    font-family: "DM Sans", sans-serif;
    font-size: 1.05rem;
    font-weight: 800;
    letter-spacing: 1px;
}

.enlaces {
    display: flex;
    align-items: center;
    gap: 28px;
}

.enlaces a {
    color: var(--verde-oscuro);
    font-size: 0.91rem;
    font-weight: 600;
    position: relative;
    transition: var(--transicion);
}

.enlaces a::after {
    content: "";
    position: absolute;
    bottom: -7px;
    left: 0;
    width: 0;
    height: 2px;
    background: var(--verde-azulado);
    transition: var(--transicion);
}

.enlaces a:hover {
    color: var(--verde-azulado);
}

.enlaces a:hover::after {
    width: 100%;
}

.menu-toggle {
    display: none;
    background: transparent;
    border: none;
    color: var(--verde-oscuro);
    font-size: 1.8rem;
}

/* -----------------------------------------------------
   3. PORTADA PRINCIPAL
   ----------------------------------------------------- */

.portada {
    min-height: 680px;
    padding: 100px 9%;
    display: flex;
    align-items: center;
    justify-content: center;

    position: relative;
    overflow: hidden;

    background:
        radial-gradient(
            circle at 85% 25%,
            rgba(168, 185, 161, 0.30),
            transparent 32%
        ),
        linear-gradient(
            135deg,
            var(--verde-profundo),
            var(--verde-oscuro) 60%,
            var(--verde-azulado)
        );

    color: var(--blanco);
}

.portada-contenido {
    max-width: 900px;
    position: relative;
    z-index: 5;
}

.portada h1 {
    color: var(--blanco);
    font-size: clamp(2.8rem, 6vw, 5rem);
    margin-bottom: 25px;
    max-width: 850px;
}

.portada h2 {
    color: var(--blanco);
}

.portada p {
    color: rgba(255, 255, 255, 0.85);
    font-size: 1.1rem;
    max-width: 700px;
    margin-bottom: 28px;
}

.portada .subtitulo {
    color: var(--verde-salvia);
    font-weight: 700;
    letter-spacing: 3px;
    text-transform: uppercase;
    font-size: 0.85rem;
}

.portada-logo {
    width: 170px;
    height: 170px;
    object-fit: contain;
    margin-bottom: 25px;
    filter: drop-shadow(0 8px 15px rgba(0,0,0,0.2));
}

.portada::before {
    content: "";
    position: absolute;
    width: 450px;
    height: 450px;
    border-radius: 50%;
    background: rgba(168, 185, 161, 0.08);
    right: -120px;
    top: -120px;
}

.portada::after {
    content: "";
    position: absolute;
    width: 350px;
    height: 350px;
    border-radius: 50%;
    border: 1px solid rgba(255,255,255,0.12);
    right: 8%;
    bottom: -180px;
}

/* -----------------------------------------------------
   4. BOTONES GENERALES
   ----------------------------------------------------- */

.btn,
.boton,
button.btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 9px;

    padding: 14px 28px;
    border: 1px solid transparent;
    border-radius: 50px;

    background: var(--verde-azulado);
    color: var(--blanco);

    font-weight: 700;
    font-size: 0.95rem;

    transition: var(--transicion);
}

.btn:hover,
.boton:hover {
    background: var(--verde-oscuro);
    transform: translateY(-3px);
    box-shadow: var(--sombra);
}

.btn-secundario {
    background: transparent;
    border: 1px solid var(--verde-azulado);
    color: var(--verde-oscuro);
}

.btn-secundario:hover {
    background: var(--verde-azulado);
    color: var(--blanco);
}

.portada .btn {
    background: var(--verde-salvia);
    color: var(--verde-profundo);
}

.portada .btn:hover {
    background: var(--blanco);
}

/* -----------------------------------------------------
   5. ELEMENTOS DECORATIVOS Y FANTASMA
   ----------------------------------------------------- */

.fantasma {
    position: absolute;
    width: 120px;
    height: 150px;
    background: rgba(255,255,255,0.92);
    border-radius: 60% 60% 35% 35%;
    opacity: 0.10;
    z-index: 1;
    animation: flotar 5s ease-in-out infinite;
}

.fantasma::before,
.fantasma::after {
    content: "";
    position: absolute;
    top: 45px;
    width: 12px;
    height: 17px;
    border-radius: 50%;
    background: var(--verde-oscuro);
}

.fantasma::before {
    left: 35px;
}

.fantasma::after {
    right: 35px;
}

@keyframes flotar {
    0%, 100% {
        transform: translateY(0);
    }
    50% {
        transform: translateY(-20px);
    }
}

.ghost-cursor {
    position: fixed;
    width: 35px;
    height: 42px;
    pointer-events: none;
    z-index: 9999;
    opacity: 0.7;
    transform: translate(-50%, -50%);
    background: var(--verde-salvia);
    border-radius: 50% 50% 40% 40%;
    transition: opacity 0.2s ease;
}

.ghost-cursor::before,
.ghost-cursor::after {
    content: "";
    position: absolute;
    top: 13px;
    width: 4px;
    height: 6px;
    border-radius: 50%;
    background: var(--verde-profundo);
}

.ghost-cursor::before {
    left: 10px;
}

.ghost-cursor::after {
    right: 10px;
}

/* -----------------------------------------------------
   6. ONDAS Y ELEMENTOS DE TRANSICIÓN
   ----------------------------------------------------- */

.onda,
.ondas {
    position: absolute;
    left: 0;
    width: 100%;
    pointer-events: none;
}

.onda-superior {
    top: -1px;
}

.onda-inferior {
    bottom: -1px;
}

.onda svg,
.ondas svg {
    display: block;
    width: 100%;
    height: auto;
}

.rio,
.flujo {
    position: absolute;
    width: 100%;
    height: 100px;
    left: 0;
    bottom: 0;
    overflow: hidden;
    opacity: 0.18;
}

.rio::before,
.flujo::before {
    content: "";
    position: absolute;
    width: 200%;
    height: 100%;
    left: -50%;
    top: 35px;
    border-radius: 50%;
    border-top: 3px solid var(--verde-salvia);
    animation: movimientoRio 9s linear infinite;
}

@keyframes movimientoRio {
    from {
        transform: translateX(0);
    }
    to {
        transform: translateX(15%);
    }
}

/* -----------------------------------------------------
   7. TÍTULOS Y ENCABEZADOS DE SECCIÓN
   ----------------------------------------------------- */

.encabezado-seccion {
    max-width: 800px;
    margin: 0 auto 55px;
    text-align: center;
}

.encabezado-seccion span,
.etiqueta-seccion {
    display: inline-block;
    margin-bottom: 15px;
    color: var(--verde-azulado);
    font-size: 0.78rem;
    font-weight: 800;
    letter-spacing: 3px;
    text-transform: uppercase;
}

.encabezado-seccion p {
    color: var(--texto-suave);
    font-size: 1.04rem;
}

.separador {
    width: 65px;
    height: 4px;
    border-radius: 10px;
    background: var(--verde-salvia);
    margin: 20px auto;
}

/* -----------------------------------------------------
   8. SECCIÓN EL PROYECTO
   ----------------------------------------------------- */

.proyecto-completo {
    background: var(--blanco-suave);
}

.proyecto-completo .contenedor,
.contenedor-proyecto {
    max-width: 1200px;
    margin: auto;
}

.proyecto-completo p {
    color: var(--texto-suave);
}

.identidad-proyecto,
.quienes-somos,
.objetivo-proyecto,
.historia-proyecto {
    margin-bottom: 65px;
}

.identidad-proyecto {
    padding: 35px;
    border-radius: var(--radio);
    background: var(--blanco);
    box-shadow: var(--sombra);
}

.identidad-proyecto h3,
.quienes-somos h3,
.objetivo-proyecto h3,
.historia-proyecto h3 {
    margin-bottom: 18px;
    font-size: 1.6rem;
}

.identidad-proyecto strong {
    color: var(--verde-azulado);
}

.proyecto-grid,
.contenedor-tarjetas {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 25px;
}

.tarjeta-proyecto,
.tarjeta-identidad {
    padding: 30px;
    border-radius: var(--radio);
    background: var(--blanco);
    border: 1px solid rgba(57, 116, 102, 0.10);
    box-shadow: var(--sombra);
    transition: var(--transicion);
}

.tarjeta-proyecto:hover,
.tarjeta-identidad:hover {
    transform: translateY(-6px);
    box-shadow: var(--sombra-fuerte);
}

.tarjeta-proyecto h3,
.tarjeta-identidad h3 {
    margin-bottom: 15px;
    color: var(--verde-oscuro);
}

/* -----------------------------------------------------
   9. MISIÓN Y VISIÓN
   ----------------------------------------------------- */

.mision-vision,
.contenedor-mision-vision {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 25px;
    margin: 60px 0;
}

.tarjeta-mision,
.tarjeta-vision {
    position: relative;
    padding: 40px;
    border-radius: var(--radio);
    overflow: hidden;
    background: var(--verde-oscuro);
    color: var(--blanco);
    box-shadow: var(--sombra);
}

.tarjeta-vision {
    background: var(--verde-azulado);
}

.tarjeta-mision h3,
.tarjeta-vision h3 {
    color: var(--blanco);
    margin-bottom: 20px;
    font-size: 1.8rem;
}

.tarjeta-mision p,
.tarjeta-vision p {
    color: rgba(255,255,255,0.88);
}

.tarjeta-mision::after,
.tarjeta-vision::after {
    content: "";
    position: absolute;
    width: 170px;
    height: 170px;
    border: 1px solid rgba(255,255,255,0.15);
    border-radius: 50%;
    right: -65px;
    bottom: -80px;
}

/* -----------------------------------------------------
   10. FILOSOFÍA Y VALORES
   ----------------------------------------------------- */

.filosofia {
    padding: 55px 35px;
    margin: 50px 0;
    border-radius: var(--radio);
    background: var(--salvia-claro);
    text-align: center;
}

.tarjeta-filosofia {
    max-width: 850px;
    margin: auto;
}

.tarjeta-filosofia h3 {
    font-size: 1.9rem;
    margin-bottom: 20px;
}

.filosofia-palabra {
    display: block;
    font-family: "Playfair Display", serif;
    font-size: clamp(2.5rem, 6vw, 4rem);
    font-weight: 700;
    color: var(--verde-oscuro);
    margin-bottom: 10px;
}

.valores-grid,
.contenedor-valores {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 20px;
    margin-top: 30px;
}

.valor-item,
.tarjeta-valor {
    padding: 25px 20px;
    text-align: center;
    background: var(--blanco);
    border-radius: 16px;
    box-shadow: var(--sombra);
    transition: var(--transicion);
}

.valor-item:hover,
.tarjeta-valor:hover {
    transform: translateY(-5px);
}

.valor-item h4,
.tarjeta-valor h4 {
    font-size: 1.15rem;
    margin-bottom: 10px;
    color: var(--verde-azulado);
}

.valor-item p,
.tarjeta-valor p {
    font-size: 0.9rem;
    color: var(--texto-suave);
}

/* -----------------------------------------------------
   11. CULTURA ORGANIZACIONAL
   ----------------------------------------------------- */

.cultura-organizacional {
    padding: 45px;
    background: var(--blanco);
    border-radius: var(--radio);
    box-shadow: var(--sombra);
    margin-top: 45px;
}

.cultura-organizacional h3 {
    margin-bottom: 20px;
    font-size: 1.8rem;
}

.cultura-organizacional p {
    color: var(--texto-suave);
}

/* -----------------------------------------------------
   FIN DE LA PARTE 1
   CONTINUAR CON CSS - PARTE 2
   ----------------------------------------------------- */

/* =====================================================
   EL FANTASMA DEL TRABAJO
   CSS - PARTE 2 DE 2
   ===================================================== */

/* -----------------------------------------------------
   12. BIENESTAR
   ----------------------------------------------------- */

#bienestar {
    background: var(--salvia-claro);
}

.bienestar-contenedor {
    max-width: 1200px;
    margin: auto;
}

.bienestar-grid,
.grid-bienestar {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 25px;
    margin-top: 40px;
}

.tarjeta-bienestar {
    background: var(--blanco);
    padding: 32px;
    border-radius: var(--radio);
    box-shadow: var(--sombra);
    transition: var(--transicion);
    border-bottom: 4px solid var(--verde-salvia);
}

.tarjeta-bienestar:hover {
    transform: translateY(-7px);
    box-shadow: var(--sombra-fuerte);
}

.tarjeta-bienestar h3 {
    font-size: 1.35rem;
    margin-bottom: 15px;
}

.tarjeta-bienestar p {
    color: var(--texto-suave);
    font-size: 0.95rem;
}

/* -----------------------------------------------------
   13. AUTOCONOCIMIENTO
   ----------------------------------------------------- */

#autoconocimiento {
    background: var(--blanco-suave);
}

.autoconocimiento-contenedor {
    max-width: 1100px;
    margin: auto;
}

.cuestionarios-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 30px;
    margin-top: 40px;
}

.tarjeta-cuestionario {
    background: var(--blanco);
    padding: 38px;
    border-radius: var(--radio);
    box-shadow: var(--sombra);
    border: 1px solid rgba(57, 116, 102, 0.12);
    transition: var(--transicion);
}

.tarjeta-cuestionario:hover {
    transform: translateY(-5px);
    box-shadow: var(--sombra-fuerte);
}

.tarjeta-cuestionario h3 {
    font-size: 1.5rem;
    margin-bottom: 15px;
}

.tarjeta-cuestionario p {
    color: var(--texto-suave);
}

.nota-orientativa,
.aviso-cuestionario {
    padding: 20px;
    margin: 25px 0;
    border-left: 4px solid var(--verde-azulado);
    background: var(--salvia-claro);
    border-radius: 0 12px 12px 0;
    color: var(--texto);
    font-size: 0.9rem;
}

/* -----------------------------------------------------
   14. CONTENEDORES DE CUESTIONARIOS
   ----------------------------------------------------- */

#inicio-rapido,
#inicio-profundo,
#contenido-rapido,
#contenido-profundo,
#resultado-rapido,
#resultado-profundo {
    max-width: 900px;
    margin: 35px auto;
    padding: 35px;
    background: var(--blanco);
    border-radius: var(--radio);
    box-shadow: var(--sombra);
}

[hidden] {
    display: none !important;
}

#pregunta-rapida,
#pregunta-profunda {
    font-size: 1.45rem;
    line-height: 1.5;
    margin: 25px 0;
    color: var(--verde-oscuro);
}

#numero-pregunta,
#numero-pregunta-profunda {
    color: var(--verde-azulado);
    font-weight: 700;
}

/* -----------------------------------------------------
   15. BARRAS DE PROGRESO
   ----------------------------------------------------- */

.barra-progreso,
.progreso {
    width: 100%;
    height: 10px;
    overflow: hidden;
    border-radius: 30px;
    background: #E4EAE3;
    margin: 15px 0;
}

#relleno-progreso,
#relleno-progreso-profundo {
    display: block;
    height: 100%;
    width: 0;
    background: linear-gradient(
        90deg,
        var(--verde-oscuro),
        var(--verde-azulado),
        var(--verde-salvia)
    );
    border-radius: inherit;
    transition: width 0.4s ease;
}

#porcentaje-progreso,
#porcentaje-progreso-profundo {
    display: block;
    text-align: right;
    font-size: 0.85rem;
    color: var(--verde-azulado);
    font-weight: 700;
}

/* -----------------------------------------------------
   16. OPCIONES DE RESPUESTA
   ----------------------------------------------------- */

#opciones-rapidas,
#opciones-profundas {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
    margin: 25px 0;
}

.opcion-respuesta {
    width: 100%;
    padding: 16px 18px;
    border: 1px solid #DCE5DD;
    border-radius: 12px;
    background: var(--blanco-suave);
    color: var(--verde-oscuro);
    font-weight: 600;
    text-align: left;
    transition: var(--transicion);
}

.opcion-respuesta:hover {
    border-color: var(--verde-azulado);
    background: var(--salvia-claro);
    transform: translateY(-2px);
}

.opcion-respuesta.seleccionada {
    background: var(--verde-oscuro);
    color: var(--blanco);
    border-color: var(--verde-oscuro);
}

/* -----------------------------------------------------
   17. BOTONES DE NAVEGACIÓN DE CUESTIONARIOS
   ----------------------------------------------------- */

#contenido-rapido button,
#contenido-profundo button {
    font-size: 0.92rem;
}

#anterior-rapido,
#anterior-profundo,
#siguiente-rapido,
#siguiente-profundo,
#comenzar-rapido,
#comenzar-profundo,
#reiniciar-rapido,
#reiniciar-profundo {
    padding: 12px 24px;
    border: none;
    border-radius: 50px;
    background: var(--verde-azulado);
    color: var(--blanco);
    font-weight: 700;
    margin: 6px;
    transition: var(--transicion);
}

#anterior-rapido:hover,
#anterior-profundo:hover,
#siguiente-rapido:hover,
#siguiente-profundo:hover,
#comenzar-rapido:hover,
#comenzar-profundo:hover,
#reiniciar-rapido:hover,
#reiniciar-profundo:hover {
    background: var(--verde-oscuro);
    transform: translateY(-2px);
}

button:disabled {
    opacity: 0.45;
    cursor: not-allowed;
    transform: none !important;
}

/* -----------------------------------------------------
   18. RESULTADOS DEL CUESTIONARIO
   ----------------------------------------------------- */

#interpretacion-rapida,
#interpretacion-profunda {
    padding: 28px;
    border-radius: 16px;
    background: var(--salvia-claro);
    margin: 25px 0;
}

#interpretacion-rapida h3,
#interpretacion-profunda h3 {
    margin-bottom: 15px;
    font-size: 1.5rem;
}

#interpretacion-rapida p,
#interpretacion-profunda p {
    color: var(--texto);
}

#recomendaciones-rapidas,
#recomendaciones-profundas {
    margin-top: 25px;
    padding: 25px;
    border-radius: 16px;
    background: var(--blanco);
    border: 1px solid #E1E9E1;
}

#recomendaciones-rapidas h3,
#recomendaciones-profundas h3 {
    margin-bottom: 18px;
}

#recomendaciones-rapidas ul,
#recomendaciones-profundas ul {
    padding-left: 25px;
}

#recomendaciones-rapidas li,
#recomendaciones-profundas li {
    margin-bottom: 12px;
    color: var(--texto-suave);
}

/* -----------------------------------------------------
   19. TARJETAS DE LAS CUATRO DIMENSIONES
   ----------------------------------------------------- */

#resultados-dimensiones {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 20px;
    margin: 30px 0;
}

.tarjeta-dimension {
    padding: 25px;
    background: var(--blanco);
    border-radius: 16px;
    box-shadow: var(--sombra);
    border-left: 5px solid var(--verde-azulado);
}

.tarjeta-dimension h3 {
    font-size: 1.3rem;
    margin-bottom: 12px;
}

.tarjeta-dimension p {
    font-size: 0.92rem;
    color: var(--texto-suave);
}

.tarjeta-dimension.favorable {
    border-left-color: #6D927F;
}

.tarjeta-dimension.fortalecer {
    border-left-color: #B5A16A;
}

.tarjeta-dimension.atencion {
    border-left-color: #A76D65;
}

/* -----------------------------------------------------
   20. GRÁFICA DE RESULTADOS
   ----------------------------------------------------- */

.grafica-contenedor,
.contenedor-grafica {
    width: 100%;
    min-height: 320px;
    height: 360px;
    padding: 25px;
    background: var(--blanco);
    border-radius: var(--radio);
    box-shadow: var(--sombra);
    margin: 30px 0;
    position: relative;
}

#grafica-dimensiones {
    width: 100% !important;
    max-width: 100%;
}

/* -----------------------------------------------------
   21. SECCIÓN RECURSOS
   ----------------------------------------------------- */

#recursos,
#explorar {
    background: var(--salvia-claro);
}

.recursos-contenedor {
    max-width: 1250px;
    margin: auto;
}

.recursos-grid,
.grid-recursos {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 25px;
    margin-top: 40px;
}

.tarjeta-recurso,
.tarjeta-recursos {
    padding: 32px;
    background: var(--blanco);
    border-radius: var(--radio);
    box-shadow: var(--sombra);
    transition: var(--transicion);
    border: 1px solid rgba(57, 116, 102, 0.12);
}

.tarjeta-recurso:hover,
.tarjeta-recursos:hover {
    transform: translateY(-5px);
    box-shadow: var(--sombra-fuerte);
}

.tarjeta-recurso h3,
.tarjeta-recursos h3 {
    margin-bottom: 15px;
    font-size: 1.4rem;
}

.tarjeta-recurso p,
.tarjeta-recursos p {
    color: var(--texto-suave);
}

.tarjeta-recurso a,
.tarjeta-recursos a {
    color: var(--verde-azulado);
    font-weight: 700;
}

/* -----------------------------------------------------
   22. VIDEOS INSTITUCIONALES
   ----------------------------------------------------- */

.videos-grid,
.contenedor-videos {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 25px;
}

.tarjeta-video {
    background: var(--blanco);
    border-radius: var(--radio);
    overflow: hidden;
    box-shadow: var(--sombra);
}

.tarjeta-video video,
.tarjeta-video iframe {
    display: block;
    width: 100%;
    aspect-ratio: 16 / 9;
    border: none;
    object-fit: cover;
}

.tarjeta-video h3 {
    padding: 20px 22px 5px;
}

.tarjeta-video p {
    padding: 0 22px 20px;
    color: var(--texto-suave);
}

/* -----------------------------------------------------
   23. BIBLIOTECA DOCUMENTAL
   ----------------------------------------------------- */

.biblioteca-grid,
.documentos-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 20px;
}

.tarjeta-documento {
    display: flex;
    align-items: center;
    gap: 18px;
    padding: 24px;
    background: var(--blanco);
    border-radius: 16px;
    box-shadow: var(--sombra);
    transition: var(--transicion);
}

.tarjeta-documento:hover {
    transform: translateY(-4px);
}

.tarjeta-documento h3 {
    font-size: 1.1rem;
}

.tarjeta-documento p {
    color: var(--texto-suave);
    font-size: 0.9rem;
}

/* -----------------------------------------------------
   24. CÁPSULAS INFORMATIVAS
   ----------------------------------------------------- */

.capsulas-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 22px;
}

.tarjeta-capsula {
    padding: 27px;
    background: var(--blanco);
    border-radius: 18px;
    box-shadow: var(--sombra);
    transition: var(--transicion);
}

.tarjeta-capsula:hover {
    transform: translateY(-5px);
}

.tarjeta-capsula h3 {
    font-size: 1.2rem;
    margin-bottom: 12px;
}

.tarjeta-capsula p {
    color: var(--texto-suave);
    font-size: 0.92rem;
}

/* -----------------------------------------------------
   25. INVESTIGACIONES CIENTÍFICAS
   ----------------------------------------------------- */

.investigaciones-grid,
.estudios-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 25px;
}

.tarjeta-investigacion {
    padding: 30px;
    background: var(--blanco);
    border-radius: var(--radio);
    box-shadow: var(--sombra);
    border-top: 4px solid var(--verde-azulado);
}

.tarjeta-investigacion h3 {
    font-size: 1.25rem;
    margin-bottom: 14px;
}

.tarjeta-investigacion p {
    color: var(--texto-suave);
    font-size: 0.93rem;
}

.referencia-apa {
    padding: 15px;
    background: var(--salvia-claro);
    border-radius: 10px;
    font-size: 0.85rem;
    overflow-wrap: anywhere;
}

/* -----------------------------------------------------
   26. MITOS Y REALIDADES
   ----------------------------------------------------- */

.mitos-grid,
.contenedor-mitos {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 22px;
}

.tarjeta-mito {
    padding: 28px;
    background: var(--blanco);
    border-radius: 16px;
    box-shadow: var(--sombra);
}

.tarjeta-mito h3 {
    margin-bottom: 15px;
    font-size: 1.2rem;
}

.tarjeta-mito .mito {
    color: #A76D65;
    font-weight: 700;
}

.tarjeta-mito .realidad {
    color: var(--verde-azulado);
    font-weight: 700;
}

/* -----------------------------------------------------
   27. PIE DE PÁGINA
   ----------------------------------------------------- */

footer,
.pie-pagina {
    padding: 65px 8% 25px;
    background: var(--verde-profundo);
    color: var(--blanco);
}

.footer-contenedor {
    max-width: 1200px;
    margin: auto;
    display: grid;
    grid-template-columns: 2fr 1fr 1fr;
    gap: 45px;
}

footer h3,
.pie-pagina h3 {
    color: var(--blanco);
    margin-bottom: 18px;
    font-size: 1.3rem;
}

footer p,
.pie-pagina p {
    color: rgba(255,255,255,0.75);
    font-size: 0.9rem;
}

footer a,
.pie-pagina a {
    color: var(--verde-salvia);
    transition: var(--transicion);
}

footer a:hover,
.pie-pagina a:hover {
    color: var(--blanco);
}

.footer-enlaces {
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.footer-inferior {
    max-width: 1200px;
    margin: 40px auto 0;
    padding-top: 20px;
    border-top: 1px solid rgba(255,255,255,0.15);
    text-align: center;
    font-size: 0.82rem;
    color: rgba(255,255,255,0.6);
}

/* -----------------------------------------------------
   28. ANIMACIONES DE APARICIÓN
   ----------------------------------------------------- */

@keyframes aparecer {
    from {
        opacity: 0;
        transform: translateY(20px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.animar-aparicion {
    animation: aparecer 0.8s ease both;
}

/* -----------------------------------------------------
   29. ADAPTACIÓN A TABLETAS
   ----------------------------------------------------- */

@media (max-width: 1000px) {

    section {
        padding: 80px 6%;
    }

    .barra-superior {
        padding: 12px 5%;
    }

    .enlaces {
        gap: 17px;
    }

    .valores-grid,
    .contenedor-valores {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .bienestar-grid,
    .grid-bienestar,
    .capsulas-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
}

/* -----------------------------------------------------
   30. ADAPTACIÓN A CELULARES
   ----------------------------------------------------- */

@media (max-width: 760px) {

    html {
        scroll-padding-top: 80px;
    }

    section {
        padding: 65px 6%;
    }

    .barra-superior {
        min-height: 72px;
        padding: 10px 5%;
    }

    .logo img,
    .logo-contenedor img {
        width: 48px;
        height: 48px;
    }

    .logo h1,
    .logo-contenedor h1 {
        font-size: 0.9rem;
    }

    .menu-toggle {
        display: block;
        position: relative;
        z-index: 1002;
    }

    .enlaces {
        display: none;
        position: absolute;
        top: 100%;
        left: 0;
        width: 100%;
        padding: 25px 7%;

        background: var(--blanco);
        box-shadow: var(--sombra);

        flex-direction: column;
        align-items: flex-start;
        gap: 20px;
    }

    .enlaces.abierto {
        display: flex;
    }

    .enlaces a {
        font-size: 1rem;
    }

    .portada {
        min-height: 590px;
        padding: 75px 7%;
    }

    .portada h1 {
        font-size: clamp(2.4rem, 10vw, 3.7rem);
    }

    .portada p {
        font-size: 1rem;
    }

    .portada-logo {
        width: 130px;
        height: 130px;
    }

    .proyecto-grid,
    .contenedor-tarjetas,
    .mision-vision,
    .contenedor-mision-vision,
    .cuestionarios-grid,
    .recursos-grid,
    .grid-recursos,
    .videos-grid,
    .contenedor-videos,
    .biblioteca-grid,
    .documentos-grid,
    .investigaciones-grid,
    .estudios-grid,
    .mitos-grid,
    .contenedor-mitos {
        grid-template-columns: 1fr;
    }

    .bienestar-grid,
    .grid-bienestar,
    .valores-grid,
    .contenedor-valores,
    .capsulas-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    #resultados-dimensiones {
        grid-template-columns: 1fr;
    }

    #inicio-rapido,
    #inicio-profundo,
    #contenido-rapido,
    #contenido-profundo,
    #resultado-rapido,
    #resultado-profundo {
        padding: 23px;
    }

    #opciones-rapidas,
    #opciones-profundas {
        grid-template-columns: 1fr;
    }

    .tarjeta-mision,
    .tarjeta-vision {
        padding: 30px;
    }

    .footer-contenedor {
        grid-template-columns: 1fr;
        gap: 28px;
    }

    .grafica-contenedor,
    .contenedor-grafica {
        height: 310px;
        padding: 12px;
    }

    .fantasma {
        transform: scale(0.7);
    }

    .ghost-cursor {
        display: none;
    }
}

/* -----------------------------------------------------
   31. CELULARES PEQUEÑOS
   ----------------------------------------------------- */

@media (max-width: 450px) {

    section {
        padding: 55px 5%;
    }

    .bienestar-grid,
    .grid-bienestar,
    .valores-grid,
    .contenedor-valores,
    .capsulas-grid {
        grid-template-columns: 1fr;
    }

    .portada h1 {
        font-size: 2.4rem;
    }

    .encabezado-seccion h2 {
        font-size: 2rem;
    }

    .tarjeta-cuestionario,
    .tarjeta-proyecto,
    .tarjeta-identidad,
    .tarjeta-recurso,
    .tarjeta-recursos {
        padding: 24px;
    }

    .btn,
    .boton {
        width: 100%;
        text-align: center;
    }

    .footer-inferior {
        font-size: 0.75rem;
    }
}

/* -----------------------------------------------------
   32. ACCESIBILIDAD Y MOVIMIENTO REDUCIDO
   ----------------------------------------------------- */

@media (prefers-reduced-motion: reduce) {

    *,
    *::before,
    *::after {
        scroll-behavior: auto !important;
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
    }
}

/* =====================================================
   FIN DEL CSS
   EL FANTASMA DEL TRABAJO
   ===================================================== */
