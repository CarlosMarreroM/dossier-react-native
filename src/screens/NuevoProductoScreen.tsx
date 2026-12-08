/**
 * Práctica 34 · Tienda de productos (pestaña Nuevo)
 * Formulario de alta de un producto alimentario: nombre, precio, stock y descontinuado.
 * Todos los campos viven en un único estado, igual que en el formulario de la práctica 15.
 */
import { useState } from "react";
import { Keyboard, ScrollView, StyleSheet, Switch, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import BotonControl from "../components/BotonControl";

type DatosProducto = {
    nombre: string;
    precio: string; // TextInput siempre devuelve texto: se convertirá a número al guardar
    stock: string;
    descontinuado: boolean;
};

const DATOS_INICIALES: DatosProducto = {
    nombre: "",
    precio: "",
    stock: "",
    descontinuado: false,
};

export default function NuevoProductoScreen() {
    const [datos, setDatos] = useState<DatosProducto>(DATOS_INICIALES);
    const [mensaje, setMensaje] = useState("");

    // K solo puede ser un campo de DatosProducto, y valor tiene que ser del tipo de ese campo
    function cambiarCampo<K extends keyof DatosProducto>(campo: K, valor: DatosProducto[K]) {
        setDatos((actual) => ({ ...actual, [campo]: valor })); // copia el objeto y cambia solo ese campo
        setMensaje("");
    }

    function guardar() {
        Keyboard.dismiss();
        setMensaje("Formulario listo. El guardado en SQLite llega en el paso 2."); // provisional
    }

    return (
        // Arriba está la cabecera de las pestañas y abajo la barra: solo hacen falta los lados
        <SafeAreaView style={styles.pantalla} edges={["left", "right"]}>
            <ScrollView
                contentContainerStyle={styles.formulario}
                keyboardShouldPersistTaps="handled" // con el teclado abierto, el primer toque en «Guardar» ya cuenta
            >
                <Text style={styles.etiqueta}>Nombre</Text>
                <TextInput
                    style={styles.campo}
                    value={datos.nombre}
                    onChangeText={(v) => cambiarCampo("nombre", v)}
                    placeholder="Leche entera"
                />

                <Text style={styles.etiqueta}>Precio (€)</Text>
                <TextInput
                    style={styles.campo}
                    value={datos.precio}
                    onChangeText={(v) => cambiarCampo("precio", v)}
                    placeholder="1,25"
                    keyboardType="decimal-pad" // números con separador decimal
                />

                <Text style={styles.etiqueta}>Stock (unidades)</Text>
                <TextInput
                    style={styles.campo}
                    value={datos.stock}
                    onChangeText={(v) => cambiarCampo("stock", v)}
                    placeholder="0"
                    keyboardType="number-pad" // solo enteros: no tiene coma
                />

                <View style={styles.fila}>
                    <Text style={styles.etiqueta}>Descontinuado</Text>
                    <Switch
                        value={datos.descontinuado}
                        onValueChange={(v) => cambiarCampo("descontinuado", v)}
                    />
                </View>

                <BotonControl titulo="Guardar" onPress={guardar} />

                {mensaje !== "" && <Text style={styles.mensaje}>{mensaje}</Text>}
            </ScrollView>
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
    },
    etiqueta: {
        fontSize: 16,
        fontWeight: "bold",
    },
    campo: {
        alignSelf: "stretch", // los campos sí ocupan todo el ancho
        borderWidth: 1,
        borderColor: "#999",
        borderRadius: 8,
        padding: 10,
        fontSize: 16,
    },
    fila: {
        alignSelf: "stretch",
        flexDirection: "row",
        justifyContent: "space-between", // etiqueta a la izquierda, Switch a la derecha
        alignItems: "center",
        marginVertical: 6,
    },
    mensaje: {
        fontSize: 16,
        color: "#333",
    },
});
