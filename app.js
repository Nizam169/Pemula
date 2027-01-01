// Folder2 H — smooth pop-out folders
(function(){
"use strict";
requestAnimationFrame(()=>requestAnimationFrame(()=>document.body.classList.add("ready")));
document.querySelectorAll("[data-folder]").forEach(wrap=>{
  const btn=wrap.querySelector(".folder"),pop=wrap.querySelector(".pop");
  btn.addEventListener("click",()=>{
    const open=wrap.classList.toggle("open");
    btn.setAttribute("aria-expanded",open);
    pop.setAttribute("aria-hidden",!open);
  });
});
const clock=document.getElementById("clock");
function tick(){if(clock)clock.textContent=new Intl.DateTimeFormat("id-ID",{hour:"2-digit",minute:"2-digit",second:"2-digit",timeZone:"Asia/Jakarta"}).format(new Date());}
tick();setInterval(tick,1000);
})();
