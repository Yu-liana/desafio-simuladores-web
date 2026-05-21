// ==========================================================================
// EJERCICIO 1: SIMULADOR DE TRANSFERENCIA DE CALOR
// ==========================================================================
function calcularCalor() {
    // Captura de datos obligatoria utilizando .value y convirtiendo a número
    const t0 = parseFloat(document.getElementById('t0').value);
    const ts = parseFloat(document.getElementById('ts').value);
    const k = parseFloat(document.getElementById('k').value);
    const t = parseFloat(document.getElementById('tiempo').value);

    // Aplicación estricta de la ecuación matemática: T = Ts + (T0 - Ts) * e^(-k*t)
    const resultadoExacto = ts + (t0 - ts) * Math.exp(-k * t);
    
    // Redondeo obligatorio al entero más cercano
    const resultadoRedondeado = Math.round(resultadoExacto);

    // Salida dinámica en la pantalla
    document.getElementById('resultado-calor').innerHTML = 
        `Temperatura final calculada: <strong>${resultadoRedondeado}°F</strong>`;
}


// ==========================================================================
// EJERCICIO 2: CALCULADOR DE COMBINACIONES COMPLEJAS
// ==========================================================================

/**
 * Función propia e independiente para calcular el factorial de forma iterativa.
 * Requerimiento: Sin usar librerías externas.
 */
function calcularFactorial(num) {
    if (num === 0 || num === 1) return 1;
    let resultado = 1;
    for (let i = 2; i <= num; i++) {
        resultado *= i;
    }
    return resultado;
}

/**
 * Aplica la ecuación matemática estándar: C(n, r) = n! / (r! * (n - r)!)
 */
function obtenerCombinaciones(n, r) {
    return calcularFactorial(n) / (calcularFactorial(r) * calcularFactorial(n - r));
}

function calcularCombinaciones() {
    // Captura de datos del Grupo 1
    const n1 = parseInt(document.getElementById('n1').value);
    const r1 = parseInt(document.getElementById('r1').value);

    // Captura de datos del Grupo 2
    const n2 = parseInt(document.getElementById('n2').value);
    const r2 = parseInt(document.getElementById('r2').value);

    // Validación obligatoria para evitar errores matemáticos o desbordamientos
    if (r1 > n1 || r2 > n2) {
        document.getElementById('resultado-combinaciones').innerHTML = 
            `<span style="color: #e74c3c;">Error: El número de elementos seleccionados (r) no puede ser mayor que el total (n).</span>`;
        return;
    }

    // Calcular las combinaciones individuales de cada grupo
    const combinacionesGrupo1 = obtenerCombinaciones(n1, r1);
    const combinacionesGrupo2 = obtenerCombinaciones(n2, r2);

    // Producto de ambos grupos para obtener el total general
    const totalCombinaciones = combinacionesGrupo1 * combinacionesGrupo2;

    // Formatear el número con separadores de miles para una presentación prolija
    const numeroFormateado = totalCombinaciones.toLocaleString('es-BO');

    // Salida visual dinámica
    document.getElementById('resultado-combinaciones').innerHTML = 
        `Total de combinaciones del sorteo: <strong>${numeroFormateado}</strong>`;
}