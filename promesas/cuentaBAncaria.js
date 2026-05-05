let colors = require('colors');

colors.setTheme({
    error: 'red',
    success: 'green',
    info: 'yellow'
});

function realizarTransferencia(monto, saldo) {
    console.log(`Intentando realizar una transferencia de $${monto}...`.info);
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (monto <= saldo) {
                resolve(`Transferencia de $${monto} realizada con éxito. Saldo restante: $${saldo - monto}`.success);
            } else {
                reject(new Error(`Saldo insuficiente. No se puede realizar la transferencia de $${monto}. Saldo disponible: $${saldo}`.error));
            }
        }, 10000);
    });
}

const validarSaldo = (saldo) => {
    console.log(`Validando saldo...`.info);
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (saldo > 0) {
                resolve(`Saldo disponible: $${saldo}`.info);
            } else {
                reject(new Error('Saldo insuficiente para realizar cualquier operación.'.error));
            }
        }, 5000);
    });
}

const montoTransferencia = 2000;
const saldoCuenta = 5000;

validarSaldo(saldoCuenta, montoTransferencia)
    .then((mensajeValidacion) => {
        console.log(mensajeValidacion);
        return realizarTransferencia(montoTransferencia, saldoCuenta);
    })
    .then((mensajeTransferencia) => {
        console.log(mensajeTransferencia);
    })
    .catch((error) => {
        console.log(error);
    })
    .finally(() => {
        console.log(`Operación finalizada.`.info);
});

const ejecutarOperacionBancaria = (saldoCuenta, montoTransferencia) => {
    console.log(`\n--- INICIANDO OPERACIÓN BANCARIA ---`.info);

    validarSaldo(saldoCuenta, montoTransferencia)
        .then((mensajeValidacion) => {
            console.log(mensajeValidacion);
            return realizarTransferencia(montoTransferencia, saldoCuenta);
        })
        .then((mensajeTransferencia) => console.log(mensajeTransferencia))
        .catch((error) => console.log(error))
        .finally(() => console.log(`[Banco] Operación finalizada.\n`.info));
};

module.exports = { ejecutarOperacionBancaria };