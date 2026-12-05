/**
 * Práctica 20 · Primer Stack
 * Primera pantalla del Stack de stack/p20. El botón abre la pantalla de detalle,
 * que se coloca encima de esta en la pila.
 */
import { Link } from "expo-router";
import { StyleSheet, Text, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
    return (
        // Sin el borde de arriba: ese hueco ya lo ocupa la cabecera del Stack
        <SafeAreaView style={styles.pantalla} edges={["bottom", "left", "right"]}>
            <Text style={styles.titulo}>HomeScreen</Text>
            <Text style={styles.texto}>Esta es la primera pantalla de la pila.</Text>

            {/* asChild: el Link no pinta su propio texto, le pasa la navegación al botón de dentro */}
            <Link href="/stack/p20/detalle" asChild>
                <TouchableOpacity style={styles.boton} activeOpacity={0.6}>
                    <Text style={styles.textoBoton}>Ir a detalle</Text>
                </TouchableOpacity>
            </Link>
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
    boton: {
        backgroundColor: "#222", // mismo aspecto que BotonControl
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderRadius: 8,
    },
    textoBoton: {
        color: "white",
        fontSize: 14,
        fontWeight: "bold",
    },
});
