/**
 * Práctica 13 · Introducir el color
 * Como la práctica 12, pero el color se escribe en un diálogo (`DialogoTexto`).
 * Solo cambia el fondo si se acepta un color válido; al cancelar no cambia nada.
 */
import { useState } from "react";
import { processColor, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import BotonControl from "../components/BotonControl";
import DialogoTexto from "../components/DialogoTexto";

export default function IntroducirColorScreen() {
    const [fondo, setFondo] = useState("white"); // color que se ve ahora
    const [visible, setVisible] = useState(false); // ¿está abierto el diálogo?
    const [colorEscrito, setColorEscrito] = useState(""); // lo que hay en el TextInput
    const [error, setError] = useState(""); // aviso si el color no es válido

    function abrirDialogo() {
        setColorEscrito(fondo); // el campo empieza con el color actual
        setError("");
        setVisible(true);
    }

    function escribir(texto: string) {
        setColorEscrito(texto);
        setError(""); // al corregir, el aviso desaparece
    }

    function cancelar() {
        setVisible(false); // no se llama a setFondo: el fondo no cambia
    }

    function aceptar() {
        const color = colorEscrito.trim().toLowerCase(); // " Red " → "red"
        // processColor devuelve null o undefined si React Native no entiende el color
        if (processColor(color) == null) {
            setError(`«${colorEscrito}» no es un color válido`);
            return; // el diálogo sigue abierto para corregirlo
        }
        setFondo(color);
        setVisible(false);
    }

    return (
        <SafeAreaView style={[styles.pantalla, { backgroundColor: fondo }]}>
            <Text style={styles.titulo}>Práctica 13 · Introducir el color</Text>

            <View style={styles.centro}>
                <Text style={styles.info}>Fondo actual: {fondo}</Text>
                <BotonControl titulo="Cambiar de color" onPress={abrirDialogo} />
            </View>

            <DialogoTexto
                visible={visible}
                titulo="Escribe un color"
                valor={colorEscrito}
                onChangeText={escribir}
                onAceptar={aceptar}
                onCancelar={cancelar}
                placeholder="lightblue, #ff8800, rgb(0, 128, 0)…"
                error={error}
            />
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
