/**
 * Tema de la práctica 28 · Aplicación Pokémon.
 * Colores compartidos por el Stack, las tarjetas, los mensajes de estado y las pantallas,
 * y el color de cada tipo para las etiquetas y la ficha.
 */

export const COLORES_POKEMON = {
    principal: "#cc0000", // rojo Pokédex: cabecera y rueda de carga
    fondo: "#f2f3f5", // fondo de las pantallas, como en la captura de referencia
    tarjeta: "#ffffff",
    texto: "#222222",
    textoSecundario: "#777777", // número de la Pokédex y mensajes
    barraVacia: "#e5e5e5", // fondo de las barras de estadísticas
    variocolor: "#d4a017", // dorado del botón variocolor activado
} as const;

// Las claves son las de la API, como en NOMBRES_TIPO
export const COLORES_TIPO: Record<string, string> = {
    normal: "#a8a878",
    fire: "#f08030",
    water: "#6890f0",
    grass: "#78c850",
    electric: "#e5b800",
    ice: "#68c8c8",
    fighting: "#c03028",
    poison: "#a040a0",
    ground: "#d0a850",
    flying: "#a890f0",
    psychic: "#f85888",
    bug: "#a8b820",
    rock: "#b8a038",
    ghost: "#705898",
    dragon: "#7038f8",
    dark: "#705848",
    steel: "#a8a8c0",
    fairy: "#ee99ac",
};
