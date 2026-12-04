/**
 * Constantes de la calculadora (prácticas 10 y 11).
 * Tipos de tecla y distribución del teclado; el aspecto de cada tipo está en theme/calculadora.
 */
export type TipoTecla = "numero" | "funcion" | "operador";

export type Tecla = {
    texto: string;
    tipo: TipoTecla;
    ancha?: boolean; // ocupa el sitio de dos teclas (el 0)
};

// Cada array interior es una fila del teclado, de arriba abajo, como en la figura
export const FILAS_TECLAS: Tecla[][] = [
    [
        { texto: "AC", tipo: "funcion" },
        { texto: "±", tipo: "funcion" },
        { texto: "%", tipo: "funcion" },
        { texto: "/", tipo: "operador" },
    ],
    [
        { texto: "7", tipo: "numero" },
        { texto: "8", tipo: "numero" },
        { texto: "9", tipo: "numero" },
        { texto: "x", tipo: "operador" },
    ],
    [
        { texto: "4", tipo: "numero" },
        { texto: "5", tipo: "numero" },
        { texto: "6", tipo: "numero" },
        { texto: "-", tipo: "operador" },
    ],
    [
        { texto: "1", tipo: "numero" },
        { texto: "2", tipo: "numero" },
        { texto: "3", tipo: "numero" },
        { texto: "+", tipo: "operador" },
    ],
    [
        { texto: "0", tipo: "numero", ancha: true },
        { texto: ".", tipo: "numero" },
        { texto: "=", tipo: "operador" },
    ],
];

// Operadores del teclado; el tipo se obtiene de la lista 
export const OPERACIONES = ["+", "-", "x", "/"] as const;
export type Operacion = (typeof OPERACIONES)[number]; // "+" | "-" | "x" | "/"

// Texto que se muestra al dividir entre 0, en lugar de Infinity o NaN
export const TEXTO_ERROR = "Error";

// Máximo de dígitos que se pueden escribir en un número, como la calculadora del iPhone
export const MAX_DIGITOS = 9;