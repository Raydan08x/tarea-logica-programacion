// funciones.js

export class Calcular {
    constructor(num1, num2, num3) {
        this.num1 = num1;
        this.num2 = num2;
        this.num3 = num3;
    }

    // Método auxiliar para empaquetar los números en un array limpio
    #obtenerArray() {
        return [this.num1, this.num2, this.num3];
    }

    // NUEVO: Método para verificar si hay números iguales
    verificarIguales() {
        // Caso 1: Los tres números son exactamente iguales
        if (this.num1 === this.num2 && this.num2 === this.num3) {
            return "Todos los números ingresados son iguales.";
        }
        // Caso 2: Hay un par de números iguales
        if (this.num1 === this.num2 || this.num1 === this.num3 || this.num2 === this.num3) {
            return "Hay números repetidos en los datos ingresados.";
        }
        // Caso 3: Todos son distintos
        return null; 
    }

    // Ordena de menor a mayor
    ordenarMenorAMayor() {
        return this.#obtenerArray().sort((a, b) => a - b);
    }

    // Ordena de mayor a menor
    ordenarMayorAMenor() {
        return this.#obtenerArray().sort((a, b) => b - a);
    }

    // NUEVO: Método para obtener las posiciones específicas (Mayor, Centro, Menor)
    obtenerPosiciones() {
        // Al ordenar de mayor a menor, el índice 0 es el mayor, el 1 el centro y el 2 el menor
        const ordenados = this.ordenarMayorAMenor();
        return {
            mayor: ordenados[0],
            centro: ordenados[1],
            menor: ordenados[2]
        };
    }
}

// NOTA: AQUI NO COMENTE NADA Y LE PEDI A LA IA QUE EM COMENTE, PORQUE ME GUIE DE LAS TAREAS ANTEROIRES QUE 
// HABIA ENTENDIDO A LA PERFECCION, PERO PARA EL FUTURO Y SE ME OLVIDE LE PEDI A LA IA QUE ME COMENTARA MI CODIGO 
// DE MANERA DE ESTUDIO. ASI QUE ESTA TODO MELO MELO CARAMELO EN ESTA SECCION DE FUNCIONES.