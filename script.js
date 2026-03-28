

let arrayPaquetes = JSON.parse(localStorage.getItem("misEnvios")) || [];
class Paquete {
    constructor(destino, peso) {
        this.id = Math.floor(Date.now() * 1000); // ID aleatorio
        this.destino = destino;
        this.peso = peso;
    }
}

const enviarPaquete = (paquete) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (paquete.peso <= 0) reject("Peso inválido");
            else resolve(`¡Paquete ${paquete.id} rumbo a ${paquete.destino}!`);
        }, 2000);
    });
};


const inputDestino = document.querySelector("#destino");
const inputPeso = document.querySelector("#peso");
const btnEnviar = document.querySelector("#btnEnviar");
const divResultado = document.querySelector("#resultado");
const listaEnvios = document.querySelector("#listaEnvios");
const btnVaciar = document.querySelector("#btnVaciar");
const sonidoBus = document.querySelector("#sonidoBus");


function crearElementoPaquete(paquete) {
        
        const nuevoElemento = document.createElement("li");

        const btnEliminar = document.createElement("button");
        btnEliminar.textContent = "❌ Borrar";
        btnEliminar.style.marginLeft = "10px";
        
        let iconoClima; 

        if (paquete.clima>25) {
            iconoClima = "☀️";
        } else if (paquete.clima<15) {
            iconoClima = "❄️";
        } else {
            iconoClima = "☁️";
        }

                
        const colorClima = paquete.clima > 25 ? "text-rojo" : "text-azul";
        
        const climaTexto = paquete.clima ? `${iconoClima} ${paquete.clima}°C` : "N/A";
        
        nuevoElemento.innerHTML= `Destino: ${paquete.destino} <span class="${colorClima}">(${climaTexto})</span> - Peso: ${paquete.peso}kg`;
        nuevoElemento.appendChild(btnEliminar);

        
        if (paquete.peso > 20) {
            nuevoElemento.classList.add("peso-pesado");
        }

        
        listaEnvios.appendChild(nuevoElemento);

        
    btnEliminar.addEventListener("click", () => {
    
    if(confirm("¿Quieres eliminar este envío?")){
        
        const audioBorrar = new Audio('borrar.mp3'); 
        audioBorrar.volume = 0.3;
        audioBorrar.play();

        
        nuevoElemento.classList.add("fade-out-pack");

        
        setTimeout(() => {
            nuevoElemento.remove(); 
            
            
            arrayPaquetes = arrayPaquetes.filter(p => p.id !== paquete.id);
            actualizarTotalPeso();
            localStorage.setItem("misEnvios", JSON.stringify(arrayPaquetes));
        }, 500); 
    }
});
        }
       
        const animarContador = (elemento, valorFinal) => {

            let valorInicial = Number(elemento.textContent) || 0;
            const duracion = 500; // 0.5 segundos
            const pasos = 20;     // Cuántas veces se actualiza el número
            const incremento = (valorFinal - valorInicial) / pasos;
            let contador = 0;

            const intervalo = setInterval(() => {
                valorInicial += incremento;
                contador++;

                
                elemento.textContent = Math.round(valorInicial);

                if (contador >= pasos) {
                    clearInterval(intervalo);
                    elemento.textContent = valorFinal; // Aseguramos que termine en el valor exacto
                }
            }, duracion / pasos);

};
        

        const actualizarTotalPeso = () => {
            const spanTotal = document.querySelector("#total-kilos");
            // Si el span no existe en el HTML, no intentes hacer nada
            if (!spanTotal) return;
            // .reduce recibe (acumulador, elemento_actual)
            const total = arrayPaquetes.reduce((acc, paquete) => {
                return acc + paquete.peso;
            }, 0); // El 0 es donde empieza la suma

            
            animarContador(spanTotal, total);

                if (total > 20) {
                    spanTotal.className = "peso-pesado";
                } else {
                    spanTotal.className = "";
                }

                btnVaciar.disabled = (arrayPaquetes.length === 0);

                if (arrayPaquetes.length === 0) {
                    btnVaciar.classList.add("boton-apagado");
                } else {
                    btnVaciar.classList.remove("boton-apagado");
                }
                
               
                            
        };

        const ordenarPaquetes = (arreglo) => {
            for (let i = 0; i < arreglo.length; i++) {
                for (let j = 0; j < arreglo.length - 1; j++) {
                   
                    if (arreglo[j].peso < arreglo[j + 1].peso) {
                        let aux = arreglo[j];
                        arreglo[j] = arreglo[j + 1];
                        arreglo[j + 1] = aux;
                    }
                }
            }
};

