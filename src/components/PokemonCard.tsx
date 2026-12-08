/**
 * Componente PokemonCard (práctica 28).
 * Tarjeta pulsable de la cuadrícula del listado: número de la Pokédex, imagen y nombre.
 * Props: `pokemon`, con su número, nombre e imagen, y `onPress`, qué hacer al pulsarla.
 */
import { Image, StyleSheet, Text, TouchableOpacity } from "react-native";
import type { PokemonResumen } from "../api/pokemon";
import { COLORES_POKEMON } from "../theme/pokemon";

const TAMANO_IMAGEN = 96; // el tamaño real del sprite: así no se ve borroso

type Props = {
    pokemon: PokemonResumen;
    onPress: () => void; // la tarjeta no sabe adónde va: lo decide la pantalla
};

export default function PokemonCard({ pokemon, onPress }: Props) {
    return (
        <TouchableOpacity style={styles.tarjeta} onPress={onPress}>
            <Text style={styles.numero}>N.º {pokemon.numero}</Text>
            <Image source={{ uri: pokemon.imagen }} style={styles.imagen} />
            <Text style={styles.nombre} numberOfLines={1}>
                {pokemon.nombre}
            </Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    tarjeta: {
        alignItems: "center",
        paddingVertical: 12,
        paddingHorizontal: 8,
        borderRadius: 16,
        backgroundColor: COLORES_POKEMON.tarjeta,
    },
    numero: {
        fontSize: 14,
        fontWeight: "bold",
        color: COLORES_POKEMON.textoSecundario,
    },
    imagen: {
        width: TAMANO_IMAGEN, // una imagen remota necesita tamaño: si no, mide 0 × 0
        height: TAMANO_IMAGEN,
    },
    nombre: {
        fontSize: 18,
        fontWeight: "bold",
        color: COLORES_POKEMON.texto,
    },
});
