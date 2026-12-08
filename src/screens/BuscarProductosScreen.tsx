/**
 * Práctica 34 · Tienda de productos (pestaña Lista)
 * Consulta de los productos guardados con filtros por nombre, precio mínimo y máximo, y orden por nombre.
 */
import { StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function BuscarProductosScreen() {
    return (
        <SafeAreaView style={styles.pantalla} edges={["left", "right"]}>
            <Text style={styles.texto}>Aquí irá la lista de productos (pasos 3 y 4).</Text>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    pantalla: {
        flex: 1,
        backgroundColor: "white",
        alignItems: "center",
        justifyContent: "center",
        padding: 20,
    },
    texto: {
        fontSize: 16,
        color: "#555",
    },
});
