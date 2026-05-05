const { ejecutarOperacionBancaria } = require('./cuentaBancaria');
const { ejecutarInscripcionInstituto } = require('./instituto');
const { ejecutarOperacionMercado } = require('./mercadoRestringido');


const alumnoEjemplo = {
    Nombre: "Martina",
    Edad: 24,
    inscriptoAMaterias: ["Álgebra"],
    debeCorrelativa: false 
};

const baseDeDatosProductos = [
    { id: 1, nombreProducto: "Tablet PRO", precio: 500, stock: 3 },
    { id: 2, nombreProducto: "Funda Tablet", precio: 20, stock: 0 }
];


ejecutarOperacionBancaria(8000, 1500);

ejecutarInscripcionInstituto(alumnoEjemplo, "Sistemas Operativos");

ejecutarOperacionMercado("Tablet PRO", baseDeDatosProductos);