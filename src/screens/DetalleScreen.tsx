/**
 * Práctica 20 · Primer Stack
 * Segunda pantalla del Stack de stack/p20. El botón «Volver» quita esta pantalla
 * de la pila con router.back() y deja otra vez a la vista HomeScreen.
 */
import { router } from "expo-router";
import { StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import BotonControl from "../components/BotonControl";

export default function DetalleScreen() {
    return (
        <SafeAreaView style={styles.pantalla} edges={["bottom", "left", "right"]}>
            <Text style={styles.titulo}>Detalle</Text>
            <Text style={styles.texto}>
                Esta pantalla está encima de HomeScreen. Vuelve con el botón, con la flecha de la
                cabecera o con el gesto de atrás del sistema.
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