btnVaciar.addEventListener("click", () => {
    
    
        if(arrayPaquetes.length===0){
            
            divResultado.textContent = "El Historial esta vacio!!";
            divResultado.className = "error";

        }else if (confirm("¿Estás seguro de que quieres borrar TODOS los envíos? Esta acción no se puede deshacer.")) {
        

        const todosLosPaquetes = listaEnvios.querySelectorAll("li");

        todosLosPaquetes.forEach(li => {
            li.classList.add("fade-out-pack");
        });

         const audioVaciar = new Audio('vaciar.mp3'); 
                audioVaciar.volume = 0.3;
                audioVaciar.play();

        setTimeout(() => {
            arrayPaquetes = [];
            localStorage.setItem("misEnvios", JSON.stringify(arrayPaquetes));
            listaEnvios.innerHTML = "";
            actualizarTotalPeso(); 

           
            divResultado.textContent = "Historial vaciado correctamente.";
            divResultado.className = "exito";

            cronometroMensaje = setTimeout(() => {
            divResultado.textContent = "";
            divResultado.className = "";
        }, 5000);
        }, 500);
        
        
        
    }

});


btnEnviar.addEventListener("click", async () => {
    // Capturamos y limpiamos espacios de una vez
    const destino = inputDestino.value.trim();

    

    const peso = inputPeso.value; // Lo dejamos como string un momento para validar si está vacío
    
    
    if (!destino || !peso) {
        divResultado.textContent = "⚠️ Por favor, llena ambos campos";
        divResultado.className = "error";

        // Añadimos la clase de sacudida a los inputs
        inputDestino.classList.add("shake-error");
        inputPeso.classList.add("shake-error");

        // Usamos un temporizador para quitar la clase
        // Si no la quitamos, la animación no se repetirá si vuelven a fallar
        setTimeout(() => {
            inputDestino.classList.remove("shake-error");
            inputPeso.classList.remove("shake-error");
        }, 300); // 300ms, el mismo tiempo que dura la animación en CSS

        return; // Detenemos la ejecución
    }
   
    if(!isNaN(destino)){
        divResultado.textContent = "❌ El destino debe ser texto";
        divResultado.className = "error";
        return;
    }
    // 3. Convertimos peso y validamos lógica
    const pesoNum = Number(peso);
    if (pesoNum <= 0) {
        divResultado.textContent = "❌ El peso debe ser mayor a 0";
        divResultado.className = "error";
        return;
    }
    

    // --- Si pasó las validaciones, seguimos con el proceso ---
    btnEnviar.disabled = true;
    divResultado.className = "";
    divResultado.textContent = "Procesando envío... 🚚";

    try {
          
          
    
    const respuestaSimulada = {
        ok: true,
        json: async () => ({
            main: { temp: Math.floor(Math.random() * (30 - 15) + 15) } // Temperatura aleatoria entre 15 y 30
        })
    };

    const datosClima = await respuestaSimulada.json();


    const tempActual = datosClima.main.temp;
        // Modificamos el paquete para que guarde la temperatura
        const paquete1 = new Paquete(destino, pesoNum);
        paquete1.clima = tempActual; // <--- Le añadimos una propiedad nueva
        const mensaje = await enviarPaquete(paquete1);

        arrayPaquetes.push(paquete1);
        actualizarTotalPeso();
       
        ordenarPaquetes(arrayPaquetes);
        
        localStorage.setItem("misEnvios", JSON.stringify(arrayPaquetes));
        
        listaEnvios.innerHTML="";
        arrayPaquetes.forEach(element => {
    crearElementoPaquete(element);
});
       

        divResultado.textContent = mensaje;
        if (sonidoBus) {
        sonidoBus.currentTime = 0;
        sonidoBus.volume = 0.4;
        sonidoBus.play().catch(e => console.warn("Error de audio:", e));
        }

        divResultado.className = "exito"; 
        inputDestino.value = "";
        inputPeso.value = "";

        

        setTimeout(()=>{
            divResultado.textContent = "";
            divResultado.className = ""
        },5000);
       
        
    } catch (error) {
        divResultado.textContent = error;
        divResultado.className = "error";
    }finally {
   
    btnEnviar.disabled = false; 
}
});

arrayPaquetes.forEach(element => {
    crearElementoPaquete(element);
});
ordenarPaquetes(arrayPaquetes);
localStorage.setItem("misEnvios", JSON.stringify(arrayPaquetes));
actualizarTotalPeso();
