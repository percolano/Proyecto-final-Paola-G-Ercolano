const tabsRoot = document.querySelector(".tabs");
if(tabsRoot){
  const botones = tabsRoot.querySelectorAll("nav button");
  const paneles = tabsRoot.querySelectorAll(".panel");
  for(let i=0;i<botones.length;i++){
    botones[i].addEventListener("click", ()=>{
      for(let j=0;j<botones.length;j++){
        botones[j].classList.remove("activo");
        paneles[j].classList.remove("activo");
      }
      botones[i].classList.add("activo");
      paneles[i].classList.add("activo");
    });
  }
}