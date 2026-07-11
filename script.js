// ==========================================
//          EL MUNDO DE ROSSIE
// ==========================================

// ---------- ELEMENTOS ----------

const popup = document.getElementById("bienvenida");
const btnComenzar = document.getElementById("btnComenzar");
const zonas = document.querySelectorAll(".zona");

// ---------- BIENVENIDA ----------

btnComenzar.addEventListener("click", () => {

    popup.style.animation = "aparecer .35s reverse";

    setTimeout(() => {

        popup.classList.add("oculto");

    },300);

});

// ---------- FRASES CASA ----------

const frasesCasa = [

"🌸 Nunca dejes de creer en ti.",

"💖 Todo gran sueño comienza con un pequeño paso.",

"🌙 Espero que hoy encuentres muchos motivos para sonreír.",

"✨ Confía en ti incluso cuando parezca difícil.",

"🌷 Siempre habrá personas que deseen verte feliz.",

"⭐ Nunca dejes de perseguir aquello que te hace feliz."

];

// ---------- CARTAS DEL JARDÍN ----------

const cartasJardin = [

`🌸 Hola, Rossie.

Bienvenida al rincón más especial de todo este mundo.`,

`Quería hacerte un regalo diferente.

Algo que reuniera muchas de las cosas que te gustan.`,

`Aunque a veces no hablemos tanto como antes...

Nunca significa que deje de apreciarte.`,

`Siempre tendrás mi cariño.

Y siempre voy a desear que te vaya muy bien. 💖`,

`Espero que este pequeño mundo consiga sacarte una sonrisa.

Gracias por ser tú. 🌸`

];

// ==========================================
//      FUNCIÓN PRINCIPAL
// ==========================================

