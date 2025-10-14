function mostrarMensaje() {
    console.log("¡Hola, mundo!")
}
function capturaTexto() {
    //captura del elemento imput
    let inputTexto = document.querySelector("#nuevaTarea")
    if (inputTexto.value === "") {
        alert("El campo no puede estar vacio")
        return
    }
    //capturamos el valor del input
    input = inputTexto.value
    //capturamos el elemento ul
    let valorinput=input.value
    //capturamos el elemento li
    let input = document.querySelector("#nuevaTarea")
    //creamos un elemento li
    let li=document.createElement("li")
    //le asignamos como contenido del li el valor del input
    li.textContent=valorinput
    //creamos el boton eliminar
    let botonEliminar=document.createElement("button")
    button .textContent="Eliminar"
    button. onclick=function(){}
    li.appendChild(button)
    //agregamos el li al ul
    Ul . appendChild(li)

    document.querySelector("#nuevaTarea").value = ""

}