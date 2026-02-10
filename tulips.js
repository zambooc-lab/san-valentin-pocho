const contTulipanes = document.getElementById("tulipanes");

for(let i=0;i<18;i++){
  const t = document.createElement("div");
  t.className = "tulipan";
  t.style.left = Math.random()*100 + "vw";
  t.style.animationDuration = (14 + Math.random()*10) + "s";
  contTulipanes.appendChild(t);
}