function mostrarMensaje(tipo){

    const fondo = document.createElement("div");
    fondo.className = "popup";

    const ventana = document.createElement("div");
    ventana.className = "popup-contenido";

    // ===================================================
    // CASA
    // ===================================================

    if(tipo==="casa"){

        const hora = new Date().getHours();

        let saludo="Hola";

        if(hora<12){

            saludo="☀️ Buenos días";

        }

        else if(hora<18){

            saludo="🌸 Buenas tardes";

        }

        else{

            saludo="🌙 Buenas noches";

        }

        const titulo=document.createElement("h2");

        titulo.textContent="🏡 La Casita de Rossie";

        const texto=document.createElement("p");

        texto.style.whiteSpace="pre-line";

        texto.textContent=

`${saludo}

Bienvenida nuevamente.

${frasesCasa[Math.floor(Math.random()*frasesCasa.length)]}

Espero que disfrutes explorando este pequeño universo. 💖`;

        const cerrar=document.createElement("button");

        cerrar.textContent="Seguir explorando";

        cerrar.onclick=()=>{

            fondo.remove();

        };

        ventana.appendChild(titulo);

        ventana.appendChild(texto);

        ventana.appendChild(cerrar);

        fondo.appendChild(ventana);

        document.body.appendChild(fondo);

        return;

    }

    // ===================================================
    // JARDÍN
    // ===================================================

    if(tipo==="jardin"){

        let pagina=0;

        const contenido=document.createElement("p");

        contenido.style.whiteSpace="pre-line";

        contenido.textContent=cartasJardin[pagina];

        const anterior=document.createElement("button");

        anterior.textContent="⬅";

        const siguiente=document.createElement("button");

        siguiente.textContent="➡";

        const cerrar=document.createElement("button");

        cerrar.textContent="Cerrar";

        anterior.onclick=()=>{

            if(pagina>0){

                pagina--;

                contenido.textContent=cartasJardin[pagina];

            }

        };

        siguiente.onclick=()=>{

            if(pagina<cartasJardin.length-1){

                pagina++;

                contenido.textContent=cartasJardin[pagina];

            }

        };

        cerrar.onclick=()=>{

            fondo.remove();

        };

        ventana.appendChild(contenido);

        ventana.appendChild(document.createElement("br"));

        ventana.appendChild(anterior);

        ventana.appendChild(siguiente);

        ventana.appendChild(cerrar);

        fondo.appendChild(ventana);

        document.body.appendChild(fondo);

        return;

    }

    // ===================================================
    // ACADEMIA
    // ===================================================

    if(tipo==="academia"){

        const titulo=document.createElement("h2");
        titulo.textContent="🎓 Academia";

        const diploma=document.createElement("div");

        diploma.style.background="#fff8fc";
        diploma.style.padding="20px";
        diploma.style.borderRadius="20px";
        diploma.style.border="3px dashed hotpink";
        diploma.style.marginBottom="20px";

        diploma.innerHTML=`
        <h3>🏆 Diploma de Felicitación</h3>

        <br>

        <strong>Otorgado a Rossie</strong>

        <br><br>

        Por haber conseguido entrar al curso que tanto querías.

        <br><br>

        Que este sea el primero de muchos logros.

        🌸💖
        `;

        const recibir=document.createElement("button");
        recibir.textContent="🎉 Recibir diploma";

        recibir.onclick=()=>{

            recibir.disabled=true;
            recibir.textContent="¡¡Felicidades!! 🎊";

            for(let i=0;i<35;i++){

                const emoji=document.createElement("div");

                emoji.innerHTML=["🎉","✨","🎊","🌸"][Math.floor(Math.random()*4)];

                emoji.style.position="fixed";
                emoji.style.left=Math.random()*100+"vw";
                emoji.style.top="-20px";
                emoji.style.fontSize="28px";
                emoji.style.pointerEvents="none";

                document.body.appendChild(emoji);

                emoji.animate([

                    {transform:"translateY(0px) rotate(0deg)"},

                    {transform:"translateY(110vh) rotate(720deg)"}

                ],{

                    duration:2500+Math.random()*1000

                });

                setTimeout(()=>emoji.remove(),3500);

            }

        };

        const cerrar=document.createElement("button");
        cerrar.textContent="Cerrar";
        cerrar.style.marginLeft="10px";
        cerrar.onclick=()=>fondo.remove();

        ventana.appendChild(titulo);
        ventana.appendChild(diploma);
        ventana.appendChild(recibir);
        ventana.appendChild(cerrar);

        fondo.appendChild(ventana);
        document.body.appendChild(fondo);

        return;

    }

    // ===================================================
    // PERRITOS
    // ===================================================

    if(tipo==="parque"){

        const titulo=document.createElement("h2");
        titulo.textContent="🐶 El Parque de Chloe";

        const texto=document.createElement("p");

        texto.style.whiteSpace="pre-line";

        texto.textContent=
`Este rincón está dedicado a Chloe.

Sé que la extrañas porque ya no puedes verla todos los días.

Pero el cariño que le tienes nunca desaparecerá.

Seguro que cada vez que ella te vea seguirá moviendo la cola de felicidad. 💖`;

        const boton=document.createElement("button");
        boton.textContent="🐾 Ver huellitas";

        boton.onclick=()=>{

            for(let i=0;i<20;i++){

                const huella=document.createElement("div");

                huella.innerHTML="🐾";

                huella.style.position="fixed";
                huella.style.left=Math.random()*100+"vw";
                huella.style.top=Math.random()*100+"vh";
                huella.style.fontSize="28px";
                huella.style.pointerEvents="none";

                document.body.appendChild(huella);

                setTimeout(()=>huella.remove(),1800);

            }

        };

        const cerrar=document.createElement("button");
        cerrar.textContent="Cerrar";
        cerrar.style.marginLeft="10px";
        cerrar.onclick=()=>fondo.remove();

        ventana.appendChild(titulo);
        ventana.appendChild(texto);
        ventana.appendChild(boton);
        ventana.appendChild(cerrar);

        fondo.appendChild(ventana);
        document.body.appendChild(fondo);

        return;

    }

    // ===================================================
    // COMIDA
    // ===================================================

    if(tipo==="comida"){

        const titulo=document.createElement("h2");
        titulo.textContent="🍽 Restaurante Favorito";

        const texto=document.createElement("p");
        texto.textContent="¿Qué te gustaría comer hoy?";

        const comidas=[

            "🍗 Pollo",
            "🌯 Burritos",
            "🍟 Salchipapas",
            "🧀 Buñuelos",
            "🍋 Cosas ácidas"

        ];

        ventana.appendChild(titulo);
        ventana.appendChild(texto);

        comidas.forEach(comida=>{

            const boton=document.createElement("button");

            boton.textContent=comida;

            boton.style.display="block";
            boton.style.margin="10px auto";

            boton.onclick=()=>{

                texto.textContent=
                "Excelente elección. " + comida + " siempre tenía que estar en el Mundo de Rossie. 😋";

            };

            ventana.appendChild(boton);

        });

        const cerrar=document.createElement("button");
        cerrar.textContent="Cerrar";

        cerrar.onclick=()=>fondo.remove();

        ventana.appendChild(cerrar);

        fondo.appendChild(ventana);

        document.body.appendChild(fondo);

        return;

    }

    // ===================================================
    // VOCALOID
    // ===================================================

    if(tipo==="vocaloid"){

        const titulo=document.createElement("h2");
        titulo.textContent="🎵 Zona Vocaloid";

        const texto=document.createElement("p");
        texto.textContent="Elige un disco para descubrir una sorpresa.";

        ventana.appendChild(titulo);
        ventana.appendChild(texto);

        const discos=[

            {
                nombre:"💙 Hatsune Miku",
                mensaje:"La voz más icónica de Vocaloid. Su energía y estilo la convirtieron en un símbolo para millones de personas."
            },

            {
                nombre:"🖤 Maretu",
                mensaje:"Sus canciones tienen un estilo único y muy reconocible. Sé que es uno de tus artistas favoritos."
            },

            {
                nombre:"🎼 Vocaloid",
                mensaje:"Un mundo lleno de música, creatividad y personajes inolvidables."
            }

        ];

        discos.forEach(disco=>{

            const boton=document.createElement("button");

            boton.textContent=disco.nombre;

            boton.style.display="block";
            boton.style.margin="10px auto";

            boton.onclick=()=>{

                texto.textContent=disco.mensaje;

            };

            ventana.appendChild(boton);

        });

        const cerrar=document.createElement("button");

        cerrar.textContent="Cerrar";

        cerrar.onclick=()=>fondo.remove();

        ventana.appendChild(cerrar);

        fondo.appendChild(ventana);

        document.body.appendChild(fondo);

        return;

    }

    // ===================================================
    // HABITACIÓN
    // ===================================================

    if(tipo==="dormir"){

        const consejos=[

            "🌙 Dormir entre 7 y 9 horas ayuda a descansar mejor.",

            "📱 Intenta dejar el celular al menos 30 minutos antes de dormir.",

            "☕ Evita bebidas con cafeína por la noche.",

            "🛏 Mantén horarios similares para acostarte y levantarte.",

            "🌌 Una habitación oscura y tranquila ayuda a dormir mejor.",

            "😴 Respirar lentamente unos minutos puede ayudarte a relajarte."

        ];

        const titulo=document.createElement("h2");
        titulo.textContent="💤 Habitación";

        const texto=document.createElement("p");

        texto.style.whiteSpace="pre-line";

        texto.textContent=
"Pulsa el botón para recibir un consejo saludable para dormir.";

        const boton=document.createElement("button");

        boton.textContent="🌙 Ver consejo";

        boton.onclick=()=>{

            texto.textContent=

consejos[Math.floor(Math.random()*consejos.length)];

        };

        const cerrar=document.createElement("button");

        cerrar.textContent="Cerrar";

        cerrar.style.marginLeft="10px";

        cerrar.onclick=()=>fondo.remove();

        ventana.appendChild(titulo);
        ventana.appendChild(texto);
        ventana.appendChild(boton);
        ventana.appendChild(cerrar);

        fondo.appendChild(ventana);

        document.body.appendChild(fondo);

        return;

    }

    // ===================================================
    // MODA
    // ===================================================

    if(tipo==="moda"){

        const outfits=[

            "🎀 Outfit Y2K con tonos rosados y blancos.",

            "🖤 Estilo negro con accesorios plateados.",

            "💖 Hello Kitty con un toque tierno y femenino.",

            "💜 Inspirado en Kuromi con colores oscuros.",

            "🌸 Inspirado en My Melody con un estilo dulce."

        ];

        const titulo=document.createElement("h2");
        titulo.textContent="🎀 Armario";

        const texto=document.createElement("p");

        texto.textContent=
"Pulsa el botón para descubrir un outfit.";

        const boton=document.createElement("button");

        boton.textContent="👗 Outfit del día";

        boton.onclick=()=>{

            texto.textContent=

outfits[Math.floor(Math.random()*outfits.length)];

        };

        const cerrar=document.createElement("button");

        cerrar.textContent="Cerrar";

        cerrar.style.marginLeft="10px";

        cerrar.onclick=()=>fondo.remove();

        ventana.appendChild(titulo);
        ventana.appendChild(texto);
        ventana.appendChild(boton);
        ventana.appendChild(cerrar);

        fondo.appendChild(ventana);

        document.body.appendChild(fondo);

        return;

    }

}

// ==========================================
// EVENTOS DE LAS ZONAS
// ==========================================

zonas.forEach(zona=>{

    zona.addEventListener("click",()=>{

        if(zona.classList.contains("casa")){

            mostrarMensaje("casa");

        }

        else if(zona.classList.contains("jardin")){

            mostrarMensaje("jardin");

        }

        else if(zona.classList.contains("academia")){

            mostrarMensaje("academia");

        }

        else if(zona.classList.contains("vocaloid")){

            mostrarMensaje("vocaloid");

        }

        else if(zona.classList.contains("parque")){

            mostrarMensaje("parque");

        }

        else if(zona.classList.contains("comida")){

            mostrarMensaje("comida");

        }

        else if(zona.classList.contains("dormir")){

            mostrarMensaje("dormir");

        }

        else if(zona.classList.contains("moda")){

            mostrarMensaje("moda");

        }

    });

});

