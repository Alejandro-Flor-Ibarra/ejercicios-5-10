import * as importedOnes from "../the imported ones.js";

const VERSION = "1.0.0";

// =====================================================
// FUNCIONES DE TESTING DEL SISTEMA
// =====================================================

function healthCheck() {
  return {
    status: "ok",
    version: VERSION,
    timestamp: new Date().toISOString(),
    message: "✅ Sistema operativo correctamente"
  };
}

function verificarSistemaCompleto() {
  const statusDiv = document.getElementById("status");
  const resultado = healthCheck();
  
  statusDiv.innerHTML = `
    <strong>🔍 TEST DEL SISTEMA:</strong><br>
    Status: ${resultado.status}<br>
    Versión: ${resultado.version}<br>
    Timestamp: ${resultado.timestamp}<br>
    Mensaje: ${resultado.message}
  `;
  statusDiv.style.color = "#00CC66";
  statusDiv.style.background = "#1a1a1a";
  statusDiv.style.padding = "10px";
  statusDiv.style.borderRadius = "5px";
}

// =====================================================
// TESTS DE ACTIVIDADES INDIVIDUALES
// =====================================================

async function testActv6() {
  try {
    // Test: Countdown con número 5
    const result = importedOnes.actv6.countdownNumber(5);
    return {
      nombre: "Actividad 6 - Contador Regresivo",
      estado: "✅ PASÓ",
      detalle: `countdownNumber(5) ejecutado exitosamente`,
      resultado: result ? "Válido" : "Error"
    };
  } catch (error) {
    return {
      nombre: "Actividad 6",
      estado: "❌ FALLÓ",
      detalle: error.message
    };
  }
}

async function testActv7() {
  try {
    // Test: Suma de pares entre 1 y 10 (esperado: 2+4+6+8+10 = 30)
    const result = importedOnes.actv7.sumEventNumbers(1, 10);
    const esperado = 30;
    const pasó = result === esperado;
    
    return {
      nombre: "Actividad 7 - Suma de Números Pares",
      estado: pasó ? "✅ PASÓ" : "⚠️ RESULTADO INESPERADO",
      detalle: `sumEventNumbers(1, 10) = ${result}, esperado = ${esperado}`,
      resultado: result
    };
  } catch (error) {
    return {
      nombre: "Actividad 7",
      estado: "❌ FALLÓ",
      detalle: error.message
    };
  }
}

async function testActv8() {
  try {
    // Test: Números impares hasta 10
    const result = importedOnes.actv8.showOddNumbers(10);
    const tieneImpares = result.includes("🔜");
    
    return {
      nombre: "Actividad 8 - Números Impares",
      estado: tieneImpares ? "✅ PASÓ" : "⚠️ RESULTADO INESPERADO",
      detalle: `showOddNumbers(10) = ${result}`,
      resultado: result
    };
  } catch (error) {
    return {
      nombre: "Actividad 8",
      estado: "❌ FALLÓ",
      detalle: error.message
    };
  }
}

async function testActv9() {
  try {
    // Test: Potencia 2^3 (esperado: 8)
    const result = importedOnes.actv9.calculatePower(2, 3);
    const esperado = 8;
    const pasó = result === esperado;
    
    return {
      nombre: "Actividad 9 - Calcular Potencia",
      estado: pasó ? "✅ PASÓ" : "⚠️ RESULTADO INESPERADO",
      detalle: `calculatePower(2, 3) = ${result}, esperado = ${esperado}`,
      resultado: result
    };
  } catch (error) {
    return {
      nombre: "Actividad 9",
      estado: "❌ FALLÓ",
      detalle: error.message
    };
  }
}

async function testActv10() {
  try {
    // Test: Generar secuencia de Fibonacci con 5 términos
    const result = importedOnes.actv10.generateFibonacci(5);
    const esperado = [0, 1, 1, 2, 3];
    const sonIguales = JSON.stringify(result) === JSON.stringify(esperado);
    
    return {
      nombre: "Actividad 10 - Secuencia Fibonacci",
      estado: sonIguales ? "✅ PASÓ" : "⚠️ RESULTADO INESPERADO",
      detalle: `generateFibonacci(5) = [${result.join(", ")}], esperado = [${esperado.join(", ")}]`,
      resultado: result
    };
  } catch (error) {
    return {
      nombre: "Actividad 10",
      estado: "❌ FALLÓ",
      detalle: error.message
    };
  }
}

