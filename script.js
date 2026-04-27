/* ============================================================
   EJERCICIOS DE JAVASCRIPT - CLASE 1 (Nivel 1)
   Estudiante: Andrea Restrepo
   ============================================================ */

// 1. "Hola Mundo"
// Crea un programa que muestre en consola el texto: Hola Mundo, estoy aprendiendo JavaScript
console.log("Hola Mundo, estoy aprendiendo JavaScript");


// 2. Mis datos
// Declara tres variables con tu nombre, edad y ciudad. 
// Luego, muestra un mensaje en consola usando plantillas literales.
const nombre = "Andrea Restrepo";
const edad = 40;
const ciudad = "Medellín";

console.log(`Me llamo ${nombre}, tengo ${edad} años y vivo en ${ciudad}.`);


// 3. Tipos de datos
// Declara una variable para cada tipo de dato primitivo aprendido y muestra su tipo con typeof.
let carrera = "Desarrollo Web";      // string
let puntaje = 10;                    // number
let esMayorDeEdad = true;            // boolean
let valorNulo = null;                // null
let valorIndefinido;                 // undefined
const miSimbolo = Symbol("unico");   // symbol

console.log(typeof carrera);
console.log(typeof puntaje);
console.log(typeof esMayorDeEdad);
console.log(typeof valorNulo); // Nota: devolverá "object" (comportamiento de JS)
console.log(typeof valorIndefinido);
console.log(typeof miSimbolo);


// 4. Calculadora simple
// Crea dos variables con números y muestra su suma, resta, multiplicación, división y módulo.
let num1 = 10;
let num2 = 5;

console.log("El resultado de la suma es: " + (num1 + num2));
console.log("El resultado de la resta es: " + (num1 - num2));
console.log("El resultado de la multiplicación es: " + (num1 * num2));
console.log("El resultado de la división es: " + (num1 / num2));
console.log("El resultado del módulo es: " + (num1 % num2));


// 5. El poder del símbolo
// Crea un objeto usuario con propiedades nombre y edad. Agrega un symbol como clave para el "id".
const id = Symbol("id");

let usuario = {
    nombre: "Andrea",
    edad: 40,
    [id]: 1024
};

console.log(usuario[id]); // Muestra: 1024

// Muestra por qué el símbolo no aparece en un for...in
console.log("Iterando propiedades del objeto:");
for (let clave in usuario) {
    console.log(clave); // Solo imprimirá: nombre, edad (el id se mantiene privado)
}


// 6. Prueba lógica con operadores
// Completa la tabla en consola y explica los resultados.
console.log(true && false);        // false (AND: ambos deben ser true)
console.log(true || false);        // true  (OR: al menos uno debe ser true)
console.log(!true);                // false (NOT: invierte el valor)
console.log(5 > 3 && 2 < 1);      // false (true && false resulta en false)


// 7. Mini algoritmo de decisión
// Escribe un programa que diga si una persona puede entrar al cine.
let tieneBoleto = true;
let edadPersona = 40; // Usando tu edad

if (tieneBoleto && edadPersona >= 18) {
    console.log("Bienvenido al cine");
} else {
    console.log("No puedes entrar");
}