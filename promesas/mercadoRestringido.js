const colors = require('colors');

colors.setTheme({
    error: 'red',
    success: 'green',
    info: 'yellow'
});

const productos = [
    { id: 1, nombreProducto: "Notebook", precio: 1200, stock: 5 },
    { id: 2, nombreProducto: "Mouse Inalámbrico", precio: 25, stock: 15 },
    { id: 3, nombreProducto: "Monitor 24 pulgadas", precio: 180, stock: 0 },
    { id: 4, nombreProducto: "Teclado Mecánico", precio: 85, stock: 10 },
    { id: 5, nombreProducto: "Auriculares Bluetooth", precio: 60, stock: 8 }
];

const validarStock = (nombreABuscar, arrayProductos) => {
    console.log(`Buscando y validando stock de "${nombreABuscar}"... (esperando 2s)`.info);
    
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const productoEncontrado = arrayProductos.find(p => p.nombreProducto === nombreABuscar);

            if (!productoEncontrado) {
                reject(`Producto "${nombreABuscar}" no encontrado en la base de datos.`.error);
            } else if (productoEncontrado.stock > 0) {
                console.log(`Stock confirmado. Hay ${productoEncontrado.stock} unidades de "${nombreABuscar}".`.success);
                resolve(productoEncontrado);
            } else {
                reject(`Venta rechazada: No hay stock disponible para "${nombreABuscar}".`.error);
            }
        }, 2000);
    });
};

const realizarVenta = (objProducto) => {
    console.log(`Procesando el pago y facturación de "${objProducto.nombreProducto}"... (esperando 1s)`.info);
    
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            objProducto.stock -= 1; 
            
            console.log(`Venta registrada con éxito. Nuevo stock: ${objProducto.stock} unidades.`.success);
            resolve(objProducto.nombreProducto); 
        }, 1000);
    });
};

const imprimirEtiqueta = (nombreProducto) => {
    console.log(`Generando etiqueta de envío para paquetería... (esperando 4s)`.info);
    
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const disenoEtiqueta = `*************************************
                                    * ETIQUETA DE ENVÍO PRIORITARIO     *
                                    * Producto: ${nombreProducto} *
                                    * Destino: Centro de Distribución   *
                                    *************************************`;
            resolve(disenoEtiqueta.success);
        }, 4000);
    });
};

const productoAVender = "Notebook";


validarStock(productoAVender, productos)
    .then((productoConfirmado) => {
        return realizarVenta(productoConfirmado);
    })
    .then((nombreParaEtiqueta) => {
        return imprimirEtiqueta(nombreParaEtiqueta);
    })
    .then((etiquetaFinal) => {
        console.log(etiquetaFinal);
    })
    .catch((error) => {
        console.log(error);
    })
    .finally(() => {
        console.log(`Se finalizó la operación en el servidor.`.info);
    });

const ejecutarOperacionMercado = (productoAVender, productos) => {
    console.log(`\n--- INICIANDO SISTEMA DE MERCADO ---`.info);

    validarStock(productoAVender, productos)
        .then((productoConfirmado) => realizarVenta(productoConfirmado))
        .then((nombreParaEtiqueta) => imprimirEtiqueta(nombreParaEtiqueta))
        .then((etiquetaFinal) => console.log(etiquetaFinal))
        .catch((error) => console.log(error))
        .finally(() => console.log(`[Mercado] Operación finalizada.\n`.info));
};

module.exports = { ejecutarOperacionMercado };