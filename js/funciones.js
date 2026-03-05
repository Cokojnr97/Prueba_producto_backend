// Necesito incial
let nombreVendedor = "";
let cantidadVentas = 0;
let contadorVentas = 0;
let totalVendido = 0;

// Función para iniciar el registro de ventas
function registrarVenta() {
    nombreVendedor = document.getElementById("vendedor").value;
    cantidadVentas = parseInt(document.getElementById("cantidadVentas").value);
    
    if (isNaN(cantidadVentas) || cantidadVentas <= 0) { //Voy a usar isNaN para validar que el valor ingresado sea un número, y también verifico que sea mayor a 0.
        alert("Por favor, ingrese una cantidad válida de ventas.");
        return;
    }
    
    contadorVentas = 0;
    totalVendido = 0;
    
    alert(`¡Registro iniciado! Por favor, ingrese ${cantidadVentas} ventas usando el botón "Añadir Venta".`);
}

// Función de ventas
function añadirVenta() {
    if (cantidadVentas === 0) {
        alert("Primero debe iniciar el registro de ventas.");
        return;
    }
    
    if (contadorVentas >= cantidadVentas) {
        alert("Ya se registraron todas las ventas esperadas.");
        return;
    }
    
    let tipoProducto = document.getElementById("tipoProducto").value.toUpperCase();
    let valorProducto = parseFloat(document.getElementById("valorProducto").value);
    
    if (!tipoProducto || isNaN(valorProducto) || valorProducto <= 0) { //Uso ! para validar que el tipo de producto no esté vacío.
        alert("Por favor, ingrese un tipo y valor de producto válidos.");
        return;
    }
    
    switch (tipoProducto) {
        case "A":
            console.log("Producto de Tecnología registrado.");
            totalVendido += valorProducto;
            break;
        case "B":
            console.log("Producto de Hogar registrado.");
            totalVendido += valorProducto;
            break;
        case "C":
            console.log("Producto de Ropa registrado.");
            totalVendido += valorProducto; 
            break;
        default:
            console.log("Tipo de producto no válido.");
            alert("Tipo de producto no válido. Use A, B o C.");
            return;
    }
    
    contadorVentas++;
    
    document.getElementById("tipoProducto").value = "";
    document.getElementById("valorProducto").value = "";
    
    if (contadorVentas >= cantidadVentas) {
        alert(`¡Todas las ventas han sido registradas!`);
    } else {
        alert(`Venta ${contadorVentas} registrada. Faltan ${cantidadVentas - contadorVentas} ventas.`);
    }
}

// Función para calcular la comisión según el total vendido

function calcularComision() {
    if (totalVendido >= 2000000) {
        return totalVendido * 0.10;
    } else if (totalVendido >= 1000000) {
        return totalVendido * 0.07;
    } else {
        return totalVendido * 0.04;
    }
}

// Función para consultar el total vendido
function consultarTotalVendido() {
    if (cantidadVentas === 0) {
        alert("No hay ventas registradas.");
        document.getElementById("resultadoTotal").textContent = "";
        return;
    }
    document.getElementById("resultadoTotal").textContent = `Total vendido durante el día: $${totalVendido.toFixed(2)}`;
}

// Función para consultar la comisión
function consultarComision() {
    if (cantidadVentas === 0) {
        document.getElementById("resultadoComision").textContent = "No hay ventas registradas.";
        return;
    }
    let comision = calcularComision();
    let porcentaje = totalVendido >= 2000000 ? "10%" : totalVendido >= 1000000 ? "7%" : "4%";
    document.getElementById("resultadoComision").textContent = `La comisión del vendedor fue del (${porcentaje})% y el valor es de: $${comision.toFixed(2)}`;
}

// Función para ver el resumen completo del día
function verResumenCompleto() {
    if (cantidadVentas === 0) {
        document.getElementById("resumenDelDia").innerHTML = "<p>No hay ventas registradas.</p>"; // Uso la función innerHTML para que se reemplace con este contenido en index.html.
        return;
    }
    
    let comision = calcularComision();
    let porcentajeComision = totalVendido >= 2000000 ? "10%" : totalVendido >= 1000000 ? "7%" : "4%";
    
    // Mensaje motivacional según el desempeño
    let mensajeMotivacional;
    if (totalVendido >= 2000000) {
        mensajeMotivacional = "Siga así y hasta le doy un ascenso!";
    } else if (totalVendido >= 1000000) {
        mensajeMotivacional = "Se nota que trabaja C:";
    } else {
        mensajeMotivacional = "Tranquilo que aún no lo vamos a echar";
    }
    
    // Voy a usar una tabla para crear el resumen
    let resumen = `
        <h3>RESUMEN DEL DÍA</h3>
        <table border="1" cellpadding="10" cellspacing="0" style="border-collapse: collapse; margin: 10px 0;">
            <tr>
                <th>Concepto</th>
                <th>Detalle</th>
            </tr>
            <tr>
                <td><strong>Vendedor</strong></td>
                <td>${nombreVendedor}</td>
            </tr>
            <tr>
                <td><strong>Ventas registradas</strong></td>
                <td>${contadorVentas} de ${cantidadVentas}</td>
            </tr>
            <tr>
                <td><strong>Total vendido</strong></td>
                <td>$${totalVendido.toFixed(2)}</td>
            </tr>
            <tr>
                <td><strong>Comisión (${porcentajeComision})</strong></td>
                <td>$${comision.toFixed(2)}</td>
            </tr>
            <tr>
                <td colspan="2" style="text-align: center; background-color: #f0f0f0;"><strong>${mensajeMotivacional}</strong></td>
            </tr>
        </table>
    `;
    
    document.getElementById("resumenDelDia").innerHTML = resumen;
}

// Función para finalizar el programa
function finalizarPrograma() {
    if (confirm("¿Está seguro de que desea finalizar el programa?")) {

        nombreVendedor = "";
        cantidadVentas = 0;
        contadorVentas = 0;
        totalVendido = 0;

        // Con esto limpio los campos y resultados para que el programa quede listo para un nuevo registro
        document.getElementById("resumenDelDia").innerHTML = "";
        document.getElementById("vendedor").value = "";
        document.getElementById("cantidadVentas").value = "";
        document.getElementById("tipoProducto").value = "";
        document.getElementById("valorProducto").value = "";
        document.getElementById("resultadoTotal").textContent = "";
        document.getElementById("resultadoComision").textContent = "";
        
        alert("Programa finalizado. ¡Hasta pronto!");
    }
}