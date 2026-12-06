/**
 * Práctica 23 · Lista de tareas
 * Listado con FlatList de las tareas guardadas en el contexto. Las completadas
 * se muestran tachadas y con un icono distinto. Al tocar el icono se marca o desmarca
 * la tarea, y la papelera la elimina.
 */
import { Ionicons } from "@react-native-vector-icons/ionicons";
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTareas } from "../context/TareasContext";

export default function ListaTareasScreen() {
    const { tareas, setTareas } = useTareas(); // lee las tareas del proveedor del _layout

    function alternarCompletada(id: number) {
        setTareas((actual) =>
            actual.map((tarea) =>
                tarea.id === id
                    ? { ...tarea, completada: !tarea.completada } // copia nueva con el valor contrario
                    : tarea, // las demás, tal cual
            ),
        );
    }

    function eliminar(id: number) {
        setTareas((actual) => actual.filter((tarea) => tarea.id !== id)); // se queda con todas menos esa
    }

    return (
        // Sin el borde de arriba: ese hueco ya lo ocupa la cabecera del Stack
        <SafeAreaView style={styles.pantalla} edges={["bottom", "left", "right"]}>
            <FlatList
                data={tareas}
                contentInsetAdjustmentBehavior="automatic" // iOS 26: deja el hueco de la cabecera de cristal (Android lo ignora)
                keyExtractor={(item) => String(item.id)} // la clave tiene que ser texto
                renderItem={({ item }) => (
                    <View style={styles.fila}>
                        <TouchableOpacity onPress={() => alternarCompletada(item.id)} hitSlop={8}>
                            <Ionicons
                                name={item.completada ? "checkmark-circle" : "ellipse-outline"} // icono según el estado
                                size={28}
                                color={item.completada ? "#2e9d4f" : "#888"}
                            />
                        </TouchableOpacity>
                        <Text
                            style={[
                                styles.texto,
                                item.completada && styles.textoCompletado, // false no aplica nada
                            ]}
                        >
                            {item.texto}
                        </Text>
                        <TouchableOpacity onPress={() => eliminar(item.id)} hitSlop={8}>
                            <Ionicons name="trash-outline" size={24} color="#d64545" />
                        </TouchableOpacity>
                    </View>
                )}
                ItemSeparatorComponent={() => <View style={styles.separador} />}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    pantalla: {
        flex: 1,
        backgroundColor: "white",
    },
    fila: {
        flexDirection: "row", // icono y texto en la misma línea
        alignItems: "center",
        gap: 12,
        paddingVertical: 14,
        paddingHorizontal: 20,
    },
    texto: {
        flex: 1, // ocupa el hueco entre el icono y la papelera, que queda a la derecha
        fontSize: 17,
    },
    textoCompletado: {
        textDecorationLine: "line-through", // tachado
        color: "#999",
    },
    separador: {
        height: 1,
        backgroundColor: "#e5e5e5",
        marginLeft: 60, // la línea empieza a la altura del texto, no del icono
    },
});
