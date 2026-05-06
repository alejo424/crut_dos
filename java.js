let nombre=document.getElementById("nombre")
let dpi=document.getElementById("dpi")
let gmail=document.getElementById("gmail")
let boton=document.getElementById("boton")
let lista=document.getElementById("lista")
boton.addEventListener("click",li)
let arreglo=[]

function li(){

const persona= {
    nombre: nombre.value, 
    dpi: dpi.value,
    gmail: gmail.value
}
arreglo.push(persona)
lista.innerHTML=lista.innerHTML+
`<div> 
<p>${persona.nombre}</p>
<p>${persona.dpi}</p> 
<p>${persona.gmail}</p> 
<hr>
</div>`
}