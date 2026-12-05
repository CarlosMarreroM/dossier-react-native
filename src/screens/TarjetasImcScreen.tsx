/**
 * Práctica 17 · Tarjetas para calcular el IMC
 * Pantalla contenedora: guarda solo un array de ids y pinta una `CardPersona` por cada uno en una FlatList.
 * El botón flotante «+» añade una tarjeta con un id nuevo y cada tarjeta pide al padre que la elimine con `onEliminar`.
 */
import { useRef, useState } from "react";
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import CardPersona from "../components/CardPersona";

// hueco entre tarjetas (fuera del componente para no crearlo de nuevo en cada render)
function Separador() {
    return <View style={styles.separador} />;
}

export default function TarjetasImcScreen() {
    const [ids, setIds] = useState<number[]>([]); // el padre solo sabe QUÉ tarjetas hay, no sus datos
    const siguienteId = useRef(1); // contador que sobrevive a los renders sin provocar uno nuevo

    function anadir() {
        const nuevo = siguienteId.current; // 1, 2, 3… nunca se repite aunque se borren tarjetas
        siguienteId.current += 1;
        setIds((actual) => [...actual, nuevo]); // copia del array con el id nuevo al final
    }

    // la llama cada tarjeta con su propio id
    function eliminar(id: number) {
        setIds((actual) => actual.filter((x) => x !== id)); // se queda con todos menos ese
    }

    return (
        <SafeAreaView style={styles.pantalla}>
            <View style={styles.contenido}>
                <Text style={styles.titulo}>Tarjetas IMC</Text>

                <FlatList
                    data={ids}
                    keyExtractor={(id) => String(id)} // clave estable: el id, no la posición
                    renderItem={({ item }) => <CardPersona id={item} onEliminar={eliminar} />}
                    ItemSeparatorComponent={Separador}
                    ListEmptyComponent={
                        <Text style={styles.vacio}>Pulsa «+» para añadir una persona</Text> // solo si ids está vacío
                    }
                    contentContainerStyle={styles.lista}
                    keyboardShouldPersistTaps="handled" // con el teclado abierto, el toque llega al botón a la primera
                />

                <TouchableOpacity
                    style={styles.botonFlotante}
                    onPress={anadir}
                    activeOpacity={0.7}
                    accessibilityLabel="Añadir persona" // lo que lee el lector de pantalla en vez de «+»
                >
                    <Text style={styles.botonFlotanteTexto}>+</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    pantalla: {
        flex: 1,
        backgroundColor: "white",
    },
    contenido: {
        flex: 1, // el botón flotante se coloca respecto a esta caja, ya dentro de la zona segura
    },
    titulo: {
        fontSize: 22,
        fontWeight: "bold",
        textAlign: "center",
        paddingVertical: 12,
    },
    lista: {
        paddingHorizontal: 20,
        paddingBottom: 100, // hueco final para que el botón flotante no tape la última tarjeta
    },
    botonFlotante: {
        position: "absolute", // sale del flujo normal y flota encima de la lista
        right: 24,
        bottom: 24,
        width: 60,
        height: 60,
        borderRadius: 30, // la mitad del lado → círculo
        backgroundColor: "#1e6fd9",
        justifyContent: "center",
        alignItems: "center",
        boxShadow: "0 3px 6px rgba(0, 0, 0, 0.3)", // sombra igual en Android y en iOS
    },
    botonFlotanteTexto: {
        color: "white",
        fontSize: 32,
        lineHeight: 36,
    },
    separador: {
        height: 16,
    },
    vacio: {
        textAlign: "center",
        color: "#666",
        marginTop: 40,
    },
});
