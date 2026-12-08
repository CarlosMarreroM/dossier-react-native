/**
 * Práctica 37 · Mostrar las categorías (pestaña Por categoría)
 * FlatList con todas las categorías y, debajo de cada una, sus productos.
 * Se vuelve a leer cada vez que se entra en la pestaña, porque los datos se crean en las otras.
 */
import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { obtenerCategoriasConProductos, type CategoriaConProductos } from "../db/categorias";
import { prepararCategoriaEnProductos } from "../db/productos";

export default function CategoriasConProductosScreen() {
    const [categorias, setCategorias] = useState<CategoriaConProductos[] | null>(null); // null hasta la primera lectura
    const [error, setError] = useState("");

    useFocusEffect(
        useCallback(() => {
            prepararCategoriaEnProductos() // tablas creadas y columna categoria_id añadida
                .then(obtenerCategoriasConProductos)
                .then((datos) => {
                    setCategorias(datos);
                    setError("");
                })
                .catch(() => setError("No se han podido leer las categorías."));
        }, []),
    );

    return (
        <SafeAreaView style={styles.pantalla} edges={["left", "right"]}>
            {error !== "" && <Text style={styles.error}>{error}</Text>}

            {categorias === null ? (
                <Text style={styles.vacio}>Cargando categorías…</Text>
            ) : (
                <FlatList
                    style={styles.lista}
                    data={categorias}
                    keyExtractor={(categoria) => String(categoria.id)}
                    ListEmptyComponent={<Text style={styles.vacio}>Todavía no hay categorías.</Text>}
                    renderItem={({ item }) => (
                        <View style={styles.categoria}>
                            <Text style={styles.nombre}>{item.nombre}</Text>
                            {/* Provisional (paso 1): los datos tal cual, para comprobarlos */}
                            <Text style={styles.json}>{JSON.stringify(item.productos, null, 2)}</Text>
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
    lista: {
        flex: 1,
    },
    categoria: {
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: "#ddd",
        gap: 6,
    },
    nombre: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#2f855a", // el verde de la tienda
    },
    json: {
        fontSize: 12,
        color: "#333",
    },
    vacio: {
        fontSize: 16,
        color: "#555",
        textAlign: "center",
        marginTop: 40,
    },
    error: {
        fontSize: 16,
        color: "#c53030",
        padding: 20,
    },
});
