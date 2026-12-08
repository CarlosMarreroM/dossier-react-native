/**
 * Práctica 34 · Tienda de productos (pestaña Nuevo)
 * Formulario de alta de un producto alimentario: nombre, precio, stock y descontinuado.
 * Al entrar prepara la tabla `productos`; al guardar valida los campos y los inserta en SQLite.
 */
import { useEffect, useState } from "react";
import { Keyboard, ScrollView, StyleSheet, Switch, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import BotonControl from "../components/BotonControl";
import { insertarProducto, prepararTablaProductos } from "../db/productos";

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
    const [tablaLista, setTablaLista] = useState(false); // false hasta que existe la tabla

    // Al entrar: crear la tabla si no existe (si ya existe, no hace nada ni borra lo guardado)
    useEffect(() => {
        prepararTablaProductos()
            .then(() => setTablaLista(true))
            .catch(() => setMensaje("No se ha podido preparar la base de datos."));
    }, []);

    // K solo puede ser un campo de DatosProducto, y valor tiene que ser del tipo de ese campo
    function cambiarCampo<K extends keyof DatosProducto>(campo: K, valor: DatosProducto[K]) {
        setDatos((actual) => ({ ...actual, [campo]: valor })); // copia el objeto y cambia solo ese campo
        setMensaje("");
    }

    async function guardar() {
        Keyboard.dismiss();
        const nombre = datos.nombre.trim();
        const textoPrecio = datos.precio.trim().replace(",", "."); // "1,25" → "1.25": Number no entiende la coma
        const precio = Number(textoPrecio); // "1.25" → 1.25, "1.2.5" → NaN
        const stock = Number(datos.stock.trim()); // "12" → 12, "1.5" → 1.5 (no es entero)

        if (nombre === "") {
            setMensaje("Escribe el nombre del producto.");
            return;
        }
        // Number("") da 0, por eso se comprueba antes que no esté vacío
        if (textoPrecio === "" || !Number.isFinite(precio) || precio <= 0) {
            setMensaje("El precio tiene que ser un número mayor que 0.");
            return;
        }
        if (datos.stock.trim() === "" || !Number.isInteger(stock) || stock < 0) {
            setMensaje("El stock tiene que ser un número entero (0 o más).");
            return;
        }

        try {
            const id = await insertarProducto({ nombre, precio, stock, descontinuado: datos.descontinuado });
            setDatos(DATOS_INICIALES); // formulario vacío para el siguiente producto
            setMensaje(`Guardado «${nombre}» con id ${id}.`);
        } catch {
            setMensaje("No se ha podido guardar el producto.");
        }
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

                {/* Sin la tabla preparada, el botón no aparece */}
                {tablaLista && <BotonControl titulo="Guardar" onPress={guardar} />}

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
