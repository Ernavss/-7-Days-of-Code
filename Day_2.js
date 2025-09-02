let respuestaUno = prompt("¿Cuál es tu nombre?");
let respuestaDos = prompt(parseInt("¿Cuántos años tienes?"));
let respuestaTres = prompt("¿Qué lenguaje de programación estás estudiando?");


alert(`Hola ${respuestaUno}, tienes ${respuestaDos} ${(respuestaDos === 1 ? 'año':'años')} y ya estas aprendiendo ${respuestaTres}!`);

let respuestaCuatro = prompt(parseInt(`¿Te gusta estudiar ${respuestaTres}? Responde con el número 1 para SÍ o 2 para NO.`));

if (respuestaCuatro = 1) {
    alert('¡Muy bien! Sigue estudiando y tendrás mucho éxito.');
} else {
    alert('Oh, qué pena... ¿Ya intentaste aprender otros lenguajes?');
}