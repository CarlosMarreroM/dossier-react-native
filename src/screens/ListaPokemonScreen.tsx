/**
 * Práctica 28 · Aplicación Pokémon
 * Cuadrícula con los 151 Pokémon de la primera generación, pedidos a PokeAPI al abrir la pantalla.
 * Mientras llega la respuesta muestra una rueda de carga; si falla, un error con botón para reintentar,
 * y si la lista llega vacía, un aviso. Al pulsar una tarjeta, abre su ficha en /stack/p28/[id].
 */
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { FlatList, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { obtenerListaPokemon, type PokemonResumen } from "../api/pokemon";
import EstadoPeticion from "../components/EstadoPeticion";
import PokemonCard from "../components/PokemonCard";
import { COLORES_POKEMON } from "../theme/pokemon";

export default function ListaPokemonScreen() {
    // Los tres estados de una petición: cargando, error o datos
    const [pokemons, setPokemons] = useState<PokemonResumen[]>([]);
    const [cargando, setCargando] = useState(true); // true desde el principio: la petición sale nada más abrir
    const [error, setError] = useState(false);
    const [intento, setIntento] = useState(0); // cada reintento lo sube en 1 y eso repite la petición

    // Se ejecuta al abrir la pantalla y cada vez que cambia `intento`
    useEffect(() => {
        // Los estados cambian en los callbacks, cuando llega la respuesta: la app no se bloquea esperando
        obtenerListaPokemon()
            .then((lista) => setPokemons(lista))
            .catch(() => setError(true)) // sin conexión, o la API respondió con un error
            .finally(() => setCargando(false)); // tanto si ha ido bien como si no
    }, [intento]);

    function reintentar() {
        setCargando(true); // vuelve la rueda
        setError(false); // se borra el error anterior
        setIntento((n) => n + 1); // 0 → 1: el efecto se vuelve a ejecutar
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
    } else {
        contenido = (
            <FlatList
                data={pokemons}
                numColumns={2} // cuadrícula de dos columnas
                contentInsetAdjustmentBehavior="automatic" // iOS 26: deja el hueco de la cabecera de cristal
                keyExtractor={(item) => String(item.id)}
                renderItem={({ item }) => (
                    // Cada celda mide la mitad exacta: así el 151 (impar) no se estira a todo el ancho
                    <View style={styles.celda}>
                        <PokemonCard
                            pokemon={item}
                            onPress={() =>
                                router.push({
                                    pathname: "/stack/p28/[id]", // la ruta dinámica, tal como se llama el archivo
                                    params: { id: String(item.id) }, // rellena el [id]: /stack/p28/25
                                })
                            }
                        />
                    </View>
                )}
                ListEmptyComponent={<EstadoPeticion tipo="vacio" mensaje="No hay Pokémon que mostrar." />}
                contentContainerStyle={styles.contenidoLista}
            />
        );
    }

    return (
        // Sin el borde de arriba: ese hueco ya lo ocupa la cabecera del Stack
        <SafeAreaView style={styles.pantalla} edges={["bottom", "left", "right"]}>
            {contenido}
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    pantalla: {
        flex: 1,
        backgroundColor: COLORES_POKEMON.fondo,
    },
    contenidoLista: {
        flexGrow: 1, // si la lista está vacía, el aviso puede centrarse en toda la pantalla
        padding: 6,
    },
    celda: {
        width: "50%", // dos por fila
        padding: 6, // 6 + 6 = 12 de separación entre tarjetas
    },
});
