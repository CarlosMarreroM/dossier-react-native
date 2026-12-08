/**
 * Práctica 34 · Tienda de productos (pestaña Lista)
 * Lista los productos guardados en SQLite con una `FlatList`.
 * Vuelve a leer la tabla cada vez que se entra en la pestaña (`useFocusEffect`).
 */
import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { obtenerProductos, prepararTablaProductos, type Producto } from "../db/productos";

// 1.25 → "1,25 €" (dos decimales siempre y coma, como se escribe en España)
function textoPrecio(precio: number) {
    return `${precio.toFixed(2).replace(".", ",")} €`;
}

export default function BuscarProductosScreen() {
    const [productos, setProductos] = useState<Producto[] | null>(null); // null hasta la primera lectura
    const [error, setError] = useState("");

    // Lee la tabla y guarda las filas en el estado
    const cargarProductos = useCallback(() => {
        prepararTablaProductos() // por si se entra directamente en esta pestaña sin pasar por «Nuevo»
            .then(obtenerProductos)
            .then((filas) => {
                setProductos(filas);
                setError("");
            })
            .catch(() => setError("No se han podido leer los productos."));
    }, []); // [] → la función es siempre la misma, así que solo se ejecuta al entrar en la pestaña

    // Como useEffect, pero se repite CADA VEZ que la pestaña pasa a estar visible
    useFocusEffect(cargarProductos);

    return (
        <SafeAreaView style={styles.pantalla} edges={["left", "right"]}>
            {error !== "" && <Text style={styles.error}>{error}</Text>}

            {productos === null ? (
                <Text style={styles.vacio}>Cargando productos…</Text>
            ) : (
                <FlatList
                    style={styles.lista} // flex: 1 → ocupa el espacio que queda y hace scroll dentro
                    data={productos}
                    keyExtractor={(producto) => String(producto.id)} // el id de la base no se repite nunca
                    ListHeaderComponent={
                        <Text style={styles.contador}>
                            {productos.length} {productos.length === 1 ? "producto" : "productos"}
                        </Text>
                    }
                    ListEmptyComponent={<Text style={styles.vacio}>Todavía no hay productos guardados.</Text>}
                    renderItem={({ item }) => {
                        const descontinuado = item.descontinuado === 1; // de la base sale 0 o 1: se pasa a booleano
                        return (
                            <View style={[styles.fila, descontinuado && styles.filaDescontinuada]}>
                                <View style={styles.datos}>
                                    <Text style={styles.nombre}>{item.nombre}</Text>
                                    <Text style={styles.detalle}>
                                        {textoPrecio(item.precio)} · Stock: {item.stock}
                                    </Text>
                                </View>
                                {descontinuado && <Text style={styles.etiqueta}>Descontinuado</Text>}
                            </View>
                        );
                    }}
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
    contador: {
        fontSize: 14,
        color: "#555",
        paddingHorizontal: 20,
        paddingVertical: 10,
    },
    fila: {
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 20,
        paddingVertical: 12,
        borderBottomWidth: StyleSheet.hairlineWidth, // la línea más fina que puede dibujar la pantalla
        borderBottomColor: "#ccc",
    },
    filaDescontinuada: {
        opacity: 0.5, // los que ya no se venden se ven apagados
    },
    datos: {
        flex: 1, // empuja la etiqueta hasta el borde derecho
        gap: 2,
    },
    nombre: {
        fontSize: 17,
        fontWeight: "bold",
    },
    detalle: {
        fontSize: 15,
        color: "#444",
    },
    etiqueta: {
        fontSize: 12,
        color: "white",
        backgroundColor: "#c53030",
        borderRadius: 6,
        paddingHorizontal: 8,
        paddingVertical: 3,
        overflow: "hidden", // en iOS, sin esto el fondo de un Text no respeta el borderRadius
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
