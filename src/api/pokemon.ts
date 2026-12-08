/**
 * Funciones HTTP de la práctica 28 · Aplicación Pokémon.
 * Piden los datos a PokeAPI con `fetch` y los convierten a nuestros propios tipos,
 * así las pantallas no dependen de cómo responde la API.
 */

const URL_API = "https://pokeapi.co/api/v2";
// La misma dirección que devuelve la API en sprites.front_default: solo cambia el número del final
const URL_SPRITES = "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon";

export const TOTAL_POKEMON = 151; // primera generación: de Bulbasaur (1) a Mew (151)

// Lo que usa la app para una tarjeta del listado
export type PokemonResumen = {
    id: number;
    nombre: string;
    imagen: string;
};

// Lo que responde la API en /pokemon?limit=…: solo los campos que leemos
type RespuestaLista = {
    results: { name: string; url: string }[];
};

// "bulbasaur" → "Bulbasaur"
function capitalizar(texto: string) {
    return texto.charAt(0).toUpperCase() + texto.slice(1);
}

// La lista no trae el id: va dentro de la url. ".../pokemon/25/" → [..., "pokemon", "25", ""] → 25
function idDesdeUrl(url: string) {
    return Number(url.split("/").at(-2)); // el penúltimo trozo, porque la url acaba en "/"
}

export async function obtenerListaPokemon(): Promise<PokemonResumen[]> {
    const respuesta = await fetch(`${URL_API}/pokemon?limit=${TOTAL_POKEMON}`); // una sola petición para los 151
    if (!respuesta.ok) throw new Error(`Error ${respuesta.status} al pedir la lista`); // fetch no lanza error con un 404 o un 500
    const datos: RespuestaLista = await respuesta.json(); // el texto JSON pasa a objeto

    // De { name, url } a { id, nombre, imagen }
    return datos.results.map((pokemon) => {
        const id = idDesdeUrl(pokemon.url);
        return {
            id,
            nombre: capitalizar(pokemon.name),
            imagen: `${URL_SPRITES}/${id}.png`,
        };
    });
}
