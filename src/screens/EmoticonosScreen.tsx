/**
 * Práctica 19 · Insertar emoticonos en el texto
 * Fila de iconos de emociones encima de un TextInput controlado.
 * Al pulsar un icono, su secuencia de texto (`:-)`, `:-(`…) se añade al final del contenido del campo.
 */
import { Ionicons } from "@react-native-vector-icons/ionicons";
import { type ComponentProps, useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type Emoticono = {
    secuencia: string; // lo que se escribe en el campo
    icono: ComponentProps<typeof Ionicons>["name"]; // solo admite nombres que existen en Ionicons
    color: string;
};

const EMOTICONOS: Emoticono[] = [
    { secuencia: ":-)", icono: "happy-outline", color: "#2e9e44" },
    { secuencia: ":-D", icono: "happy", color: "#e0a800" }, // cara rellena para distinguirla de :-)
    { secuencia: ":-(", icono: "sad-outline", color: "#d9452b" },
    { secuencia: "<3", icono: "heart", color: "#e0245e" },
];

export default function EmoticonosScreen() {
    const [texto, setTexto] = useState(""); // campo controlado: los iconos cambian este estado, no el TextInput

    function insertar(secuencia: string) {
        setTexto((actual) => actual + " " + secuencia); // "Hola" + " " + ":-)" → "Hola :-)"
    }

    return (
        <SafeAreaView style={styles.pantalla}>
            <Text style={styles.titulo}>Insertar emoticonos</Text>

            <View style={styles.filaIconos}>
                {EMOTICONOS.map((emoticono) => (
                    <TouchableOpacity
                        key={emoticono.secuencia} // la secuencia no se repite, sirve de clave
                        style={styles.botonIcono}
                        onPress={() => insertar(emoticono.secuencia)} // función flecha: se ejecuta al pulsar, no al pintar
                        activeOpacity={0.6}
                        accessibilityLabel={`Insertar ${emoticono.secuencia}`}
                    >
                        <Ionicons name={emoticono.icono} size={40} color={emoticono.color} />
                        <Text style={styles.secuencia}>{emoticono.secuencia}</Text>
                    </TouchableOpacity>
                ))}
            </View>

            <TextInput
                style={styles.campo}
                value={texto} // siempre muestra el estado, también lo que añaden los iconos
                onChangeText={setTexto} // y lo que escribe el teclado también acaba en el estado
                placeholder="Escribe y pulsa un icono para añadir su emoticono"
                multiline
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    pantalla: {
        flex: 1,
        backgroundColor: "white",
        paddingHorizontal: 20,
    },
    titulo: {
        fontSize: 22,
        fontWeight: "bold",
        textAlign: "center",
        paddingVertical: 12,
    },
    filaIconos: {
        flexDirection: "row", // los iconos en una fila
        justifyContent: "space-around", // reparte el espacio sobrante entre ellos
        marginBottom: 16,
    },
    botonIcono: {
        alignItems: "center", // icono y secuencia centrados uno debajo del otro
        padding: 8,
        borderRadius: 10,
        backgroundColor: "#f4f6fa",
        minWidth: 64,
    },
    secuencia: {
        marginTop: 4,
        fontSize: 14,
        color: "#444",
        fontWeight: "bold",
    },
    campo: {
        minHeight: 120,
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 8,
        padding: 12,
        fontSize: 16,
        textAlignVertical: "top", // en Android el texto empieza arriba, como en iOS
    },
});
