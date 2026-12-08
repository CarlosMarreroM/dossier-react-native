/**
 * Práctica 35 · Crear categorías (pestaña Categorías)
 * Guarda categorías en la tabla `categorias` y las lista justo debajo, leídas de la base.
 * Si el nombre ya existe, el UNIQUE de la tabla lo rechaza y se avisa.
 */
import { useEffect, useState } from "react";
import { FlatList, Keyboard, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import BotonControl from "../components/BotonControl";
import { insertarCategoria, obtenerCategorias, prepararTablaCategorias, type Categoria } from "../db/categorias";

export default function CategoriasScreen() {
    const [nombre, setNombre] = useState("");
    const [categorias, setCategorias] = useState<Categoria[] | null>(null); // null hasta la primera lectura
    const [mensaje, setMensaje] = useState("");

    // Función de actualización: pide a la base todas las categorías y las guarda en el estado
    async function cargarCategorias() {
        setCategorias(await obtenerCategorias());
    }

    // Al entrar: crear la tabla si no existe y cargar las que ya hay
    useEffect(() => {
        prepararTablaCategorias()
            .then(obtenerCategorias)
            .then(setCategorias)
            .catch(() => setMensaje("No se ha podido leer la base de datos."));
    }, []);

    async function guardar() {
        Keyboard.dismiss();
        const limpio = nombre.trim();
        if (limpio === "") {
            setMensaje("Escribe el nombre de la categoría.");
            return;
        }

        try {
            const id = await insertarCategoria(limpio);
            await cargarCategorias(); // la lista sale de la base: así se comprueba que se recupera
            setNombre("");
            setMensaje(`Guardada «${limpio}» con id ${id}.`);
        } catch (error) {
            // Mensaje de expo-sqlite: "Error code 19: UNIQUE constraint failed: categorias.nombre"
            if (String(error).includes("UNIQUE")) {
                setMensaje(`Ya existe la categoría «${limpio}».`);
            } else {
                setMensaje("No se ha podido guardar la categoría.");
            }
        }
    }

    return (
        // Arriba está la cabecera de las pestañas y abajo la barra: solo hacen falta los lados
        <SafeAreaView style={styles.pantalla} edges={["left", "right"]}>
            <View style={styles.formulario}>
                <Text style={styles.etiqueta}>Nombre de la categoría</Text>
                <TextInput
                    style={styles.campo}
                    value={nombre}
                    onChangeText={(v) => {
                        setNombre(v);
                        setMensaje("");
                    }}
                    placeholder="Lácteos"
                    returnKeyType="done"
                    onSubmitEditing={guardar} // la tecla «Hecho» del teclado también guarda
                />
                {/* Sin la tabla preparada, el botón no aparece */}
                {categorias !== null && <BotonControl titulo="Guardar" onPress={guardar} />}
                {mensaje !== "" && <Text style={styles.mensaje}>{mensaje}</Text>}
            </View>

            {categorias === null ? (
                <Text style={styles.vacio}>Preparando la base de datos…</Text>
            ) : (
                <FlatList
                    style={styles.lista}
                    data={categorias}
                    keyExtractor={(categoria) => String(categoria.id)}
                    keyboardShouldPersistTaps="handled"
                    ListHeaderComponent={
                        <Text style={styles.contador}>
                            {categorias.length} {categorias.length === 1 ? "categoría" : "categorías"}
                        </Text>
                    }
                    ListEmptyComponent={<Text style={styles.vacio}>Todavía no hay categorías.</Text>}
                    renderItem={({ item }) => (
                        <View style={styles.fila}>
                            <Text style={styles.nombre}>{item.nombre}</Text>
                            <Text style={styles.id}>id {item.id}</Text>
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
        backgroundColor: "white",
    },
    formulario: {
        padding: 20,
        gap: 10,
        alignItems: "flex-start", // el botón no se estira a todo el ancho
        borderBottomWidth: 1,
        borderBottomColor: "#ddd",
    },
    etiqueta: {
        fontSize: 16,
        fontWeight: "bold",
    },
    campo: {
        alignSelf: "stretch", // el campo sí ocupa todo el ancho
        borderWidth: 1,
        borderColor: "#999",
        borderRadius: 8,
        padding: 10,
        fontSize: 16,
    },
    mensaje: {
        fontSize: 16,
        color: "#333",
    },
    lista: {
        flex: 1, // ocupa el espacio que queda y hace scroll dentro
    },
    contador: {
        fontSize: 14,
        color: "#555",
        paddingHorizontal: 20,
        paddingVertical: 10,
    },
    fila: {
        flexDirection: "row",
        justifyContent: "space-between", // nombre a la izquierda, id a la derecha
        alignItems: "center",
        paddingHorizontal: 20,
        paddingVertical: 12,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: "#ccc",
    },
    nombre: {
        fontSize: 17,
    },
    id: {
        fontSize: 14,
        color: "#777",
    },
    vacio: {
        fontSize: 16,
        color: "#555",
        textAlign: "center",
        marginTop: 40,
    },
});
