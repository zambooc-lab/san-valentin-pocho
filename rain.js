const canvas = document.getElementById("lluvia");
const ctx = canvas.getContext("2d");

function resize(){
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resize();
window.addEventListener("resize", resize);

let intensidad = 1;
let gotas = [];

for(let i=0;i<120;i++){
  gotas.push({
    x:Math.random()*canvas.width,
    y:Math.random()*canvas.height,
    l:Math.random()*20+10,
    v:Math.random()*4+4
  });
}

function suavizarLluvia(){
  intensidad = 0.4;
}

function dibujar(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  ctx.strokeStyle = "rgba(255,255,255,"+(0.25*intensidad)+")";
  ctx.lineWidth = 1;

  gotas.forEach(g=>{
    ctx.beginPath();
    ctx.moveTo(g.x,g.y);
    ctx.lineTo(g.x,g.y+g.l*intensidad);
    ctx.stroke();

    g.y += g.v*intensidad;
    if(g.y > canvas.height){
      g.y = -20;
      g.x = Math.random()*canvas.width;
    }
  });

  requestAnimationFrame(dibujar);
}

dibujar();

/* Lluvia se suaviza al final */
setTimeout(suavizarLluvia, 52000);
