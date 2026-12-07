/**
 * Práctica 23 · Lista de tareas (ampliado en las prácticas 24 y 25)
 * Listado con FlatList de las tareas guardadas en el contexto. Las completadas
 * se muestran tachadas y con un icono distinto. Al tocar el icono se marca o desmarca
 * la tarea, y la papelera la elimina tras pedir confirmación. Tocar el texto abre la edición,
 * y el botón de abajo abre la pantalla para crear una tarea nueva. Sin tareas, muestra un aviso.
 * P24: prop opcional `rutaEditar` para reutilizar la pantalla dentro del Drawer (por defecto, la de la 23).
 * P25: `rutaEditar` admite también la ruta de edición del Drawer de la práctica 25.
 */
import { Ionicons } from "@react-native-vector-icons/ionicons";
import { router } from "expo-router";
import { Alert, FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import BotonControl from "../components/BotonControl";
import { useTareas, type Tarea } from "../context/TareasContext";

type Props = {
    rutaEditar?: "/stack/p23/editar" | "/drawer/p24/editar" | "/drawer/p25/editar"; // solo rutas de edición que existen
};

export default function ListaTareasScreen({ rutaEditar = "/stack/p23/editar" }: Props) {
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

    function confirmarEliminar(tarea: Tarea) {
        Alert.alert("Eliminar tarea", `¿Eliminar «${tarea.texto}»?`, [
            { text: "Cancelar", style: "cancel" }, // sin onPress: no pasa nada
            { text: "Eliminar", style: "destructive", onPress: () => eliminar(tarea.id) }, // en rojo; solo aquí se borra
        ]);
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
                        <TouchableOpacity
                            style={styles.zonaTexto}
                            onPress={() =>
                                router.push({
                                    pathname: rutaEditar,
                                    params: { id: String(item.id) }, // los parámetros viajan como texto
                                })
                            }
                        >
                            <Text
                                style={[
                                    styles.texto,
                                    item.completada && styles.textoCompletado, // false no aplica nada
                                ]}
                            >
                                {item.texto}
                            </Text>
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => confirmarEliminar(item)} hitSlop={8}>
                            <Ionicons name="trash-outline" size={24} color="#d64545" />
                        </TouchableOpacity>
                    </View>
                )}
                ItemSeparatorComponent={() => <View style={styles.separador} />}
                ListEmptyComponent={
                    // Solo se pinta cuando data está vacío
                    <View style={styles.vacia}>
                        <Ionicons name="checkmark-done-outline" size={48} color="#bbb" />
                        <Text style={styles.textoVacia}>No hay tareas</Text>
                    </View>
                }
                contentContainerStyle={styles.contenidoLista}
            />
            <View style={styles.pie}>
                {/* Sin params: la pantalla de edición entiende que es una tarea nueva */}
                <BotonControl titulo="Añadir tarea" onPress={() => router.push(rutaEditar)} />
            </View>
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
    zonaTexto: {
        flex: 1, // ocupa el hueco entre el icono y la papelera: toda esa zona abre la edición
    },
    texto: {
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
    contenidoLista: {
        flexGrow: 1, // el contenido ocupa toda la lista, para poder centrar el aviso de lista vacía
    },
    vacia: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center", // aviso en el centro del hueco
        gap: 8,
    },
    textoVacia: {
        fontSize: 17,
        color: "#999",
    },
    pie: {
        alignItems: "center", // botón centrado, debajo de la lista
        paddingVertical: 12,
        borderTopWidth: 1,
        borderTopColor: "#e5e5e5",
    },
});
