// index.js

// NOTA PARA MÍ: Importo la clase 'Calcular' desde mi archivo de lógica (funciones.js)
import { Calcular } from './funciones.js';

// Selecciono los botones y el contenedor del HTML usando sus IDs únicos
const btnGuardar = document.getElementById('guardarBtn');
const btnCalcular = document.getElementById('calcularBtn');
const cajaResultado = document.getElementById('resultado'); 

// Inicializo la variable del objeto como null. Significa que la caja existe pero está vacía por ahora.
let operacionMatematica = null;

// EVENTO 1: Cuando el usuario da click en "Guardar números"
btnGuardar.addEventListener('click', () => {
    // CORRECCIÓN: Leemos directamente los datos que pones en las casillas del HTML usando .value
    // Uso parseFloat para convertir el texto del input a número real. Si está vacío, el || 0 pone un cero por defecto.
    const n1 = parseFloat(document.getElementById('num1').value) || 0;
    const n2 = parseFloat(document.getElementById('num2').value) || 0;
    const n3 = parseFloat(document.getElementById('num3').value) || 0;

    // Creo la instancia de la clase pasándole los 3 números capturados
    operacionMatematica = new Calcular(n1, n2, n3);
    
    // Muestro un mensaje simple en verde dentro de la pantalla para avisar que ya se guardaron
    cajaResultado.innerHTML = "<p style='color: green;'>¡Números guardados exitosamente!</p>";
});

// EVENTO 2: Cuando el usuario da click en "Calcular"
btnCalcular.addEventListener('click', () => {
    // Escudo de seguridad: Si le dan click a calcular antes de guardar, freno el programa con un return
    if (!operacionMatematica) {
        cajaResultado.innerHTML = "<p style='color: red;'>Primero debes guardar los números.</p>";
        return;
    }

    // Ojo: Traigo las listas ordenadas invocando los métodos que creé en funciones.js
    const deMenorAMayor = operacionMatematica.ordenarMenorAMayor();
    const deMayorAMenor = operacionMatematica.ordenarMayorAMenor();
    
    // Extraigo las variables de posición del objeto que me retorna 'obtenerPosiciones'
    const posiciones = operacionMatematica.obtenerPosiciones();

    // NOTA PARA MÍ: Aquí reviso si el método detectó números iguales
    const mensajeIgualdad = operacionMatematica.verificarIguales();
    
    // Creo una variable vacía. Si hay números iguales, la lleno con el diseño de la alerta.
    // Si no hay iguales, se queda vacía "" y no pintará nada en la pantalla (así evito cajas vacías feas).
    let bloqueIgualdad = "";
    
    if (mensajeIgualdad) {
        // Hice una cajita amarilla con CSS inline para que resalte la alerta,
        // aqui la verdad no era necesario pero queria aprender y por eso no me alcazo el tiempo para el doom, todo mal. ;c
        bloqueIgualdad = `<div style="background-color: #fff3cd; color: #856404; padding: 10px; border-radius: 5px; margin-bottom: 15px; font-weight: bold;">${mensajeIgualdad}</div>`;
        
        // El ejercicio me pide obligatoriamente mostrarlo también en la consola
        console.log(`Alerta: ${mensajeIgualdad}`);
    }

    // TRUCO DE ORO PARA EL DOM: Uso las comillas invertivas (Template Literals) para armar el HTML.
    // IMPORTANTE: NO meter comentarios de tipo /* */ dentro de las comillas invertidas porque el navegador
    // los lee como texto plano y los pinta en la pantalla. Los comentarios deben ir afuera.
    // Uso .join(', ') para convertir las listas en texto bonito separado por comas sin los corchetes []
    cajaResultado.innerHTML = `
        <div class="tarjeta-resultado">
            ${bloqueIgualdad}
            <h3>Análisis de Posiciones:</h3>
            <p><strong>Número Mayor:</strong> ${posiciones.mayor}</p>
            <p><strong>Número del Centro:</strong> ${posiciones.centro}</p>
            <p><strong>Número Menor:</strong> ${posiciones.menor}</p>
            <hr style="border: 0; border-top: 1px solid #ccc; margin: 15px 0;">
            <h3>Ordenamientos requeridos:</h3>
            <p><strong>De mayor a menor:</strong> ${deMayorAMenor.join(', ')}</p>
            <p><strong>De menor a mayor:</strong> ${deMenorAMayor.join(', ')}</p>
        </div>
    `;
});

// NOTA: AQUI AL FINAL CON LO DEL DOOM ME TOCO RECURRIR A LA IA, PERO ES PORQUE ES LA PRIMERA VEZ, LAS SIGUIENTES VECES ME GUIO 
// DE ESTE HASTA QUE ME QUEDE GRABADO, Y BUSCAR LO DEL PARSEFLOAT, BUENO ME TOCO INVESTIGAR OTRAS, PERO YA AL FINAL POR FALTA DE
// TIEMPO LE PEDI A LA IA QUE ME AYUDARA CON EL FINAL DEL CODIGO EN EL DOM, NO ENTIENDO MUCHO AUN ESO DEL DOM, Y LUEGO QUE 
// ME COMENTARA EL CODIGO LAS COSAS QUE ME HICIERAN FALTA Y MEJORARA MIS APUNTES PARA QUE ME QUEDE COMO MATERIAL DE ESTUDIO.