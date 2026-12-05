/**
 * Práctica 12 · Color aleatorio con confirmación
 * Al pulsar «Cambiar de color» se elige un color al azar de una lista y una alerta
 * pregunta si aplicarlo. Solo cambia el fondo si se pulsa «Aceptar».
 */
import { useState } from "react";
import { Alert, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import BotonControl from "../components/BotonControl";

// Nombres de color CSS: React Native los entiende igual que un código como "#add8e6"
const COLORES = [
    "white",
    "lightblue",
    "lightgreen",
    "khaki",
    "lightpink",
    "lavender",
    "peachpuff",
];

export default function ColorAleatorioScreen() {
    const [fondo, setFondo] = useState("white"); // color que se ve ahora

    function cambiarColor() {
        let propuesto: string;
        do {
            propuesto = COLORES[Math.floor(Math.random() * COLORES.length)];
        } while (propuesto === fondo); // no propone el color que ya está puesto

        Alert.alert("Cambiar color", `¿Aplicar el fondo «${propuesto}»?`, [
            { text: "Cancelar" }, // sin onPress: el estado no cambia
            { text: "Aceptar", onPress: () => setFondo(propuesto) }, // solo aquí cambia
        ]);
    }

    return (
        <SafeAreaView style={[styles.pantalla, { backgroundColor: fondo }]}>
            <Text style={styles.titulo}>Práctica 12 · Color aleatorio</Text>

            <View style={styles.centro}>
                <Text style={styles.info}>Fondo actual: {fondo}</Text>
                <BotonControl titulo="Cambiar de color" onPress={cambiarColor} />
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    pantalla: {
        flex: 1,
        padding: 20,
    },
    titulo: {
        fontSize: 20,
        textAlign: "center",
    },
    centro: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        gap: 16,
    },
    info: {
        fontSize: 18,
        fontWeight: "bold",
    },
});
