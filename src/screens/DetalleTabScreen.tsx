/**
 * Práctica 27 · Tabs combinadas con Stack
 * Pantalla de detalle de una pestaña. Se apila encima de la sección en el Stack
 * de esa pestaña; «Volver» la quita con router.back().
 */
import { router } from "expo-router";
import { StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import BotonControl from "../components/BotonControl";

type Props = {
    seccion: "Inicio" | "Perfil";
};

export default function DetalleTabScreen({ seccion }: Props) {
    return (
        <SafeAreaView style={styles.pantalla} edges={["left", "right"]}>
            <Text style={styles.titulo}>Detalle de {seccion}</Text>
            <Text style={styles.texto}>
                Esta pantalla está encima de la sección {seccion}, solo en esta pestaña. Las demás
                pestañas no han cambiado.
            </Text>
            <BotonControl titulo="Volver" onPress={() => router.back()} />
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
