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
import { COLORES_TIENDA } from "../theme/tienda";

// 1.25 → "1,25 €" (dos decimales siempre y coma, como se escribe en España)
function textoPrecio(precio: number) {
    return `${precio.toFixed(2).replace(".", ",")} €`;
}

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
                    contentContainerStyle={styles.contenido}
                    data={categorias}
                    keyExtractor={(categoria) => String(categoria.id)}
                    ListHeaderComponent={
                        <Text style={styles.contador}>
                            {categorias.length} {categorias.length === 1 ? "categoría" : "categorías"}
                        </Text>
                    }
                    ListEmptyComponent={<Text style={styles.vacio}>Todavía no hay categorías.</Text>}
                    renderItem={({ item }) => (
                        <View style={styles.tarjeta}>
                            <View style={styles.cabecera}>
                                <Text style={styles.nombreCategoria}>{item.nombre}</Text>
                                <Text style={styles.numero}>{item.productos.length}</Text>
                            </View>

                            {item.productos.length === 0 ? (
                                <Text style={styles.sinProductos}>Sin productos</Text>
                            ) : (
                                // map y no otra FlatList: son pocos y ya estamos dentro de la FlatList de categorías
                                item.productos.map((producto) => {
                                    const descontinuado = producto.descontinuado === 1; // 0 o 1 → booleano
                                    return (
                                        <View
                                            key={producto.id}
                                            style={[styles.producto, descontinuado && styles.productoDescontinuado]}
                                        >
                                            <View style={styles.datos}>
                                                <Text style={styles.nombreProducto}>{producto.nombre}</Text>
                                                <Text style={styles.detalle}>
                                                    Stock: {producto.stock}
                                                    {descontinuado ? " · Descontinuado" : ""}
                                                </Text>
                                            </View>
                                            <Text style={styles.precio}>{textoPrecio(producto.precio)}</Text>
                                        </View>
                                    );
                                })
                            )}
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
        backgroundColor: "#f4f4f4", // gris claro: las tarjetas blancas destacan
    },
    lista: {
        flex: 1,
    },
    contenido: {
        padding: 16,
        gap: 12, // separación entre tarjetas
    },
    contador: {
        fontSize: 14,
        color: "#555",
    },
    tarjeta: {
        backgroundColor: "white",
        borderRadius: 10,
        padding: 14,
        gap: 8,
    },
    cabecera: {
        flexDirection: "row",
        justifyContent: "space-between", // nombre a la izquierda, número de productos a la derecha
        alignItems: "center",
        paddingBottom: 6,
        borderBottomWidth: 2,
        borderBottomColor: COLORES_TIENDA.principal,
    },
    nombreCategoria: {
        fontSize: 18,
        fontWeight: "bold",
        color: COLORES_TIENDA.principal,
    },
    numero: {
        minWidth: 26,
        textAlign: "center",
        fontSize: 13,
        fontWeight: "bold",
        color: "white",
        backgroundColor: COLORES_TIENDA.principal,
        borderRadius: 13,
        paddingHorizontal: 6,
        paddingVertical: 2,
        overflow: "hidden", // en iOS, sin esto el fondo de un Text no respeta el borderRadius
    },
    sinProductos: {
        fontSize: 15,
        color: "#999",
        fontStyle: "italic",
    },
    producto: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: 4,
    },
    productoDescontinuado: {
        opacity: 0.5, // igual que en la lista de productos
    },
    datos: {
        flex: 1, // empuja el precio hasta el borde derecho
    },
    nombreProducto: {
        fontSize: 16,
    },
    detalle: {
        fontSize: 13,
        color: "#666",
    },
    precio: {
        fontSize: 16,
        fontWeight: "600",
    },
    vacio: {
        fontSize: 16,
        color: "#555",
        textAlign: "center",
        marginTop: 40,
    },
    error: {
        fontSize: 16,
        color: COLORES_TIENDA.peligro,
        padding: 20,
    },
});
