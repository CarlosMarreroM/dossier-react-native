/**
 * Práctica 34 · Tienda de productos (pestaña Lista), ampliado en la práctica 36
 * Lista los productos guardados en SQLite con filtros por nombre, precio mínimo y máximo,
 * y un Switch para ordenar por nombre. Cada cambio en los filtros repite el SELECT parametrizado,
 * y también se repite cada vez que se entra en la pestaña (`useFocusEffect`).
 * P36: prop opcional `conCategoria` (false por defecto): la consulta usa un LEFT JOIN
 * y cada fila muestra el nombre de su categoría, para comprobar la asociación.
 */
import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { FlatList, StyleSheet, Switch, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
    buscarProductos,
    prepararCategoriaEnProductos,
    prepararTablaProductos,
    type Producto,
} from "../db/productos";
import { COLORES_TIENDA } from "../theme/tienda";

type Props = {
    conCategoria?: boolean; // P36: mostrar la categoría de cada producto
};

type Filtros = {
    texto: string;
    precioMin: string; // texto del TextInput; se convierte a número al buscar
    precioMax: string;
    ordenarPorNombre: boolean;
};

const FILTROS_INICIALES: Filtros = {
    texto: "",
    precioMin: "",
    precioMax: "",
    ordenarPorNombre: false,
};

// 1.25 → "1,25 €" (dos decimales siempre y coma, como se escribe en España)
function textoPrecio(precio: number) {
    return `${precio.toFixed(2).replace(".", ",")} €`;
}

// "1,5" → 1.5 · "" → null (sin filtro) · "abc" → null (no se puede aplicar)
function aNumero(texto: string): number | null {
    const limpio = texto.trim().replace(",", ".");
    if (limpio === "") return null;
    const numero = Number(limpio);
    return Number.isFinite(numero) ? numero : null;
}

