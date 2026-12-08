/**
 * Práctica 34 · Tienda de productos (pestaña Nuevo), ampliado en la práctica 36
 * Formulario de alta de un producto alimentario: nombre, precio, stock y descontinuado.
 * Al entrar prepara la tabla `productos`; al guardar valida los campos y los inserta en SQLite.
 * P36: prop opcional `conCategoria` (false por defecto, así la 34 y la 35 no cambian).
 * Con ella, al entrar se migra la tabla para añadir `categoria_id`, se elige una categoría
 * obligatoria entre las guardadas (un BotonControl por categoría) y se guarda su id con el producto.
 */
import { useFocusEffect } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import { Keyboard, ScrollView, StyleSheet, Switch, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import BotonControl from "../components/BotonControl";
import { obtenerCategorias, type Categoria } from "../db/categorias";
import {
    insertarProducto,
    insertarProductoConCategoria,
    prepararCategoriaEnProductos,
    prepararTablaProductos,
} from "../db/productos";

type Props = {
    conCategoria?: boolean; // P36: el formulario trabaja con categorías
};

type DatosProducto = {
    nombre: string;
    precio: string; // TextInput siempre devuelve texto: se convertirá a número al guardar
    stock: string;
    descontinuado: boolean;
    categoriaId: number | null; // P36: id de la categoría elegida (null = ninguna)
};

const DATOS_INICIALES: DatosProducto = {
    nombre: "",
    precio: "",
    stock: "",
    descontinuado: false,
    categoriaId: null,
};

export default function NuevoProductoScreen({ conCategoria = false }: Props) {
    const [datos, setDatos] = useState<DatosProducto>(DATOS_INICIALES);
    const [mensaje, setMensaje] = useState("");
    const [tablaLista, setTablaLista] = useState(false); // false hasta que existe la tabla
    const [categorias, setCategorias] = useState<Categoria[] | null>(null); // P36: null hasta la primera lectura

    // Al entrar: crear la tabla si no existe (si ya existe, no hace nada ni borra lo guardado)
    // P36: con categorías, además se añade la columna categoria_id si todavía no está
    useEffect(() => {
        const preparar = conCategoria ? prepararCategoriaEnProductos : prepararTablaProductos;
        preparar()
            .then(() => setTablaLista(true))
            .catch(() => setMensaje("No se ha podido preparar la base de datos."));
    }, [conCategoria]);

    // P36: las categorías se crean en OTRA pestaña, y esta sigue montada → se releen cada vez que se entra
    useFocusEffect(
        useCallback(() => {
            if (!conCategoria) return; // la 34 y la 35 no usan categorías
            prepararCategoriaEnProductos()
                .then(obtenerCategorias)
                .then(setCategorias)
                .catch(() => setMensaje("No se han podido leer las categorías."));
        }, [conCategoria]),
    );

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
        const categoriaId = datos.categoriaId;
        if (conCategoria && categoriaId === null) {
            setMensaje("Elige una categoría.");
            return;
        }

        try {
            const producto = { nombre, precio, stock, descontinuado: datos.descontinuado };
            const id =
                categoriaId !== null // solo puede tener valor con conCategoria
                    ? await insertarProductoConCategoria(producto, categoriaId) // P36: se guarda la referencia (el id)
                    : await insertarProducto(producto);
            const categoria = categorias?.find((c) => c.id === categoriaId)?.nombre; // solo para el mensaje
            setDatos(DATOS_INICIALES); // formulario vacío para el siguiente producto
            setMensaje(`Guardado «${nombre}» con id ${id}${categoria ? ` en «${categoria}»` : ""}.`);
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

                {/* P36: selector de categoría, solo con conCategoria */}
                {conCategoria && (
                    <>
                        <Text style={styles.etiqueta}>Categoría</Text>
                        {categorias === null ? (
                            <Text style={styles.mensaje}>Cargando categorías…</Text>
                        ) : categorias.length === 0 ? (
                            <Text style={styles.mensaje}>
                                Todavía no hay categorías: créalas en la pestaña «Categorías».
                            </Text>
                        ) : (
                            <View style={styles.categorias}>
                                {/* map y no FlatList: son pocas y ya estamos dentro de un ScrollView */}
                                {categorias.map((categoria) => (
                                    <BotonControl
                                        key={categoria.id}
                                        titulo={categoria.nombre}
                                        activo={categoria.id === datos.categoriaId} // la elegida, en azul
                                        onPress={() => cambiarCampo("categoriaId", categoria.id)}
                                    />
                                ))}
                            </View>
                        )}
                    </>
                )}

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
    categorias: {
        alignSelf: "stretch",
        flexDirection: "row",
        flexWrap: "wrap", // si no caben en una línea, siguen en la siguiente
        gap: 8,
        marginBottom: 6,
    },
    mensaje: {
        fontSize: 16,
        color: "#333",
    },
});
