const colors = require('colors');

colors.setTheme({
    error: 'red',
    success: 'green',
    info: 'yellow'
});

const alumno = {
    Nombre: "Gustavo",
    Edad: 27,
    inscriptoAMaterias: ["Matemática I", "Base de Datos"],
    debeCorrelativa: false 
};

const validarCorrelativas = (objAlumno) => {
    console.log(`Validando estado académico de ${objAlumno.Nombre}... (esperando 2s)`.info);
    
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (!objAlumno.debeCorrelativa) {
                resolve(`Validación exitosa: ${objAlumno.Nombre} NO debe correlativas.`.success);
            } else {
                reject(`Inscripción rechazada: ${objAlumno.Nombre} adeuda materias correlativas.`.error);
            }
        }, 2000);
    });
};

const realizarInscripcion = (objAlumno, nombreMateria) => {
    console.log(`Procesando inscripción a "${nombreMateria}"... (esperando 5s)`.info);
    
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            objAlumno.inscriptoAMaterias.push(nombreMateria);

            resolve(`Inscripción confirmada. Materias actuales de ${objAlumno.Nombre}: [${objAlumno.inscriptoAMaterias.join(", ")}]`.success);
        }, 5000);
    });
};

const materiaAInscribir = "Programación II";

validarCorrelativas(alumno)
    .then((mensajeValidacion) => {
        console.log(mensajeValidacion);
        return realizarInscripcion(alumno, materiaAInscribir);
    })
    .then((mensajeInscripcion) => {
        console.log(mensajeInscripcion);
    })
    .catch((error) => {
        console.log(error);
    })
    .finally(() => {
        console.log("Operación finalizada en el sistema del instituto.".info);
    });

const ejecutarInscripcionInstituto = (alumno, materiaAInscribir) => {
    console.log(`\n--- INICIANDO SISTEMA DE INSCRIPCIÓN ---`.info);

    validarCorrelativas(alumno)
        .then((mensajeValidacion) => {
            console.log(mensajeValidacion);
            return realizarInscripcion(alumno, materiaAInscribir);
        })
        .then((mensajeInscripcion) => console.log(mensajeInscripcion))
        .catch((error) => console.log(error))
        .finally(() => console.log("[Instituto] Operación finalizada.\n".info));
};

module.exports = { ejecutarInscripcionInstituto };