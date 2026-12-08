/**
 * Textos de la práctica 28 · Aplicación Pokémon.
 * La API da los tipos y las estadísticas en inglés: aquí está su nombre en español.
 * Los colores de cada tipo están en theme/pokemon.ts.
 */

export const NOMBRES_TIPO: Record<string, string> = {
    normal: "Normal",
    fire: "Fuego",
    water: "Agua",
    grass: "Planta",
    electric: "Eléctrico",
    ice: "Hielo",
    fighting: "Lucha",
    poison: "Veneno",
    ground: "Tierra",
    flying: "Volador",
    psychic: "Psíquico",
    bug: "Bicho",
    rock: "Roca",
    ghost: "Fantasma",
    dragon: "Dragón",
    dark: "Siniestro",
    steel: "Acero",
    fairy: "Hada",
};

export const NOMBRES_ESTADISTICA: Record<string, string> = {
    hp: "PS",
    attack: "Ataque",
    defense: "Defensa",
    "special-attack": "At. esp.",
    "special-defense": "Def. esp.",
    speed: "Velocidad",
};

export const ESTADISTICA_MAXIMA = 255; // el valor base más alto posible: la barra llena
