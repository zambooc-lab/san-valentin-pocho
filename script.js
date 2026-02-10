const musica = document.getElementById("musica");
let iniciado = false;

function show(actual, siguiente){
  document.getElementById(actual).classList.add("oculto");
  setTimeout(()=>{
    document.getElementById(siguiente).classList.remove("oculto");
  },600);
}

document.body.addEventListener("click", ()=>{
  if(!iniciado){
    iniciado = true;
    musica.volume = 0.35;
    musica.play();

    setTimeout(()=>show("p1","p2"), 9000);
    setTimeout(()=>show("p2","p3"), 38000);
    setTimeout(()=>show("p3","p4"), 46000);
  }
},{ once:true });

/* JUEGO DEL NO */
const btnNo = document.getElementById("no");
const btnSi = document.getElementById("si");
const mensaje = document.getElementById("mensaje-juego");

let escala = 1;

btnNo.addEventListener("click", ()=>{
  escala += 0.3;
  btnSi.style.transform = `scale(${escala})`;
  btnSi.disabled = false;
  mensaje.textContent = "Ya sabes que es SÍ ❤️";
});

/* CORAZONES */
const contCorazones = document.createElement("div");
contCorazones.id = "corazones";
document.body.appendChild(contCorazones);

function lanzarCorazones(){
  for(let i=0;i<16;i++){
    const c = document.createElement("div");
    c.className = "corazon";
    c.style.left = Math.random()*100 + "vw";
    c.style.animationDuration = (8 + Math.random()*6) + "s";
    contCorazones.appendChild(c);
    setTimeout(()=>c.remove(), 12000);
  }
}

btnSi.addEventListener("click", ()=>{
  show("p4","p5");
  lanzarCorazones();
  document.body.classList.add("lluvia-suave");
});

/* MENSAJE OCULTO */
const pantallaFinal = document.getElementById("p5");
const mensajeOculto = document.getElementById("mensaje-oculto");

pantallaFinal.addEventListener("click", ()=>{
  mensajeOculto.classList.add("visible");
});
