/**
 * Práctica 22 · Personalizar la cabecera
 * Primera pantalla del Stack de stack/p22, con mi nombre como título de la cabecera.
 * El botón abre la segunda pantalla.
 */
import { router } from "expo-router";
import { StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import BotonControl from "../components/BotonControl";

export default function CabeceraInicioScreen() {
    return (
        // Sin el borde de arriba: ese hueco ya lo ocupa la cabecera del Stack
        <SafeAreaView style={styles.pantalla} edges={["bottom", "left", "right"]}>
            <Text style={styles.titulo}>Cabecera personalizada</Text>
            <Text style={styles.texto}>
                El color, el título y la flecha de volver se configuran en el _layout.tsx del Stack, no aquí.
            </Text>

            <BotonControl titulo="Ir a la segunda" onPress={() => router.push("/stack/p22/segunda")} />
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