export default function BuscarProductosScreen({ conCategoria = false }: Props) {
    const [filtros, setFiltros] = useState<Filtros>(FILTROS_INICIALES);
    const [productos, setProductos] = useState<Producto[] | null>(null); // null hasta la primera lectura
    const [error, setError] = useState("");

    // K solo puede ser un campo de Filtros, y valor tiene que ser del tipo de ese campo
    function cambiarFiltro<K extends keyof Filtros>(campo: K, valor: Filtros[K]) {
        setFiltros((actual) => ({ ...actual, [campo]: valor }));
    }

    const precioMin = aNumero(filtros.precioMin);
    const precioMax = aNumero(filtros.precioMax);
    // Hay algo escrito pero no es un número: se avisa y ese filtro no se aplica
    const precioNoValido =
        (filtros.precioMin.trim() !== "" && precioMin === null) ||
        (filtros.precioMax.trim() !== "" && precioMax === null);
    const hayFiltros = filtros.texto.trim() !== "" || precioMin !== null || precioMax !== null;

    // Lee de la base solo los productos que cumplen los filtros
    const cargarProductos = useCallback(() => {
        // Por si se entra directamente en esta pestaña sin pasar por «Nuevo»
        // P36: con categorías, la tabla tiene que estar migrada antes del JOIN
        const preparar = conCategoria ? prepararCategoriaEnProductos : prepararTablaProductos;
        preparar()
            .then(() =>
                buscarProductos(
                    {
                        texto: filtros.texto.trim(),
                        precioMin: aNumero(filtros.precioMin),
                        precioMax: aNumero(filtros.precioMax),
                        ordenarPorNombre: filtros.ordenarPorNombre,
                    },
                    conCategoria,
                ),
            )
            .then((filas) => {
                setProductos(filas);
                setError("");
            })
            .catch(() => setError("No se han podido leer los productos."));
    }, [filtros, conCategoria]); // función nueva solo cuando cambian los filtros → useFocusEffect vuelve a buscar

    // Se ejecuta al entrar en la pestaña y, mientras está visible, cada vez que cargarProductos cambia
    useFocusEffect(cargarProductos);

    return (
        <SafeAreaView style={styles.pantalla} edges={["left", "right"]}>
            <View style={styles.filtros}>
                <TextInput
                    style={styles.campo}
                    value={filtros.texto}
                    onChangeText={(v) => cambiarFiltro("texto", v)}
                    placeholder="Buscar por nombre"
                    autoCorrect={false} // que el corrector no cambie lo que se busca
                    clearButtonMode="while-editing" // aspa para borrar (solo iOS)
                />
                <View style={styles.filaPrecios}>
                    <TextInput
                        style={[styles.campo, styles.campoPrecio]}
                        value={filtros.precioMin}
                        onChangeText={(v) => cambiarFiltro("precioMin", v)}
                        placeholder="Precio mín. (€)"
                        keyboardType="decimal-pad"
                    />
                    <TextInput
                        style={[styles.campo, styles.campoPrecio]}
                        value={filtros.precioMax}
                        onChangeText={(v) => cambiarFiltro("precioMax", v)}
                        placeholder="Precio máx. (€)"
                        keyboardType="decimal-pad"
                    />
                </View>
                <View style={styles.filaSwitch}>
                    <Text style={styles.etiquetaSwitch}>Ordenar por nombre (A → Z)</Text>
                    <Switch
                        value={filtros.ordenarPorNombre}
                        onValueChange={(v) => cambiarFiltro("ordenarPorNombre", v)}
                    />
                </View>
                {precioNoValido && <Text style={styles.error}>Hay un precio que no es un número: no se aplica.</Text>}
            </View>

            {error !== "" && <Text style={styles.error}>{error}</Text>}

            {productos === null ? (
                <Text style={styles.vacio}>Cargando productos…</Text>
            ) : (
                <FlatList
                    style={styles.lista} // flex: 1 → ocupa el espacio que queda y hace scroll dentro
                    data={productos}
                    keyExtractor={(producto) => String(producto.id)} // el id de la base no se repite nunca
                    keyboardShouldPersistTaps="handled"
                    keyboardDismissMode="on-drag" // al arrastrar la lista se cierra el teclado
                    ListHeaderComponent={
                        <Text style={styles.contador}>
                            {productos.length} {productos.length === 1 ? "producto" : "productos"}
                        </Text>
                    }
                    ListEmptyComponent={
                        <Text style={styles.vacio}>
                            {hayFiltros ? "Ningún producto cumple los filtros." : "Todavía no hay productos guardados."}
                        </Text>
                    }
                    renderItem={({ item }) => {
                        const descontinuado = item.descontinuado === 1; // de la base sale 0 o 1: se pasa a booleano
                        return (
                            <View style={[styles.fila, descontinuado && styles.filaDescontinuada]}>
                                <View style={styles.datos}>
                                    <Text style={styles.nombre}>{item.nombre}</Text>
                                    <Text style={styles.detalle}>
                                        {textoPrecio(item.precio)} · Stock: {item.stock}
                                    </Text>
                                    {/* P36: el nombre llega del LEFT JOIN; null = producto guardado sin categoría */}
                                    {conCategoria && (
                                        <Text style={[styles.categoria, !item.categoria && styles.sinCategoria]}>
                                            {item.categoria ?? "Sin categoría"}
                                        </Text>
                                    )}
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
    filtros: {
        padding: 16,
        gap: 10,
        borderBottomWidth: 1,
        borderBottomColor: "#ddd",
    },
    campo: {
        borderWidth: 1,
        borderColor: "#999",
        borderRadius: 8,
        padding: 10,
        fontSize: 16,
    },
    filaPrecios: {
        flexDirection: "row",
        gap: 10,
    },
    campoPrecio: {
        flex: 1, // los dos campos de precio se reparten el ancho a partes iguales
    },
    filaSwitch: {
        flexDirection: "row",
        justifyContent: "space-between", // texto a la izquierda, Switch a la derecha
        alignItems: "center",
    },
    etiquetaSwitch: {
        fontSize: 16,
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
    categoria: {
        fontSize: 14,
        color: COLORES_TIENDA.principal,
        fontWeight: "600",
    },
    sinCategoria: {
        color: "#999",
        fontStyle: "italic",
        fontWeight: "normal",
    },
    etiqueta: {
        fontSize: 12,
        color: "white",
        backgroundColor: COLORES_TIENDA.peligro,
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
        fontSize: 14,
        color: COLORES_TIENDA.peligro,
        paddingHorizontal: 16,
    },
});