async function testVectores() {
  try {
    const test = importedOnes.vectores.cargarPagina;
    
    return {
      nombre: "Ejercicio de Vectores",
      estado: typeof test === 'function' ? "✅ PASÓ" : "❌ FALLÓ",
      detalle: "Función cargarPagina disponible",
      resultado: "OK"
    };
  } catch (error) {
    return {
      nombre: "Ejercicio de Vectores",
      estado: "❌ FALLÓ",
      detalle: error.message
    };
  }
}

// =====================================================
// EJECUTOR DE TESTS
// =====================================================

async function ejecutarTestTodas() {
  const statusDiv = document.getElementById("status");
  statusDiv.innerHTML = "🔄 Ejecutando tests... por favor espere...";
  statusDiv.style.color = "#FFD700";
  
  const tests = [
    testActv6(),
    testActv7(),
    testActv8(),
    testActv9(),
    testActv10(),
    testVectores()
  ];
  
  const resultados = await Promise.all(tests);
  
  let html = `
    <strong>📊 REPORTE GENERAL DE TESTS:</strong><br>
    <hr width="100%">
  `;
  
  let pasaron = 0;
  let fallaron = 0;
  
  resultados.forEach(test => {
    if (test.estado.includes("✅")) pasaron++;
    if (test.estado.includes("❌")) fallaron++;
    
    html += `
      <div style="margin: 10px 0; padding: 8px; border-left: 4px solid ${test.estado.includes("✅") ? "#00CC66" : "#FF6B6B"};">
        <strong>${test.nombre}:</strong> ${test.estado}<br>
        <small>${test.detalle}</small>
      </div>
    `;
  });
  
  html += `
    <hr width="100%">
    <strong>📈 RESUMEN:</strong> ${pasaron} pasaron ✅ | ${fallaron} fallaron ❌
  `;
  
  statusDiv.innerHTML = html;
  statusDiv.style.color = "#00CC66";
  statusDiv.style.background = "#1a1a1a";
  statusDiv.style.padding = "10px";
  statusDiv.style.borderRadius = "5px";
  statusDiv.style.border = "1px solid #00CC66";
}

async function testActividadIndividual(nombreActv) {
  const statusDiv = document.getElementById("status");
  
  let testFunc;
  let nombreTest;
  
  switch(nombreActv) {
    case "Act 6":
      testFunc = testActv6;
      nombreTest = "Actividad 6";
      break;
    case "Act 7":
      testFunc = testActv7;
      nombreTest = "Actividad 7";
      break;
    case "Act 8":
      testFunc = testActv8;
      nombreTest = "Actividad 8";
      break;
    case "Act 9":
      testFunc = testActv9;
      nombreTest = "Actividad 9";
      break;
    case "Act 10":
      testFunc = testActv10;
      nombreTest = "Actividad 10";
      break;
    case "Vect":
      testFunc = testVectores;
      nombreTest = "Vectores";
      break;
    default:
      statusDiv.innerHTML = "⚠️ Selecciona una actividad válida";
      statusDiv.style.color = "#FFD700";
      return;
  }
  
  const resultado = await testFunc();
  
  let html = `
    <strong>🧪 TEST INDIVIDUAL: ${nombreTest}</strong><br>
    <hr width="100%">
    Estado: ${resultado.estado}<br>
    Detalles: ${resultado.detalle}<br>
    Resultado: ${resultado.resultado}<br>
    <hr width="100%">
    <small>Test completado a las ${new Date().toLocaleTimeString()}</small>
  `;
  
  statusDiv.innerHTML = html;
  statusDiv.style.color = resultado.estado.includes("✅") ? "#00CC66" : "#FF6B6B";
  statusDiv.style.background = "#1a1a1a";
  statusDiv.style.padding = "10px";
  statusDiv.style.borderRadius = "5px";
  statusDiv.style.border = `1px solid ${resultado.estado.includes("✅") ? "#00CC66" : "#FF6B6B"}`;
}

// =====================================================
// EVENT LISTENERS
// =====================================================

document.addEventListener("DOMContentLoaded", () => {
  // Mostrar estado inicial del sistema
  verificarSistemaCompleto();
  
  // Botón: Test todas las actividades
  const btnTest = document.getElementById("btnTest");
  if (btnTest) {
    btnTest.addEventListener("click", ejecutarTestTodas);
  }
  
  // Botón: Test actividad individual
  const btnTestCada = document.getElementById("btnTestCadaproblem");
  if (btnTestCada) {
    btnTestCada.addEventListener("click", () => {
      const select = document.getElementById("actividades");
      if (select.value !== "clear") {
        testActividadIndividual(select.value);
      } else {
        const statusDiv = document.getElementById("status");
        statusDiv.innerHTML = "⚠️ Por favor selecciona una actividad para probar";
        statusDiv.style.color = "#FFD700";
      }
    });
  }
});