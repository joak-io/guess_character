import { limpiar, validarLetras } from "./juego.js";

const MAX_INTENTOS = 6;
const respuesta = await fetch("./personajes.json");
const lista = await respuesta.json();
const nombres = lista.map(nombre => limpiar(nombre));
const contenedor = document.querySelector("#filas");

const INICIO = Date.UTC(2026, 11, 31) / 86400000;
const dia = numeroDeDia();
const numero = Math.max(0, dia - INICIO);

const secreto = nombres[numero % nombres.length];
const botonCompartir = document.querySelector("#compartir");

const ganaste = document.querySelector("#ganaste");
const mensaje = document.getElementById("mensaje");
let terminado = false;
const min = /^[a-z]$/i;
const intentos = [];
const guardada = JSON.parse(localStorage.getItem("partida"));
const ultimaVisita = Number(localStorage.getItem("ultimaVisita"));

const instrucciones = document.querySelector("#instrucciones");
document.querySelector("#clickHelp").addEventListener("click", () => {
  instrucciones.showModal();
});

function numeroDeDia() {
  const hoy = new Date();
  return Date.UTC(hoy.getFullYear(), hoy.getMonth(), hoy.getDate()) / 86400000;
}


document.addEventListener("keydown", (evento) => {  
  if (instrucciones.open || ganaste.open) return;
  if(evento.ctrlKey || evento.altKey || evento.metaKey){
    return; 
  }
  else if(evento.key == "Enter"){
    evento.preventDefault();
    procesarTecla(evento.key);
  }else if(evento.key == "Backspace"){
    procesarTecla(evento.key);
  }else if(min.test(evento.key)){
    procesarTecla(evento.key.toUpperCase());
  }
});

botonCompartir.addEventListener("click", async () =>{
  await navigator.clipboard.writeText(textoParaCompartir());
  botonCompartir.textContent = "¡Copiado!"
}
);


let intentoActual ="";
let contador =0;

const EMOJIS = { igual: "🟦", parcial: "🟨", nada: "⬛"};

function filaEmojis(resultado){
  return resultado.map(estado => EMOJIS[estado]).join("");
}

function textoParaCompartir(){
  const gano = intentos.at(-1) === secreto;
  const puntaje = gano ? intentos.length : "X" ;
  const filas = intentos.map(palabra => {
    const palEmoji = validarLetras(palabra, secreto);
    return filaEmojis(palEmoji);
  });
return `Adivina el personaje #${numero + 1} · ${puntaje}/${MAX_INTENTOS}
${filas.join("\n")}
${location.origin}`;
}

function mostrarFinal(){
  document.querySelector("#resultadoFinal").textContent = textoParaCompartir();
  ganaste.showModal();
}

document.querySelector("#teclado").addEventListener("click", (evento) => {
    const tecla = evento.target.dataset.letter;
    if(!tecla) return;
    procesarTecla(tecla);
});

function dibujarFila(){
  for (let i=0; i<secreto.length; i++){
    let casilla = contenedor.rows[contador].cells[i];
    casilla.textContent = intentoActual[i] ?? "";
  }
}

function procesarTecla(tecla){
  if( !terminado){
    mensaje.textContent = "";
    if(tecla == "Enter"){
      enviarIntento();
    }else if (tecla == "Backspace"){
      intentoActual = intentoActual.slice(0,-1);
    }else if(intentoActual.length < secreto.length){
      intentoActual += tecla;
    }
    dibujarFila();
  }
}


function enviarIntento(){
    let intento = intentoActual;
    let resultado="";

    if(intento.length !== secreto.length ){
      mensaje.textContent = "Faltan Letras";
      return;
    }
    
    intentos.push(intento);
    localStorage.setItem("partida", JSON.stringify({ dia, intentos }));
    
    resultado=validarLetras(intento, secreto);
    for (let i=0; i<secreto.length; i++){
      let casilla = contenedor.rows[contador].cells[i];
      casilla.classList.add(resultado[i]);

      const letra = intento[i];
      const boton = document.querySelector(`[data-letter="${letra}"]`);
      boton.classList.add(resultado[i]);
    }

    if(intento === secreto){
      mensaje.innerText = "Ganaste\nVuelve mañana";
      terminado = true;
      mostrarFinal();
      return;
    }else if(contador === MAX_INTENTOS - 1 ){
      mensaje.innerText = "Perdiste, el personaje era " + secreto + "\nVuelve mañana" ;
      terminado = true;
      mostrarFinal();
      return;
    }
    contador++;
    intentoActual = "";
}


for (let f = 0; f < MAX_INTENTOS; f++) {
  const fila = document.createElement("tr");
  for (let c = 0; c < secreto.length; c++) {
    fila.append(document.createElement("td"));
  }
  contenedor.append(fila);
}

if (guardada && guardada.dia === dia){
  for (const palabra of guardada.intentos){
    intentoActual = palabra;
    dibujarFila();
    enviarIntento();
  }
}

if (dia - ultimaVisita >=7){
  instrucciones.showModal();
} 


localStorage.setItem("ultimaVisita", dia);
