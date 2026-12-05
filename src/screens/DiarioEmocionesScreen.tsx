/**
 * Práctica 18 · Diario de emociones
 * Pantalla con un campo de texto, un botón «Añadir» y una lista con las entradas del diario.
 * Cada entrada guarda su texto y la fecha y hora (con segundos) del momento en que se añadió,
 * y muestra un icono sonriente si el texto incluye `:-)`, triste si incluye `:-(` y neutro si no tiene ninguno.
 */
import { Ionicons } from "@react-native-vector-icons/ionicons"; // carga dinámica de la fuente: funciona en Expo Go
import { type ComponentProps, useRef, useState } from "react";
import { FlatList, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import BotonControl from "../components/BotonControl";

type Entrada = {
    id: number;
    texto: string;
    fecha: Date; // se crea al pulsar «Añadir», no al pintar la lista
};

// 05/12/2026 18:42:07 → día y hora con los segundos, como pide el enunciado
function formatearFecha(fecha: Date) {
    const dia = fecha.toLocaleDateString("es-ES", { day: "2-digit", month: "2-digit", year: "numeric" });
    const hora = fecha.toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
    return `${dia} ${hora}`;
}

type Emocion = {
    icono: ComponentProps<typeof Ionicons>["name"]; // solo admite nombres que existen en Ionicons
    color: string;
};

// decide el icono a partir del texto; si tiene los dos emoticonos, gana el sonriente porque se mira primero
function emocionDe(texto: string): Emocion {
    if (texto.includes(":-)")) return { icono: "happy-outline", color: "#2e9e44" };
    if (texto.includes(":-(")) return { icono: "sad-outline", color: "#d9452b" };
    return { icono: "remove-circle-outline", color: "#999" }; // sin emoticono → neutro
}

export default function DiarioEmocionesScreen() {
    const [texto, setTexto] = useState(""); // campo controlado: lo que se ve en el TextInput sale de aquí
    const [entradas, setEntradas] = useState<Entrada[]>([]); // todas las entradas; sobreviven al añadir otra
    const siguienteId = useRef(1); // contador que sobrevive a los renders sin provocar uno nuevo

    function anadir() {
        const limpio = texto.trim(); // "  hola  " → "hola"; "   " → ""
        if (limpio === "") return; // no se guardan entradas vacías

        const nueva: Entrada = {
            id: siguienteId.current,
            texto: limpio,
            fecha: new Date(), // el instante exacto de la pulsación
        };
        siguienteId.current += 1;

        setEntradas((actual) => [nueva, ...actual]); // array nuevo: la nueva delante y detrás todas las anteriores
        setTexto(""); // vacía el campo para la siguiente entrada
    }

    return (
        <SafeAreaView style={styles.pantalla}>
            <View style={styles.cabecera}>
                <Ionicons name="book-outline" size={28} color="#1e6fd9" />
                <Text style={styles.titulo}>Diario de emociones</Text>
            </View>

            <View style={styles.formulario}>
                <TextInput
                    style={styles.campo}
                    value={texto}
                    onChangeText={setTexto}
                    placeholder="¿Cómo te sientes? Prueba con :-) o :-("
                    multiline // la entrada puede ocupar varias líneas
                />
                <BotonControl titulo="Añadir" onPress={anadir} />
            </View>

            <FlatList
                data={entradas}
                keyExtractor={(entrada) => String(entrada.id)} // clave estable: el id, no la posición
                renderItem={({ item }) => {
                    const emocion = emocionDe(item.texto); // valor derivado: no se guarda, se calcula del texto
                    return (
                        <View style={styles.tarjeta}>
                            <Ionicons name={emocion.icono} size={36} color={emocion.color} />
                            <View style={styles.contenidoTarjeta}>
                                <Text style={styles.textoEntrada}>{item.texto}</Text>
                                <Text style={styles.fecha}>{formatearFecha(item.fecha)}</Text>
                            </View>
                        </View>
                    );
                }}
                ListEmptyComponent={
                    <Text style={styles.vacio}>Aún no hay entradas en el diario</Text> // solo si entradas está vacío
                }
                contentContainerStyle={styles.lista}
                keyboardShouldPersistTaps="handled" // con el teclado abierto, el toque llega a la lista a la primera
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
        flexDirection: "row", // icono y título en la misma fila
        justifyContent: "center",
        alignItems: "center",
        gap: 8,
        paddingVertical: 12,
    },
    titulo: {
        fontSize: 22,
        fontWeight: "bold",
    },
    formulario: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
        paddingHorizontal: 20,
        paddingBottom: 12,
    },
    campo: {
        flex: 1, // ocupa todo el ancho que deja libre el botón
        minHeight: 44,
        maxHeight: 120, // si el texto es largo, crece hasta aquí y luego hace scroll por dentro
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 8,
        paddingHorizontal: 12,
        paddingVertical: 10,
        fontSize: 16,
    },
    lista: {
        paddingHorizontal: 20,
        paddingBottom: 20,
    },
    tarjeta: {
        flexDirection: "row", // icono a la izquierda, texto y fecha a la derecha
        alignItems: "center",
        gap: 12,
        backgroundColor: "#f4f6fa",
        borderRadius: 10,
        padding: 14,
        marginBottom: 12, // hueco entre tarjetas
    },
    contenidoTarjeta: {
        flex: 1, // ocupa el ancho que deja el icono; los textos largos bajan de línea
    },
    textoEntrada: {
        fontSize: 16,
    },
    fecha: {
        marginTop: 6,
        fontSize: 13,
        color: "#666",
    },
    vacio: {
        textAlign: "center",
        color: "#666",
        marginTop: 40,
    },
});
