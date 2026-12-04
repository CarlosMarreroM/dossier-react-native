/**
 * Tema de la calculadora (prácticas 10 y 11).
 * Solo el aspecto: colores, medidas, tipografía y estilo de cada tipo de tecla.
 * Los datos del teclado (FILAS_TECLAS) están en constants/calculadora.
 */
import type { TipoTecla } from "../constants/calculadora";

export const COLORES_CALC = {
    fondo: "#000000",
    texto: "#ffffff",
    textoOscuro: "#000000", // texto sobre teclas claras
    textoSecundario: "#8e8e93", // operación pendiente, encima del resultado
    numero: "#333333", // teclas numéricas
    funcion: "#a5a5a5", // AC, ±, %
    operador: "#ff9f0a", // /, x, -, +, =
} as const;

export const MEDIDAS_CALC = {
    padding: 16, // margen de la pantalla
    gap: 12, // separación entre teclas
    ladoMaximo: 85, // tamaño máximo de una tecla en pantallas grandes
    margenResultado: 16, // espacio entre el resultado y el teclado
} as const;

export const TIPOGRAFIA_CALC = {
    resultado: { fontSize: 80, fontWeight: "300" },
    pendiente: { fontSize: 28, fontWeight: "400", lineHeight: 34 },
    tecla: { fontSize: 32, fontWeight: "500" },
} as const;

type ColoresTecla = { fondo: string; texto: string };

// Cómo se ve cada tipo de tecla: la tecla no decide colores, solo los consulta aquí
export const ESTILO_TECLA: Record<TipoTecla, ColoresTecla> = {
    numero: { fondo: COLORES_CALC.numero, texto: COLORES_CALC.texto },
    funcion: { fondo: COLORES_CALC.funcion, texto: COLORES_CALC.textoOscuro },
    operador: { fondo: COLORES_CALC.operador, texto: COLORES_CALC.texto },
};

// Operador elegido que espera el segundo número: colores invertidos, como en el iPhone
export const ESTILO_OPERADOR_ACTIVO: ColoresTecla = {
    fondo: COLORES_CALC.texto,
    texto: COLORES_CALC.operador,
};
