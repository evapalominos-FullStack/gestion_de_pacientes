
function calcularPromedioPeso(listaPacientes) {
    if (listaPacientes.length === 0) return 0;
    
    let sumaPesos = listaPacientes.reduce((acumulador, paciente) => acumulador + paciente.peso, 0);
    return (sumaPesos / listaPacientes.length).toFixed(2);
}

function registrarPacientes() {
    let pacientes = [];
    let cantidad = parseInt(prompt("¿Cuántos pacientes fueron atendidos hoy?"));

    for (let i = 0; i < cantidad; i++) {
        alert(`Datos del paciente #${i + 1}`);
        let nombre = prompt("Nombre:");
        let edad = parseInt(prompt("Edad:"));
        let peso = parseFloat(prompt("Peso (kg):"));
        let sexo = prompt("Sexo (M/F):");

        let paciente = {
            nombre: nombre,
            edad: edad,
            peso: peso,
            sexo: sexo
        };

        pacientes.push(paciente);
    }

    console.log("Lista de Pacientes:", pacientes);

    let promedio = calcularPromedioPeso(pacientes);
    console.log(`El promedio de peso de los pacientes es: ${promedio} kg`);

    mostrarEnPantalla(pacientes, promedio);
}
function mostrarEnPantalla(pacientes, promedio) {
    const tabla = document.getElementById("cuerpoTabla");
    const spanPromedio = document.getElementById("promedioFinal");
    
    tabla.innerHTML = "";

    pacientes.forEach(p => {
        let fila = `<tr>
            <td>${p.nombre}</td>
            <td>${p.edad}</td>
            <td>${p.peso}</td>
            <td>${p.sexo}</td>
        </tr>`;
        tabla.innerHTML += fila;
    });

    spanPromedio.innerText = promedio;
}
