/**
 * Utilidades de la calculadora (prácticas 10 y 11).
 * Funciones puras: reciben datos y devuelven un resultado, sin estado ni React.
 */
import { OPERACIONES } from "../constants/calculadora";
import type { Operacion } from "../constants/calculadora";

const PRECISION = 12; // cifras significativas que se muestran, como una calculadora real

// Convierte un número a texto eliminando los errores de coma flotante (1.1 / 100 → «0.011»)
export function formatearNumero(valor: number): string {
    return String(Number(valor.toPrecision(PRECISION)));
}

// Type guard: si devuelve true, TypeScript sabe que el texto es una Operacion
export function esOperacion(texto: string): texto is Operacion {
    return (OPERACIONES as readonly string[]).includes(texto);
}

// Hace la cuenta sin eval: solo existen estas cuatro operaciones
export function operar(a: number, b: number, operacion: Operacion): number {
    switch (operacion) {
        case "+":
            return a + b;
        case "-":
            return a - b;
        case "x":
            return a * b;
        case "/":
            return a / b; // la división entre 0 se trata en el paso 3d
    }
}

// Cuenta solo los dígitos del texto: «-1234.5» → 5 (el signo y el punto no cuentan)
export function contarDigitos(texto: string): number {
    return texto.replace(/\D/g, "").length;
}