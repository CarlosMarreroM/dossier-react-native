/**
 * Práctica 30 · Historial de ubicaciones
 * Amplía la práctica 29: «Obtener ubicación» pide el permiso si hace falta y añade
 * latitud, longitud y timestamp a un array guardado en AsyncStorage, sin borrar los anteriores.
 * «Historial» lee el array completo y lo muestra en una lista.
 */
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Location from "expo-location";
import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Linking, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import BotonControl from "../components/BotonControl";

const CLAVE_HISTORIAL = "historialUbicaciones"; // clave bajo la que se guarda el array

// Texto que se muestra para cada estado del permiso
const TEXTO_PERMISO: Record<Location.PermissionStatus, string> = {
    granted: "Concedido",
    denied: "Denegado",
    undetermined: "Sin pedir",
};

type Posicion = {
    latitud: number;
    longitud: number;
    timestamp: number; // milisegundos desde el 1-1-1970
};

// Lee el array guardado. Si todavía no hay nada, getItem devuelve null y empezamos con []
async function leerHistorial(): Promise<Posicion[]> {
    const texto = await AsyncStorage.getItem(CLAVE_HISTORIAL);
    return texto ? (JSON.parse(texto) as Posicion[]) : []; // texto → array
}

// Añade una posición SIN sustituir las anteriores: leer, añadir y volver a guardar la lista entera
async function guardarPosicion(posicion: Posicion): Promise<Posicion[]> {
    const historial = await leerHistorial(); // 1. recupera lo que ya había
    historial.push(posicion); // 2. añade la nueva al final
    await AsyncStorage.setItem(CLAVE_HISTORIAL, JSON.stringify(historial)); // 3. array → texto y guarda
    return historial; // devuelve la lista nueva por si se está mostrando
}

// timestamp → "8/12/2026, 10:32:05"
function formatearFecha(timestamp: number) {
    return new Date(timestamp).toLocaleString("es-ES");
}

