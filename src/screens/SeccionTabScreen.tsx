/**
 * Práctica 27 · Tabs combinadas con Stack
 * Pantalla principal de una pestaña: icono, nombre de la sección y un botón
 * que abre el detalle dentro del Stack de esa misma pestaña.
 */
import { Ionicons } from "@react-native-vector-icons/ionicons";
import { router } from "expo-router";
import { StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import BotonControl from "../components/BotonControl";

type Props = {
    seccion: "Inicio" | "Perfil";
    icono: "home-outline" | "person-outline";
    rutaDetalle: "/tabs/p27/inicio/detalle" | "/tabs/p27/perfil/detalle"; // el detalle de su propio Stack
};

export default function SeccionTabScreen({ seccion, icono, rutaDetalle }: Props) {
    return (
        // Sin arriba ni abajo: arriba está la cabecera del Stack y abajo la barra de pestañas
        <SafeAreaView style={styles.pantalla} edges={["left", "right"]}>
            <Ionicons name={icono} size={64} color="#2b6cb0" />
            <Text style={styles.titulo}>Sección {seccion}</Text>
            <Text style={styles.texto}>
                Abre el detalle, cambia de pestaña y vuelve: el detalle sigue abierto, porque cada pestaña
                tiene su propio Stack.
            </Text>
            <BotonControl titulo="Ver detalle" onPress={() => router.push(rutaDetalle)} />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    pantalla: {
        flex: 1,
        backgroundColor: "white",
        alignItems: "center",
        justifyContent: "center",
        gap: 16,
        padding: 24,
    },
    titulo: {
        fontSize: 24,
        fontWeight: "bold",
    },
    texto: {
        fontSize: 16,
        textAlign: "center",
        color: "#555",
    },
});
