/**
 * Práctica 29 · Localización del dispositivo
 * Un botón pide el permiso de ubicación en primer plano y otro lee la posición actual
 * con expo-location. Avisa si el permiso se rechaza o si no se puede obtener la posición.
 */
import * as Location from "expo-location";
import { useEffect, useState } from "react";
import { ActivityIndicator, Linking, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import BotonControl from "../components/BotonControl";

// Texto que se muestra para cada estado del permiso
const TEXTO_PERMISO: Record<Location.PermissionStatus, string> = {
    granted: "Concedido",
    denied: "Denegado",
    undetermined: "Sin pedir",
};

export default function LocalizacionScreen() {
    const [permiso, setPermiso] = useState<Location.PermissionStatus | null>(null); // null hasta consultarlo
    const [puedePreguntar, setPuedePreguntar] = useState(true); // false: el sistema ya no muestra el diálogo
    const [coords, setCoords] = useState<Location.LocationObjectCoords | null>(null);
    const [buscando, setBuscando] = useState(false);
    const [mensaje, setMensaje] = useState("");

    // Al abrir la pantalla solo se CONSULTA el permiso (get), no se pide: no sale ningún diálogo
    useEffect(() => {
        Location.getForegroundPermissionsAsync().then((respuesta) => {
            setPermiso(respuesta.status);
            setPuedePreguntar(respuesta.canAskAgain);
        });
    }, []);

    async function pedirPermiso() {
        const respuesta = await Location.requestForegroundPermissionsAsync(); // muestra el diálogo del sistema
        setPermiso(respuesta.status);
        setPuedePreguntar(respuesta.canAskAgain);

        if (respuesta.status === "granted") {
            setMensaje("Permiso concedido. Ya puedes obtener la ubicación.");
        } else if (respuesta.canAskAgain) {
            setMensaje("Has rechazado el permiso. Sin él la app no puede saber dónde estás.");
        } else {
            setMensaje("El permiso está bloqueado. Actívalo desde los ajustes del sistema.");
        }
    }

    async function obtenerUbicacion() {
        if (permiso !== "granted") {
            setMensaje("Primero tienes que conceder el permiso de ubicación.");
            return;
        }

        setBuscando(true);
        setMensaje("");
        try {
            const posicion = await Location.getCurrentPositionAsync({
                accuracy: Location.Accuracy.High, // unos 10 m, usa el GPS
            });
            setCoords(posicion.coords);
        } catch {
            // Falla, por ejemplo, si la ubicación del dispositivo está desactivada
            setCoords(null);
            setMensaje("No se ha podido obtener la posición. Comprueba que la ubicación está activada.");
        } finally {
            setBuscando(false); // se ejecuta tanto si va bien como si falla
        }
    }

    return (
        <SafeAreaView style={styles.pantalla}>
            <Text style={styles.titulo}>Práctica 29 · Localización</Text>

            <View style={styles.centro}>
                <Text style={styles.info}>
                    Permiso:{" "}
                    <Text style={[styles.estado, permiso === "granted" ? styles.concedido : styles.noConcedido]}>
                        {permiso ? TEXTO_PERMISO[permiso] : "Consultando…"}
                    </Text>
                </Text>

                <View style={styles.botones}>
                    <BotonControl titulo="Pedir permiso" onPress={pedirPermiso} />
                    <BotonControl titulo="Obtener ubicación" onPress={obtenerUbicacion} />
                </View>

                {/* Si el sistema ya no pregunta, la única salida es ir a Ajustes */}
                {permiso === "denied" && !puedePreguntar && (
                    <BotonControl titulo="Abrir ajustes" onPress={() => Linking.openSettings()} />
                )}

                {buscando && <ActivityIndicator size="large" />}

                {coords && !buscando && (
                    <View style={styles.tarjeta}>
                        <Text style={styles.dato}>Latitud: {coords.latitude.toFixed(6)}</Text>
                        <Text style={styles.dato}>Longitud: {coords.longitude.toFixed(6)}</Text>
                        {coords.accuracy !== null && (
                            <Text style={styles.precision}>Precisión: ± {Math.round(coords.accuracy)} m</Text>
                        )}
                    </View>
                )}

                {mensaje !== "" && <Text style={styles.mensaje}>{mensaje}</Text>}
            </View>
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
    centro: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        gap: 20,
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
        gap: 12,
    },
    tarjeta: {
        padding: 16,
        borderRadius: 8,
        backgroundColor: "#eef3fb",
        alignItems: "center",
        gap: 4,
    },
    dato: {
        fontSize: 18,
        fontVariant: ["tabular-nums"], // todos los dígitos con el mismo ancho
    },
    precision: {
        fontSize: 14,
        color: "#555",
    },
    mensaje: {
        fontSize: 16,
        textAlign: "center",
        color: "#333",
    },
});
