/**
 * Componente MascotaCard (práctica 26).
 * Tarjeta de una fila del listado de mascotas: foto redonda, nombre, raza y edad.
 * Props: `mascota`, el objeto con todos sus datos.
 */
import { Image, StyleSheet, Text, View } from "react-native";
import { COLORES_MASCOTAS, type Mascota } from "../constants/mascotas";

const TAMANO_FOTO = 64;

type Props = {
    mascota: Mascota;
};

export default function MascotaCard({ mascota }: Props) {
    const textoEdad = mascota.edad === 1 ? "1 año" : `${mascota.edad} años`; // singular o plural

    return (
        <View style={styles.tarjeta}>
            <Image source={{ uri: mascota.foto }} style={styles.foto} />
            <View style={styles.datos}>
                <Text style={styles.nombre}>{mascota.nombre}</Text>
                <Text style={styles.detalle}>
                    {mascota.raza} · {textoEdad}
                </Text>
            </View>
        </View>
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
        flex: 1, // ocupa el resto de la fila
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
