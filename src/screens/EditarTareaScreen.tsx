/**
 * Práctica 23 · Lista de tareas
 * Pantalla para crear o editar una tarea. Si llega el parámetro `id`, edita esa tarea;
 * si no, crea una nueva. Al guardar, actualiza el contexto y vuelve al listado.
 */
import { router, Stack, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { ScrollView, StyleSheet, Text, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import BotonControl from "../components/BotonControl";
import { useTareas } from "../context/TareasContext";

export default function EditarTareaScreen() {
    const { id } = useLocalSearchParams<{ id?: string }>(); // llega como texto, o no llega
    const { tareas, setTareas } = useTareas();

    // Con id: la tarea a editar (el id se convierte a número). Sin id: undefined → tarea nueva
    const tareaEditada = id ? tareas.find((tarea) => tarea.id === Number(id)) : undefined;
    const [texto, setTexto] = useState(tareaEditada?.texto ?? ""); // el campo empieza con el texto actual o vacío

    function guardar() {
        const limpio = texto.trim();
        if (!limpio) return; // no se guardan tareas vacías

        if (tareaEditada) {
            setTareas((actual) =>
                actual.map((tarea) =>
                    tarea.id === tareaEditada.id ? { ...tarea, texto: limpio } : tarea, // solo cambia el texto
                ),
            );
        } else {
            setTareas((actual) => [
                ...actual, // las que ya había
                { id: Date.now(), texto: limpio, completada: false }, // la nueva, al final
            ]);
        }
        router.back(); // vuelve al listado, que ya ve el cambio a través del contexto
    }

    return (
        <SafeAreaView style={styles.pantalla} edges={["bottom", "left", "right"]}>
            {/* Cambia el título de la cabecera desde la propia pantalla */}
            <Stack.Screen options={{ title: tareaEditada ? "Editar tarea" : "Nueva tarea" }} />

            <ScrollView
                contentInsetAdjustmentBehavior="automatic" // como en el listado: no queda debajo de la cabecera en iOS 26
                keyboardShouldPersistTaps="handled" // con el teclado abierto, el botón responde al primer toque
                contentContainerStyle={styles.contenido}
            >
                <Text style={styles.etiqueta}>Descripción</Text>
                <TextInput
                    style={styles.campo}
                    value={texto}
                    onChangeText={setTexto}
                    placeholder="¿Qué tienes que hacer?"
                    autoFocus // abre el teclado al entrar
                    returnKeyType="done"
                    onSubmitEditing={guardar} // la tecla «Hecho» del teclado también guarda
                />
                <BotonControl titulo={tareaEditada ? "Guardar cambios" : "Añadir tarea"} onPress={guardar} />
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    pantalla: {
        flex: 1,
        backgroundColor: "white",
    },
    contenido: {
        alignItems: "center", // centra el botón
        gap: 12,
        padding: 20,
    },
    etiqueta: {
        alignSelf: "stretch",
        fontSize: 16,
        fontWeight: "bold",
    },
    campo: {
        alignSelf: "stretch", // ocupa todo el ancho, aunque el contenido esté centrado
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 8,
        padding: 12,
        fontSize: 16,
    },
});
