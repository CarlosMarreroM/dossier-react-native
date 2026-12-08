/**
 * Práctica 28 · Aplicación Pokémon
 * Ficha de detalle de la ruta dinámica [id]: lee el id de la URL y pide ese Pokémon a PokeAPI.
 * Muestra la rueda mientras carga, un error con botón para reintentar si falla la conexión,
 * un aviso si no existe ningún Pokémon con ese número y, si todo va bien, su ficha.
 */
import { Stack, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { obtenerPokemon, type PokemonDetalle } from "../api/pokemon";
import EstadoPeticion from "../components/EstadoPeticion";
import FichaPokemon from "../components/FichaPokemon";
import { COLORES_POKEMON } from "../theme/pokemon";

export default function DetallePokemonScreen() {
    const { id } = useLocalSearchParams<{ id: string }>(); // el [id] del nombre del archivo, como texto
    const [pokemon, setPokemon] = useState<PokemonDetalle | null>(null); // null: todavía no hay datos, o no existe
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(false);
    const [intento, setIntento] = useState(0);

    // Se ejecuta al abrir la ficha y al reintentar. `id` va en la lista porque el efecto lo usa
    useEffect(() => {
        obtenerPokemon(id)
            .then((datos) => setPokemon(datos))
            .catch(() => setError(true))
            .finally(() => setCargando(false));
    }, [id, intento]);

    function reintentar() {
        setCargando(true);
        setError(false);
        setIntento((n) => n + 1);
    }

    let contenido;
    if (cargando) {
        contenido = <EstadoPeticion tipo="cargando" mensaje="Cargando Pokémon…" />;
    } else if (error) {
        contenido = (
            <EstadoPeticion
                tipo="error"
                mensaje="No se pudo conectar con PokeAPI. Comprueba la conexión."
                onReintentar={reintentar}
            />
        );
    } else if (!pokemon) {
        // La API respondió 404: no es un fallo de conexión, así que no tiene sentido reintentar
        contenido = <EstadoPeticion tipo="vacio" mensaje={`No existe ningún Pokémon con el número ${id}.`} />;
    } else {
        contenido = (
            <ScrollView
                contentInsetAdjustmentBehavior="automatic" // iOS 26: no queda debajo de la cabecera de cristal
                contentContainerStyle={styles.contenido}
            >
                <FichaPokemon pokemon={pokemon} />
            </ScrollView>
        );
    }

    return (
        <SafeAreaView style={styles.pantalla} edges={["bottom", "left", "right"]}>
            {/* Mientras carga, el título del _layout («Pokémon»); después, su nombre */}
            <Stack.Screen options={{ title: pokemon?.nombre ?? "Pokémon" }} />
            {contenido}
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    pantalla: {
        flex: 1,
        backgroundColor: COLORES_POKEMON.fondo,
    },
    contenido: {
        padding: 16,
    },
});
