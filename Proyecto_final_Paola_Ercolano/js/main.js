const nav = document.querySelector("nav.menu");
const abrir = document.querySelector(".abrir");
const cerrar = document.querySelector(".cerrar");

function toggleMenu(forceClose=false){
  if(!nav) return;
  if(forceClose) nav.classList.remove("desplegado");
  else nav.classList.toggle("desplegado");
}

if(abrir) abrir.addEventListener("click", () => toggleMenu(false));
if(cerrar) cerrar.addEventListener("click", () => toggleMenu(true));

/* Cerrar menú al hacer click en un enlace (móvil) */
document.querySelectorAll('nav.menu a').forEach(a=>{
  a.addEventListener("click", ()=> toggleMenu(true));
});

