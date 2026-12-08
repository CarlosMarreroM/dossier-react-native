/**
 * Funciones HTTP de la práctica 28 · Aplicación Pokémon.
 * Piden los datos a PokeAPI con `fetch` y los convierten a nuestros propios tipos,
 * así las pantallas no dependen de cómo responde la API.
 * La ficha incluye también la ilustración variocolor (shiny), si la API la tiene.
 */

const URL_API = "https://pokeapi.co/api/v2";
// La misma dirección que devuelve la API en sprites.front_default: solo cambia el número del final
const URL_SPRITES = "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon";

export const TOTAL_POKEMON = 151; // primera generación: de Bulbasaur (1) a Mew (151)

// ---------- Tipos que usa la app ----------

// Una tarjeta del listado
export type PokemonResumen = {
    id: number;
    numero: string; // "001": listo para mostrar
    nombre: string;
    imagen: string;
};

// La ficha de detalle
export type PokemonDetalle = {
    id: number;
    numero: string;
    nombre: string;
    categoria: string; // "Pokémon Semilla"
    descripcion: string;
    tipos: string[]; // claves en inglés ("grass", "poison"): con ellas se buscan el nombre y el color
    altura: number; // en metros
    peso: number; // en kilos
    estadisticas: { clave: string; valor: number }[]; // clave en inglés ("attack"), valor base
    imagen: string; // ilustración oficial, 475 × 475
    imagenVariocolor: string | null; // la misma en variocolor; null si la API no la tiene
};

// ---------- Lo que responde la API (solo los campos que leemos) ----------

type RespuestaLista = {
    results: { name: string; url: string }[];
};

type RespuestaPokemon = {
    id: number;
    name: string;
    height: number; // en decímetros
    weight: number; // en hectogramos
    types: { type: { name: string } }[];
    stats: { base_stat: number; stat: { name: string } }[];
    // El nombre lleva guion: va entre comillas
    sprites: { other: { "official-artwork": { front_default: string; front_shiny: string | null } } };
};

type RespuestaEspecie = {
    genera: { genus: string; language: { name: string } }[];
    flavor_text_entries: { flavor_text: string; language: { name: string } }[];
};

// ---------- Funciones auxiliares ----------

// "bulbasaur" → "Bulbasaur"
function capitalizar(texto: string) {
    return texto.charAt(0).toUpperCase() + texto.slice(1);
}

// 1 → "001": rellena con ceros por la izquierda hasta 3 cifras
function numeroPokedex(id: number) {
    return String(id).padStart(3, "0");
}

// La lista no trae el id: va dentro de la url. ".../pokemon/25/" → [..., "pokemon", "25", ""] → 25
function idDesdeUrl(url: string) {
    return Number(url.split("/").at(-2)); // el penúltimo trozo, porque la url acaba en "/"
}

// Hace la petición y devuelve el JSON. <T> es el tipo de respuesta que esperamos: lo indica quien la llama
async function pedirJson<T>(url: string): Promise<T | null> {
    const respuesta = await fetch(url);
    if (respuesta.status === 404) return null; // no existe: la API responde bien, pero no hay resultado
    if (!respuesta.ok) throw new Error(`Error ${respuesta.status} en ${url}`); // fetch no lanza error con un 500
    return respuesta.json(); // el texto JSON pasa a objeto
}

// ---------- Funciones que usan las pantallas ----------

export async function obtenerListaPokemon(): Promise<PokemonResumen[]> {
    const datos = await pedirJson<RespuestaLista>(`${URL_API}/pokemon?limit=${TOTAL_POKEMON}`); // una sola petición para los 151
    if (!datos) return []; // sin resultados: la pantalla mostrará el aviso de lista vacía

    // De { name, url } a { id, numero, nombre, imagen }
    return datos.results.map((pokemon) => {
        const id = idDesdeUrl(pokemon.url);
        return {
            id,
            numero: numeroPokedex(id),
            nombre: capitalizar(pokemon.name),
            imagen: `${URL_SPRITES}/${id}.png`,
        };
    });
}

// Devuelve null si no existe ningún Pokémon con ese id
export async function obtenerPokemon(id: string): Promise<PokemonDetalle | null> {
    // Las dos peticiones salen a la vez y se espera a que terminen ambas
    const [pokemon, especie] = await Promise.all([
        pedirJson<RespuestaPokemon>(`${URL_API}/pokemon/${id}`), // tipos, medidas, estadísticas e imagen
        pedirJson<RespuestaEspecie>(`${URL_API}/pokemon-species/${id}`), // categoría y descripción en español
    ]);
    if (!pokemon || !especie) return null;

    const categoria = especie.genera.find((g) => g.language.name === "es");
    // Hay una descripción por cada juego: la última en español es la más reciente y mejor escrita
    const descripcion = especie.flavor_text_entries.filter((f) => f.language.name === "es").at(-1);

    return {
        id: pokemon.id,
        numero: numeroPokedex(pokemon.id),
        nombre: capitalizar(pokemon.name),
        categoria: categoria?.genus ?? "", // ?. y ??: si no hay versión en español, texto vacío
        descripcion: descripcion?.flavor_text.replace(/\s+/g, " ") ?? "", // quita saltos de línea raros que trae el texto
        tipos: pokemon.types.map((t) => t.type.name),
        altura: pokemon.height / 10, // 7 dm → 0.7 m
        peso: pokemon.weight / 10, // 69 hg → 6.9 kg
        estadisticas: pokemon.stats.map((s) => ({ clave: s.stat.name, valor: s.base_stat })),
        imagen: pokemon.sprites.other["official-artwork"].front_default,
        imagenVariocolor: pokemon.sprites.other["official-artwork"].front_shiny,
    };
}
