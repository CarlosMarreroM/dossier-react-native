/**
 * Práctica 16 · Lista de productos
 * FlatList con el nombre, el precio y el stock de cada producto, sin separadores.
 * El fondo se alterna entre filas pares e impares con `index`, y la cabecera va centrada y más grande.
 */
import { FlatList, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type Producto = {
    id: string;
    nombre: string;
    precio: number; // en euros
    stock: number; // unidades disponibles
};

const PRODUCTOS: Producto[] = [
    { id: "1", nombre: "Teclado mecánico", precio: 59.9, stock: 12 },
    { id: "2", nombre: "Ratón inalámbrico", precio: 24.5, stock: 30 },
    { id: "3", nombre: "Monitor 27 pulgadas", precio: 229, stock: 5 },
    { id: "4", nombre: "Auriculares", precio: 39.99, stock: 18 },
    { id: "5", nombre: "Webcam HD", precio: 45, stock: 7 },
    { id: "6", nombre: "Alfombrilla", precio: 9.95, stock: 50 },
    { id: "7", nombre: "Disco SSD 1 TB", precio: 79.9, stock: 9 },
    { id: "8", nombre: "Memoria USB 64 GB", precio: 12.5, stock: 40 },
    { id: "9", nombre: "Hub USB-C", precio: 29.9, stock: 0 },
    { id: "10", nombre: "Altavoces", precio: 34.99, stock: 11 },
    { id: "11", nombre: "Micrófono", precio: 69, stock: 4 },
    { id: "12", nombre: "Soporte para portátil", precio: 27.5, stock: 15 },
    { id: "13", nombre: "Cable HDMI", precio: 8.99, stock: 60 },
    { id: "14", nombre: "Lámpara de escritorio", precio: 22, stock: 8 },
    { id: "15", nombre: "Silla de oficina", precio: 149, stock: 3 },
];

export default function ListaProductosScreen() {
    return (
        <SafeAreaView style={styles.pantalla}>
            <FlatList
                data={PRODUCTOS} // el array que se recorre
                keyExtractor={(item) => item.id} // clave única de cada fila
                renderItem={({ item, index }) => (
                    <View
                        style={[
                            styles.fila,
                            { backgroundColor: index % 2 === 0 ? "#ffffff" : "#e8eef7" }, // pares blancas, impares azuladas
                        ]}
                    >
                        <Text style={styles.nombre}>{item.nombre}</Text>
                        <View style={styles.datos}>
                            <Text>Precio: {item.precio.toFixed(2)} €</Text>
                            <Text>Stock: {item.stock} uds.</Text>
                        </View>
                    </View>
                )}
                ListHeaderComponent={
                    <Text style={styles.cabecera}>Lista Productos</Text> // se pinta una vez, antes de la primera fila
                }
                // sin ItemSeparatorComponent: no hay línea entre filas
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
        fontSize: 28, // más grande que el texto de las filas
        fontWeight: "bold",
        textAlign: "center",
        paddingVertical: 16,
    },
    fila: {
        paddingVertical: 12,
        paddingHorizontal: 20,
        gap: 4,
    },
    nombre: {
        fontSize: 18,
        fontWeight: "bold",
    },
    datos: {
        flexDirection: "row", // precio y stock en la misma línea
        justifyContent: "space-between",
    },
});
