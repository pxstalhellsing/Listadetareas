const fecha = document.querySelector('#fecha');
const lista = document.querySelector('#lista');
const elemento = document.querySelector('#elemento');
const input = document.querySelector('#input');
const botonEnter = document.querySelector('#boton-enter');
const check = 'fa-check-circle';
const uncheck = "fa-circle-thin";
const lineThrough = "line-through";
let LIST

let id // para que inice en 0 en cada tarea

//creacion de fecha actualizada

const FECHA = new Date();
fecha.innerHTML = FECHA.toLocaleDateString('es-ES', { weekday: 'long', month: 'short', day: 'numeric' });
