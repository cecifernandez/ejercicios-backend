// ----------- Ejercicio 01 – Funciones y Arrays -----------
// 1)Crear una función que reciba dos parámetros y retorne un valor.

function suma(a, b) {
    return a + b;
}

// 2) Crear una función que se llame calcularAreaCuadrado que reciba un parámetro que sea el lado del cuadrado, calcule el área y la retorne.

function calcularAreaCuadrado(lado) {
    return lado * lado;
}

// 3) Crear una función por declaración, puede hacer lo que quieras.

function darthVader(nombre) {
    return `${nombre}, yo soy tu padre.`;
}

// 4) Crear una función lambda por expresión que se llame autosuma, 
// recibe un parámetro que es un array de números y 
// retorna la suma del total de los números 
// (utilizar foreach para recorrer el array)

const autosuma = (numeros) => {
    let sumaTotal = 0;
    numeros.forEach(numero => {
        sumaTotal += numero;
    });
    return sumaTotal;
}

// 5) Crear una función flecha (arrow function) que reciba un nombre, 
// el año de nacimiento, y retorne un string que diga: 
// “Hola -nombre- este año tenes o cumplis -numero- años”

const calcularEdad = (nombre, añoNacimiento) => {
    const añoActual = new Date().getFullYear();
    const edad = añoActual - añoNacimiento;
    return `Hola ${nombre}, este año tenes o cumplis ${edad} años.`;
}

// 6) crear una función lambda que se llame inscribirAlumno, 
// que reciba un array de alumnos y un nombre, 
// que agregue al alumno en la ultima posición del array.

const inscribirAlumno = (alumnos, nombre) => {
    alumnos.push(nombre);
    return alumnos;
}

// 7) Crear una función que se llame buscador, 
// que reciba un array con nombres de alumnos y 
// un nombre a buscar, y diga si encuentra el nombre en la lista.

function buscador(alumnos, nombre) {
    alumnos.filter(alumno => alumno === nombre).length > 0 ?
        console.log(`El alumno ${nombre} se encuentra en la lista.`) :
        console.log(`El alumno ${nombre} no se encuentra en la lista.`);
}

// ----------- Ejercicio 02 – Callbacks -----------

// 1) Definir una función que se llame Calculadora, que reciba un array de números, 
// y una callback.
// A) Pasarle por argumento una función arrow que realice la suma de los elementos del array.
// B) Pasarle por argumento una función arrow que realice la resta de los elementos del array.
// C) Pasarle por argumento una función arrow que realice la multiplicación de los elementos.

function Calculadora(numeros, callback) {
    return callback(numeros);
}

// A) Función para sumar los elementos del array
const sumaArray = (numeros) => {
    let sumaTotal = 0;
    numeros.forEach(numero => {
        sumaTotal += numero;
    });
    return sumaTotal;
}

// B) Función para restar los elementos del array
const restaArray = (numeros) => {
    let restaTotal = numeros[0];
    for (let i = 1; i < numeros.length; i++) {
        restaTotal -= numeros[i];
    }
    return restaTotal;
}

// C) Función para multiplicar los elementos del array
const multiplicacionArray = (numeros) => {
    let multiplicacionTotal = 1;
    numeros.forEach(numero => {
        multiplicacionTotal *= numero;
    });
    return multiplicacionTotal;
}

const sumaCalc = Calculadora([1, 2, 3, 4], sumaArray); 
const restaCalc = Calculadora([5, 6, 7, 8], restaArray); 
const multiplicacionCalc = Calculadora([9, 10, 11, 12], multiplicacionArray);

console.log(`Suma: ${sumaCalc}`);
console.log(`Resta: ${restaCalc}`);
console.log(`Multiplicación: ${multiplicacionCalc}`);

// 2) Definir una función llamada agregarSiEstaEntreCeroYDiez, 
// que reciba un número, y un array, la función debe validar 
// si el número es mayor o igual a cero y menor o igual a 10, 
// en caso favorable, debe agregarlo en la primera posición del array, 
// caso contrario debe arrojar un error informando que el número 
// es mayor o menor a lo establecido. 
// Debe retornar el array con el resultado.

function agregarSiEstaEntreCeroYDiez(numero, array) {
    if (numero >= 0 && numero <= 10) {
        array.unshift(numero);
        return array;
    } else {
        throw new Error("El número es mayor o menor a lo establecido.");
    }
}

const resultado = agregarSiEstaEntreCeroYDiez(5, [1, 2, 3]);
console.log(`Resultado 1: ${resultado}`); 
// const resultado2 = agregarSiEstaEntreCeroYDiez(20, [1, 2, 3]);
// console.log(`Resultado 2: ${resultado2}`);


// 3) Definir una función similar a la del punto 2, 
// pero que en vez de un número reciba un array con números 
// y valide si cada uno de los elementos cumple con la 
// condición de estar entre cero y diez, debe retornar un array 
// con los números que cumplan la función.

function agregarSiEstaEntreCeroYDiezArray(numeros) {
    const numerosValidos = [];
    numeros.forEach(numero => {
        if (numero >= 0 && numero <= 10) {
            numerosValidos.push(numero);
        }
    });
    return numerosValidos;
}

const resultadoArray = agregarSiEstaEntreCeroYDiezArray([5, -1, 12, 3, 8]);
console.log(`Resultado Array: ${resultadoArray}`);

// 4) Momento de creatividad! – 
// Definir una función que reciba tres parámetros, algo, 
// y dos callbacks, que internamente las ejecute y realice algún procedimiento.

function procesoConCallbacks(algo, callback1, callback2) {
    const resultado1 = callback1(algo);
    const resultado2 = callback2(resultado1);
    return resultado2;
}

const pilotarNave = (nave) => `Pilotar el ${nave}`;
const acelerar = (accion) => `${accion} por el hiperespacio`;

const resultadoProceso = procesoConCallbacks("Millennium Falcon", pilotarNave, acelerar);
console.log(resultadoProceso); 

// 5) Realizar una función que se llame validarIngreso, 
// que reciba una edad, y una callback. 
// Esta función debe validar por medio de un operador ternario 
// si puede ingresar o no (la condición es que sea mayor a 18 años). 
// El resultado del operador ternario de debe pasar como argumento a 
// la ejecución de la callback. 
// (Podes elegir que hacer con la función callback que le vas a pasar por 
// agumento a la función validarIngreso)

function validarIngreso(edad, callback) {
    const mensaje = edad > 18 ? "Ingreso permitido" : "Ingreso denegado";
    return callback(mensaje);
}

const mostrarMensaje = (mensaje) => `Resultado: ${mensaje}`;

const resultadoValidacion = validarIngreso(20, mostrarMensaje);
console.log(resultadoValidacion);