/**
 * Utilidades de la calculadora (prácticas 10 y 11).
 * Funciones puras: reciben datos y devuelven un resultado, sin estado ni React.
 */
const PRECISION = 12; // cifras significativas que se muestran, como una calculadora real

// Convierte un número a texto eliminando los errores de coma flotante (1.1 / 100 → «0.011»)
export function formatearNumero(valor: number): string {
    return String(Number(valor.toPrecision(PRECISION)));
}
