/**
 * Ruta de la práctica 24 · Drawer con tareas y «About» (provisional).
 * Solo sirve para probar el Drawer: en el paso 2 se sustituye por el Stack de tareas.
 */
import { StyleSheet, Text, View } from "react-native";

export default function TareasProvisional() {
    return (
        <View style={styles.pantalla}>
            <Text style={styles.texto}>Aquí irá el Stack de tareas</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    pantalla: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "white",
    },
    texto: {
        fontSize: 17,
        color: "#999",
    },
});
