import * as importedOnes from "./the imported ones.js";



//----------------------------------------------------------------------------------

const ActSelected = document.getElementById("actividades");
const btnStart = document.getElementById("btnStart");
const ResultadosDiv = document.getElementById("resultados");

//----------------------------------------------------------------------------------

ResultadosDiv.innerHTML = ""; //limpia la pantalla al cambiar de Actividad.

//----------------------------------------------------------------------------------

function startActv() {
    const Act = ActSelected.value;


    switch (Act) {
        case "clear":
            ResultadosDiv.innerHTML = "<p>Por favor, selecciona una actividad.</p>";
            break;
        case "Exam":
            importedOnes.examen.generarFormulario();
            break;
        // case "Exam2":
        //     importedOnes.examenV2.generarFormulario();
        //     break;
        case "Vect":
            importedOnes.vectores.cargarPagina();
            break;      

        case "Act 6":
            importedOnes.actv6.cargarActv6();
            break;
        case "Act 7":
            importedOnes.actv7.cargarActv7();
            break;
        case "Act 8":
            importedOnes.actv8.cargarActv8();
            break;
        case "Act 9":
            importedOnes.actv9.cargarActv9();
            break;
        case "Act 10":
            importedOnes.actv10.cargarActv10();
            break;

        default:
            ResultadosDiv.innerHTML = "<p>Actividad no disponible aún.</p>";
    }

}

//-----------------------------------------------------------------------------------

btnStart.addEventListener('click', startActv);

//-----------------------------------------------------------------------------------
