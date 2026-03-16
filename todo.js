let inp=document.querySelector("input");
let ul=document.querySelector("ul");
let btn=document.querySelector("button");

inp.addEventListener("change",function(){
    let item=document.createElement("li");
    let tickBtn = document.createElement("button");
    tickBtn.classList.add("tick");
    tickBtn.innerHTML = ' ';
    item.innerText=this.value;
    ul.appendChild(item);
    let delBtn=document.createElement("button");
    delBtn.classList.add("delete");    
    delBtn.innerHTML='<i class="fa-solid fa-trash"></i>';
    item.prepend(tickBtn);
    item.append(delBtn);
    this.value=" ";
});
/*let tick=document.querySelectorAll(".tick");
for (tickbtn of tick){
    tickbtn.addEventListener("click",function(){
    tickbtn.innerHTML = '<i class="fa-solid fa-check"></i>';
});
}


let del=document.querySelectorAll(".delete");
for (delbtn of del){
    delbtn.addEventListener("click",function(){
        let par=this.parentElement;
        par.remove();
});
}*/

ul.addEventListener("click",function(){
    if (event.target.classList.contains("delete")){
        let par=event.target.parentElement;
        par.remove();
    }

     if (event.target.classList.contains("tick")) {
        event.target.innerHTML = '<i class="fa-solid fa-check"></i>';
    }

    
});
