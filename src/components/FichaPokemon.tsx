/**
 * Componente FichaPokemon (práctica 28).
 * Ficha completa de un Pokémon: ilustración sobre el color de su tipo, número, nombre,
 * categoría, etiquetas de tipo, altura y peso, descripción y estadísticas base con barras.
 * Un botón en la esquina de la ilustración cambia entre la versión normal y la variocolor.
 * Props: `pokemon`, con todos los datos ya convertidos por api/pokemon.ts.
 */
import { MaterialDesignIcons } from "@react-native-vector-icons/material-design-icons";
import { useState } from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import type { PokemonDetalle } from "../api/pokemon";
import { ESTADISTICA_MAXIMA, NOMBRES_ESTADISTICA, NOMBRES_TIPO } from "../constants/pokemon";
import { COLORES_POKEMON, COLORES_TIPO } from "../theme/pokemon";

const TAMANO_IMAGEN = 220;

type Props = {
    pokemon: PokemonDetalle;
};

export default function FichaPokemon({ pokemon }: Props) {
    const [variocolor, setVariocolor] = useState(false); // empieza en la versión normal
    const colorPrincipal = COLORES_TIPO[pokemon.tipos[0]]; // el del primer tipo tiñe el fondo y las barras
    // Solo se usa la variocolor si está activada y la API la tiene
    const imagen = variocolor && pokemon.imagenVariocolor ? pokemon.imagenVariocolor : pokemon.imagen;

    return (
        <View style={styles.contenedor}>
            {/* "33" al final del color = transparencia del 20 % (0x33 = 51 de 255) */}
            <View style={[styles.fondoImagen, { backgroundColor: `${colorPrincipal}33` }]}>
                <Image source={{ uri: imagen }} style={styles.imagen} />

                {/* Si la API no tiene la variocolor, no hay botón */}
                {pokemon.imagenVariocolor && (
                    <TouchableOpacity
                        style={[styles.botonVariocolor, variocolor && styles.botonVariocolorActivo]}
                        onPress={() => setVariocolor((actual) => !actual)} // true ↔ false
                    >
                        <MaterialDesignIcons
                            name="creation" // destellos, como en los juegos
                            size={18}
                            color={variocolor ? "white" : COLORES_POKEMON.texto}
                        />
                        <Text style={[styles.textoVariocolor, variocolor && styles.textoVariocolorActivo]}>
                            Variocolor
                        </Text>
                    </TouchableOpacity>
                )}
            </View>

            <View style={styles.cabecera}>
                <Text style={styles.numero}>N.º {pokemon.numero}</Text>
                <Text style={styles.nombre}>{pokemon.nombre}</Text>
                {pokemon.categoria !== "" && <Text style={styles.categoria}>{pokemon.categoria}</Text>}
            </View>

            {/* Una etiqueta por tipo, con su color */}
            <View style={styles.tipos}>
                {pokemon.tipos.map((tipo) => (
                    <Text key={tipo} style={[styles.tipo, { backgroundColor: COLORES_TIPO[tipo] }]}>
                        {NOMBRES_TIPO[tipo] ?? tipo}
                    </Text>
                ))}
            </View>

            <View style={styles.medidas}>
                <View style={styles.medida}>
                    <Text style={styles.valorMedida}>{pokemon.altura} m</Text>
                    <Text style={styles.etiquetaMedida}>Altura</Text>
                </View>
                <View style={styles.medida}>
                    <Text style={styles.valorMedida}>{pokemon.peso} kg</Text>
                    <Text style={styles.etiquetaMedida}>Peso</Text>
                </View>
            </View>

            {pokemon.descripcion !== "" && <Text style={styles.descripcion}>{pokemon.descripcion}</Text>}

            <View style={styles.tarjeta}>
                <Text style={styles.subtitulo}>Estadísticas base</Text>
                {pokemon.estadisticas.map((estadistica) => (
                    <View key={estadistica.clave} style={styles.fila}>
                        <Text style={styles.etiquetaEstadistica}>
                            {NOMBRES_ESTADISTICA[estadistica.clave] ?? estadistica.clave}
                        </Text>
                        <Text style={styles.valorEstadistica}>{estadistica.valor}</Text>
                        <View style={styles.barra}>
                            {/* 49 de 255 → 19 % del ancho de la barra */}
                            <View
                                style={[
                                    styles.relleno,
                                    {
                                        width: `${(estadistica.valor / ESTADISTICA_MAXIMA) * 100}%`,
                                        backgroundColor: colorPrincipal,
                                    },
                                ]}
                            />
                        </View>
                    </View>
                ))}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    contenedor: {
        gap: 16,
    },
    fondoImagen: {
        alignItems: "center",
        paddingVertical: 16,
        borderRadius: 24,
    },
    imagen: {
        width: TAMANO_IMAGEN,
        height: TAMANO_IMAGEN,
    },
    botonVariocolor: {
        position: "absolute", // fuera del flujo: flota en la esquina sin mover la imagen
        top: 12,
        right: 12,
        flexDirection: "row", // icono y texto en línea
        alignItems: "center",
        gap: 4,
        paddingVertical: 6,
        paddingHorizontal: 10,
        borderRadius: 999,
        backgroundColor: COLORES_POKEMON.tarjeta,
    },
    botonVariocolorActivo: {
        backgroundColor: COLORES_POKEMON.variocolor, // dorado mientras se ve la variocolor
    },
    textoVariocolor: {
        fontSize: 14,
        fontWeight: "600",
        color: COLORES_POKEMON.texto,
    },
    textoVariocolorActivo: {
        color: "white",
    },
    cabecera: {
        alignItems: "center",
        gap: 2,
    },
    numero: {
        fontSize: 16,
        fontWeight: "bold",
        color: COLORES_POKEMON.textoSecundario,
    },
    nombre: {
        fontSize: 30,
        fontWeight: "bold",
        color: COLORES_POKEMON.texto,
    },
    categoria: {
        fontSize: 16,
        color: COLORES_POKEMON.textoSecundario,
    },
    tipos: {
        flexDirection: "row",
        justifyContent: "center",
        gap: 8,
    },
    tipo: {
        paddingVertical: 6,
        paddingHorizontal: 16,
        borderRadius: 999, // más que la mitad del alto: bordes totalmente redondos
        overflow: "hidden", // iOS: sin esto, el fondo de un Text no respeta el borderRadius
        fontSize: 16,
        fontWeight: "600",
        color: "white",
    },
    medidas: {
        flexDirection: "row", // altura y peso lado a lado
        paddingVertical: 12,
        borderRadius: 12,
        backgroundColor: COLORES_POKEMON.tarjeta,
    },
    medida: {
        flex: 1, // cada una, la mitad del ancho
        alignItems: "center",
    },
    valorMedida: {
        fontSize: 20,
        fontWeight: "bold",
        color: COLORES_POKEMON.texto,
    },
    etiquetaMedida: {
        fontSize: 14,
        color: COLORES_POKEMON.textoSecundario,
    },
    descripcion: {
        fontSize: 16,
        lineHeight: 24,
        color: COLORES_POKEMON.texto,
    },
    tarjeta: {
        gap: 10,
        padding: 16,
        borderRadius: 12,
        backgroundColor: COLORES_POKEMON.tarjeta,
    },
    subtitulo: {
        fontSize: 18,
        fontWeight: "bold",
        color: COLORES_POKEMON.texto,
    },
    fila: {
        flexDirection: "row", // nombre, valor y barra en la misma línea
        alignItems: "center",
        gap: 10,
    },
    etiquetaEstadistica: {
        width: 80, // ancho fijo: así todas las barras empiezan a la misma altura
        fontSize: 15,
        color: COLORES_POKEMON.textoSecundario,
    },
    valorEstadistica: {
        width: 32,
        textAlign: "right",
        fontSize: 15,
        fontWeight: "600",
        color: COLORES_POKEMON.texto,
    },
    barra: {
        flex: 1, // ocupa el resto de la fila
        height: 8,
        borderRadius: 4,
        backgroundColor: COLORES_POKEMON.barraVacia,
        overflow: "hidden", // el relleno no se sale de las esquinas redondeadas
    },
    relleno: {
        height: "100%",
        borderRadius: 4,
    },
});
