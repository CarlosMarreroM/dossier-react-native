/**
 * Práctica 17 · Tarjetas para calcular el IMC
 * Pantalla contenedora de las tarjetas `CardPersona`.
 * Paso 1: una sola tarjeta fija para ver el diseño y comprobar que avisa al padre al pulsar «Eliminar».
 */
import { Alert, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import CardPersona from "../components/CardPersona";

export default function TarjetasImcScreen() {
    // el hijo llama a esta función con su id; de momento solo lo enseñamos
    function eliminar(id: number) {
        Alert.alert("Eliminar", `La tarjeta ${id} pide que la borren`);
    }

    return (
        <SafeAreaView style={styles.pantalla}>
            <Text style={styles.titulo}>Práctica 17 · Tarjetas IMC</Text>
            <CardPersona
                id={1}
                onEliminar={eliminar} // se pasa la función, no se ejecuta
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    pantalla: {
        flex: 1,
        padding: 20,
        gap: 16,
        backgroundColor: "white",
    },
    titulo: {
        fontSize: 20,
        textAlign: "center",
    },
});
