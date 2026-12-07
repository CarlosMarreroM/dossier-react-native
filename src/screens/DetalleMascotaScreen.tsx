/**
 * Práctica 26 · Aplicación de mascotas
 * Ficha de detalle de la ruta dinámica [id]: lee el id de la URL, busca esa mascota
 * en MASCOTAS y la muestra con MascotaDetalle. Si no existe, muestra un aviso.
 */
import { MaterialDesignIcons } from "@react-native-vector-icons/material-design-icons";
import { Stack, useLocalSearchParams } from "expo-router";
import { ScrollView, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import MascotaDetalle from "../components/MascotaDetalle";
import { MASCOTAS } from "../constants/mascotas";
import { COLORES_MASCOTAS } from "../theme/mascotas";

export default function DetalleMascotaScreen() {
    const { id } = useLocalSearchParams<{ id: string }>(); // el [id] del nombre del archivo, como texto
    const mascota = MASCOTAS.find((m) => m.id === Number(id)); // "3" → 3; si no hay ninguna, undefined

    if (!mascota) {
        return (
            <SafeAreaView style={[styles.pantalla, styles.centrado]} edges={["bottom", "left", "right"]}>
                <Stack.Screen options={{ title: "No encontrada" }} />
                <MaterialDesignIcons name="emoticon-sad-outline" size={56} color={COLORES_MASCOTAS.textoSecundario} />
                <Text style={styles.aviso}>No hay ninguna mascota con el id {id}</Text>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.pantalla} edges={["bottom", "left", "right"]}>
            {/* El título de la cabecera es el nombre de la mascota */}
            <Stack.Screen options={{ title: mascota.nombre }} />
            <ScrollView
                contentInsetAdjustmentBehavior="automatic" // iOS 26: no queda debajo de la cabecera de cristal
                contentContainerStyle={styles.contenido}
            >
                <MascotaDetalle mascota={mascota} />
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    pantalla: {
        flex: 1,
        backgroundColor: COLORES_MASCOTAS.fondo,
    },
    centrado: {
        alignItems: "center",
        justifyContent: "center",
        gap: 12,
        padding: 24,
    },
    contenido: {
        padding: 16,
    },
    aviso: {
        fontSize: 17,
        textAlign: "center",
        color: COLORES_MASCOTAS.textoSecundario,
    },
});
