/**
 * Práctica 18 · Diario de emociones
 * Pantalla con un campo de texto, un botón «Añadir» y una lista donde se mostrarán las entradas del diario.
 * Paso 1: solo la interfaz; el botón todavía no guarda nada.
 */
import { Ionicons } from "@react-native-vector-icons/ionicons"; // carga dinámica de la fuente: funciona en Expo Go
import { useState } from "react";
import { FlatList, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import BotonControl from "../components/BotonControl";

export default function DiarioEmocionesScreen() {
    const [texto, setTexto] = useState(""); // campo controlado: lo que se ve en el TextInput sale de aquí

    function anadir() {
        // paso 2: crear la entrada con su fecha y guardarla en el array de estado
    }

    return (
        <SafeAreaView style={styles.pantalla}>
            <View style={styles.cabecera}>
                <Ionicons name="book-outline" size={28} color="#1e6fd9" />
                <Text style={styles.titulo}>Diario de emociones</Text>
            </View>

            <View style={styles.formulario}>
                <TextInput
                    style={styles.campo}
                    value={texto}
                    onChangeText={setTexto}
                    placeholder="¿Cómo te sientes? Prueba con :-) o :-("
                    multiline // la entrada puede ocupar varias líneas
                />
                <BotonControl titulo="Añadir" onPress={anadir} />
            </View>

            <FlatList
                data={[]} // paso 2: aquí irá el array de entradas
                renderItem={() => null}
                ListEmptyComponent={
                    <Text style={styles.vacio}>Aún no hay entradas en el diario</Text> // solo si data está vacío
                }
                contentContainerStyle={styles.lista}
                keyboardShouldPersistTaps="handled" // con el teclado abierto, el toque llega a la lista a la primera
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    pantalla: {
        flex: 1,
        backgroundColor: "white",
    },
    cabecera: {
        flexDirection: "row", // icono y título en la misma fila
        justifyContent: "center",
        alignItems: "center",
        gap: 8,
        paddingVertical: 12,
    },
    titulo: {
        fontSize: 22,
        fontWeight: "bold",
    },
    formulario: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
        paddingHorizontal: 20,
        paddingBottom: 12,
    },
    campo: {
        flex: 1, // ocupa todo el ancho que deja libre el botón
        minHeight: 44,
        maxHeight: 120, // si el texto es largo, crece hasta aquí y luego hace scroll por dentro
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 8,
        paddingHorizontal: 12,
        paddingVertical: 10,
        fontSize: 16,
    },
    lista: {
        paddingHorizontal: 20,
        paddingBottom: 20,
    },
    vacio: {
        textAlign: "center",
        color: "#666",
        marginTop: 40,
    },
});
