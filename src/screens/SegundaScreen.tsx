/**
 * Práctica 21 · Stack con tres pantallas
 * Segunda pantalla del Stack de stack/p21. Solo informa y permite volver a la primera.
 */
import { router } from "expo-router";
import { StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import BotonControl from "../components/BotonControl";

export default function SegundaScreen() {
    return (
        <SafeAreaView style={styles.pantalla} edges={["bottom", "left", "right"]}>
            <Text style={styles.titulo}>Segunda pantalla</Text>
            <Text style={styles.texto}>A esta pantalla se llega sin parámetros.</Text>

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
        padding: 20,
    },
    titulo: {
        fontSize: 24,
        fontWeight: "bold",
    },
    texto: {
        fontSize: 16,
        color: "#444",
        textAlign: "center",
    },
});
