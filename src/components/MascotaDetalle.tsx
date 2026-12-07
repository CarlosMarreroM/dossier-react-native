/**
 * Componente MascotaDetalle (práctica 26).
 * Ficha completa de una mascota: foto grande, nombre, una tarjeta con sus datos
 * (especie, raza, edad y sexo, cada uno con su icono) y la descripción.
 * Props: `mascota`, el objeto con todos sus datos.
 */
import { MaterialDesignIcons } from "@react-native-vector-icons/material-design-icons";
import { Image, StyleSheet, Text, View } from "react-native";
import { textoEdad, type Mascota } from "../constants/mascotas";
import { COLORES_MASCOTAS } from "../theme/mascotas";

type Props = {
    mascota: Mascota;
};

export default function MascotaDetalle({ mascota }: Props) {
    const esGato = mascota.especie === "gato";

    // Una fila de la tarjeta por dato, como en AboutScreen
    const datos = [
        { icono: esGato ? "cat" : "dog", etiqueta: "Especie", valor: esGato ? "Gato" : "Perro" },
        { icono: "paw", etiqueta: "Raza", valor: mascota.raza },
        { icono: "cake-variant", etiqueta: "Edad", valor: textoEdad(mascota.edad) },
        {
            icono: mascota.sexo === "Macho" ? "gender-male" : "gender-female",
            etiqueta: "Sexo",
            valor: mascota.sexo,
        },
    ] as const; // as const: TypeScript comprueba que los nombres de los iconos existen

    return (
        <View style={styles.contenedor}>
            <Image source={{ uri: mascota.foto }} style={styles.foto} />
            <Text style={styles.nombre}>{mascota.nombre}</Text>

            <View style={styles.tarjeta}>
                {datos.map((dato) => (
                    <View key={dato.etiqueta} style={styles.fila}>
                        <MaterialDesignIcons name={dato.icono} size={24} color={COLORES_MASCOTAS.principal} />
                        <Text style={styles.etiqueta}>{dato.etiqueta}</Text>
                        <Text style={styles.valor}>{dato.valor}</Text>
                    </View>
                ))}
            </View>

            <Text style={styles.descripcion}>{mascota.descripcion}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    contenedor: {
        gap: 16,
    },
    foto: {
        width: "100%", // todo el ancho disponible
        aspectRatio: 4 / 3, // el alto se calcula a partir del ancho: la foto no se deforma
        borderRadius: 16,
    },
    nombre: {
        fontSize: 28,
        fontWeight: "bold",
        textAlign: "center",
        color: COLORES_MASCOTAS.texto,
    },
    tarjeta: {
        gap: 14,
        padding: 16,
        borderRadius: 12,
        backgroundColor: COLORES_MASCOTAS.tarjeta,
    },
    fila: {
        flexDirection: "row", // icono, etiqueta y valor en la misma línea
        alignItems: "center",
        gap: 12,
    },
    etiqueta: {
        flex: 1, // empuja el valor al borde derecho
        fontSize: 16,
        color: COLORES_MASCOTAS.textoSecundario,
    },
    valor: {
        fontSize: 16,
        fontWeight: "600",
        color: COLORES_MASCOTAS.texto,
    },
    descripcion: {
        fontSize: 16,
        lineHeight: 24,
        color: COLORES_MASCOTAS.texto,
    },
});
