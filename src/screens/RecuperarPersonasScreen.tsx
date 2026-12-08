/**
 * Práctica 33 · Recuperar personas
 * Amplía la práctica 32: además de guardar personas en SQLite, lee todas las filas con
 * `getAllAsync` y las muestra en una FlatList. La lista se vuelve a cargar tras cada inserción.
 */
import { useEffect, useState } from "react";
import { FlatList, Keyboard, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import BotonControl from "../components/BotonControl";
import { insertarPersona, obtenerPersonas, prepararTablaPersonas, type Persona } from "../db/personas";

export default function RecuperarPersonasScreen() {
    const [nombre, setNombre] = useState("");
    const [personas, setPersonas] = useState<Persona[] | null>(null); // null hasta la primera lectura
    const [mensaje, setMensaje] = useState("");

    // Función de actualización: pide a la base todas las filas y las guarda en el estado
    async function cargarPersonas() {
        setPersonas(await obtenerPersonas());
    }

    // Al entrar: crear la tabla si no existe y cargar lo que ya hay guardado
    useEffect(() => {
        prepararTablaPersonas()
            .then(obtenerPersonas)
            .then(setPersonas)
            .catch(() => setMensaje("No se ha podido leer la base de datos."));
    }, []);

    async function guardar() {
        Keyboard.dismiss();
        const limpio = nombre.trim();
        if (limpio === "") {
            setMensaje("Escribe un nombre.");
            return;
        }

        try {
            const id = await insertarPersona(limpio);
            await cargarPersonas(); // la lista sale de la base, no de añadir a mano al array
            setNombre("");
            setMensaje(`Guardada «${limpio}» con id ${id}.`);
        } catch {
            setMensaje("No se ha podido guardar la persona.");
        }
    }

    return (
        <SafeAreaView style={styles.pantalla}>
            <Text style={styles.titulo}>Práctica 33 · Recuperar personas</Text>

            <View style={styles.formulario}>
                <Text style={styles.etiqueta}>Nombre</Text>
                <TextInput
                    style={styles.campo}
                    value={nombre}
                    onChangeText={setNombre}
                    placeholder="Alicia"
                    returnKeyType="done"
                    onSubmitEditing={guardar}
                />
                {personas !== null && <BotonControl titulo="Guardar" onPress={guardar} />}
            </View>

            {mensaje !== "" && <Text style={styles.mensaje}>{mensaje}</Text>}

            {personas === null ? (
                <Text style={styles.info}>Cargando personas…</Text>
            ) : (
                <FlatList
                    style={styles.lista} // flex: 1 → ocupa el resto de la pantalla y hace scroll
                    data={personas}
                    keyExtractor={(item) => String(item.id)} // el id de la base es único
                    ListHeaderComponent={<Text style={styles.cabeceraLista}>Personas guardadas ({personas.length})</Text>}
                    ListEmptyComponent={<Text style={styles.vacio}>Todavía no hay personas guardadas.</Text>}
                    renderItem={({ item }) => (
                        <View style={styles.fila}>
                            <Text style={styles.id}>#{item.id}</Text>
                            <Text style={styles.nombre}>{item.nombre}</Text>
                        </View>
                    )}
                />
            )}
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
    formulario: {
        gap: 10,
        marginTop: 24,
        alignItems: "flex-start",
    },
    etiqueta: {
        fontSize: 16,
        fontWeight: "bold",
    },
    campo: {
        alignSelf: "stretch",
        borderWidth: 1,
        borderColor: "#999",
        borderRadius: 8,
        padding: 10,
        fontSize: 16,
    },
    mensaje: {
        fontSize: 16,
        marginTop: 12,
        color: "#333",
    },
    info: {
        fontSize: 16,
        marginTop: 24,
    },
    lista: {
        flex: 1,
        marginTop: 20,
    },
    cabeceraLista: {
        fontSize: 18,
        fontWeight: "bold",
        marginBottom: 8,
    },
    vacio: {
        fontSize: 16,
        color: "#555",
    },
    fila: {
        flexDirection: "row",
        gap: 12,
        paddingVertical: 10,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: "#ccc",
    },
    id: {
        width: 40, // ancho fijo: los nombres quedan alineados aunque el id tenga 1 o 3 cifras
        fontSize: 16,
        color: "#555",
        fontVariant: ["tabular-nums"],
    },
    nombre: {
        flex: 1,
        fontSize: 16,
    },
});
