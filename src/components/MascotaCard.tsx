/**
 * Componente MascotaCard (práctica 26).
 * Tarjeta pulsable de una fila del listado de mascotas: foto redonda, nombre, raza y edad.
 * Props: `mascota`, el objeto con todos sus datos, y `onPress`, qué hacer al pulsarla.
 */
import { MaterialDesignIcons } from "@react-native-vector-icons/material-design-icons";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { textoEdad, type Mascota } from "../constants/mascotas";
import { COLORES_MASCOTAS } from "../theme/mascotas";

const TAMANO_FOTO = 64;

type Props = {
    mascota: Mascota;
    onPress: () => void; // la tarjeta no sabe adónde va: lo decide la pantalla
};

export default function MascotaCard({ mascota, onPress }: Props) {
    return (
        <TouchableOpacity style={styles.tarjeta} onPress={onPress}>
            <Image source={{ uri: mascota.foto }} style={styles.foto} />
            <View style={styles.datos}>
                <Text style={styles.nombre}>{mascota.nombre}</Text>
                <Text style={styles.detalle}>
                    {mascota.raza} · {textoEdad(mascota.edad)}
                </Text>
            </View>
            {/* Flecha a la derecha: indica que la tarjeta abre algo */}
            <MaterialDesignIcons name="chevron-right" size={28} color={COLORES_MASCOTAS.textoSecundario} />
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    tarjeta: {
        flexDirection: "row", // foto a la izquierda, datos a la derecha
        alignItems: "center",
        gap: 14,
        padding: 12,
        borderRadius: 12,
        backgroundColor: COLORES_MASCOTAS.tarjeta,
    },
    foto: {
        width: TAMANO_FOTO, // una imagen remota necesita tamaño: si no, mide 0 × 0
        height: TAMANO_FOTO,
        borderRadius: TAMANO_FOTO / 2, // la mitad del lado: círculo
    },
    datos: {
        flex: 1, // ocupa el hueco entre la foto y la flecha
        gap: 2,
    },
    nombre: {
        fontSize: 18,
        fontWeight: "bold",
        color: COLORES_MASCOTAS.texto,
    },
    detalle: {
        fontSize: 15,
        color: COLORES_MASCOTAS.textoSecundario,
    },
});
