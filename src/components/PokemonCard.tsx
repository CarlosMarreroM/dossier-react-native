/**
 * Componente PokemonCard (práctica 28).
 * Tarjeta de la cuadrícula del listado: número de la Pokédex, imagen y nombre.
 * Props: `pokemon`, con su id, nombre e imagen.
 */
import { Image, StyleSheet, Text, View } from "react-native";
import type { PokemonResumen } from "../api/pokemon";
import { COLORES_POKEMON } from "../theme/pokemon";

const TAMANO_IMAGEN = 96; // el tamaño real del sprite: así no se ve borroso

type Props = {
    pokemon: PokemonResumen;
};

export default function PokemonCard({ pokemon }: Props) {
    return (
        <View style={styles.tarjeta}>
            {/* 1 → "001": rellena con ceros por la izquierda hasta 3 cifras */}
            <Text style={styles.numero}>N.º {String(pokemon.id).padStart(3, "0")}</Text>
            <Image source={{ uri: pokemon.imagen }} style={styles.imagen} />
            <Text style={styles.nombre} numberOfLines={1}>
                {pokemon.nombre}
            </Text>
        </View>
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