export default function HistorialUbicacionesScreen() {
    const [permiso, setPermiso] = useState<Location.PermissionStatus | null>(null); // null hasta consultarlo
    const [puedePreguntar, setPuedePreguntar] = useState(true); // false: el sistema ya no muestra el diálogo
    const [buscando, setBuscando] = useState(false);
    const [mensaje, setMensaje] = useState("");
    const [historial, setHistorial] = useState<Posicion[] | null>(null); // null: la lista no se ha abierto

    // Al abrir la pantalla solo se CONSULTA el permiso (get), no se pide
    useEffect(() => {
        Location.getForegroundPermissionsAsync().then((respuesta) => {
            setPermiso(respuesta.status);
            setPuedePreguntar(respuesta.canAskAgain);
        });
    }, []);

    // Devuelve true si el permiso queda concedido, para poder usarla también desde obtenerYGuardar
    async function pedirPermiso(): Promise<boolean> {
        const respuesta = await Location.requestForegroundPermissionsAsync(); // muestra el diálogo del sistema
        setPermiso(respuesta.status);
        setPuedePreguntar(respuesta.canAskAgain);

        if (respuesta.status === "granted") {
            setMensaje("Permiso concedido.");
        } else if (respuesta.canAskAgain) {
            setMensaje("Has rechazado el permiso. Sin él la app no puede saber dónde estás.");
        } else {
            setMensaje("El permiso está bloqueado. Actívalo desde los ajustes del sistema.");
        }
        return respuesta.status === "granted";
    }

    async function obtenerYGuardar() {
        // Pide el permiso solo si hace falta; si el usuario lo rechaza, no seguimos
        if (permiso !== "granted" && !(await pedirPermiso())) {
            return;
        }

        setBuscando(true);
        setMensaje("");
        try {
            const { coords, timestamp } = await Location.getCurrentPositionAsync({
                accuracy: Location.Accuracy.High, // unos 10 m, usa el GPS
            });
            const nueva: Posicion = { latitud: coords.latitude, longitud: coords.longitude, timestamp };
            const actualizado = await guardarPosicion(nueva);
            if (historial !== null) {
                setHistorial(actualizado); // si la lista está abierta, que aparezca la nueva
            }

            setMensaje(`Guardada (${formatearFecha(timestamp)}):\n${nueva.latitud.toFixed(6)}, ${nueva.longitud.toFixed(6)}`);
        } catch {
            // Falla si no se puede leer la posición (ubicación desactivada) o si no se puede guardar
            setMensaje("No se ha podido obtener o guardar la posición. Comprueba que la ubicación está activada.");
        } finally {
            setBuscando(false);
        }
    }

    async function mostrarHistorial() {
        try {
            setHistorial(await leerHistorial()); // el array completo, tal como está guardado
        } catch {
            setMensaje("No se ha podido leer el historial.");
        }
    }

    return (
        <SafeAreaView style={styles.pantalla}>
            <Text style={styles.titulo}>Práctica 30 · Historial de ubicaciones</Text>

            <View style={styles.controles}>
                <Text style={styles.info}>
                    Permiso:{" "}
                    <Text style={[styles.estado, permiso === "granted" ? styles.concedido : styles.noConcedido]}>
                        {permiso ? TEXTO_PERMISO[permiso] : "Consultando…"}
                    </Text>
                </Text>

                <View style={styles.botones}>
                    <BotonControl titulo="Pedir permiso" onPress={pedirPermiso} />
                    <BotonControl titulo="Obtener ubicación" onPress={obtenerYGuardar} />
                    <BotonControl titulo="Historial" onPress={mostrarHistorial} />
                </View>

                {/* Si el sistema ya no pregunta, la única salida es ir a Ajustes */}
                {permiso === "denied" && !puedePreguntar && (
                    <BotonControl titulo="Abrir ajustes" onPress={() => Linking.openSettings()} />
                )}

                {buscando && <ActivityIndicator size="large" />}

                {mensaje !== "" && <Text style={styles.mensaje}>{mensaje}</Text>}
            </View>

            {historial !== null && (
                <FlatList
                    style={styles.lista} // flex: 1 → ocupa el resto de la pantalla y hace scroll
                    data={historial}
                    keyExtractor={(item) => String(item.timestamp)} // no hay dos posiciones en el mismo milisegundo
                    ListHeaderComponent={<Text style={styles.cabeceraLista}>Historial ({historial.length})</Text>}
                    ListEmptyComponent={<Text style={styles.vacio}>Todavía no hay posiciones guardadas.</Text>}
                    renderItem={({ item, index }) => (
                        <View style={styles.fila}>
                            <Text style={styles.fecha}>
                                {index + 1}. {formatearFecha(item.timestamp)}
                            </Text>
                            <Text style={styles.coords}>
                                {item.latitud.toFixed(6)}, {item.longitud.toFixed(6)}
                            </Text>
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
        padding: 20,
    },
    titulo: {
        fontSize: 20,
        textAlign: "center",
    },
    controles: {
        alignItems: "center",
        gap: 16,
        marginTop: 24,
    },
    info: {
        fontSize: 18,
    },
    estado: {
        fontWeight: "bold",
    },
    concedido: {
        color: "#2e7d32", // verde
    },
    noConcedido: {
        color: "#c62828", // rojo
    },
    botones: {
        flexDirection: "row",
        flexWrap: "wrap", // los tres botones no caben en una fila en pantallas estrechas
        justifyContent: "center",
        gap: 12,
    },
    mensaje: {
        fontSize: 16,
        textAlign: "center",
        color: "#333",
    },
    lista: {
        flex: 1,
        marginTop: 20,
    },
    cabeceraLista: {
        fontSize: 18,
        fontWeight: "bold",
        marginBottom: 8,
    },
    vacio: {
        fontSize: 16,
        color: "#555",
    },
    fila: {
        paddingVertical: 10,
        borderBottomWidth: StyleSheet.hairlineWidth, // la línea más fina que dibuja la pantalla
        borderBottomColor: "#ccc",
    },
    fecha: {
        fontSize: 14,
        color: "#555",
    },
    coords: {
        fontSize: 16,
        fontVariant: ["tabular-nums"], // todos los dígitos con el mismo ancho
    },
});
