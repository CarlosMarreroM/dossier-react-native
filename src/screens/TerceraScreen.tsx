/**
 * Práctica 21 · Stack con tres pantallas
 * Tercera pantalla del Stack de stack/p21. Lee el parámetro `userName` que envía
 * la primera pantalla y saluda con él (o a «invitado» si no llega).
 */
import { router, useLocalSearchParams } from "expo-router";
import { StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import BotonControl from "../components/BotonControl";

export default function TerceraScreen() {
    const { userName } = useLocalSearchParams<{ userName?: string }>(); // los parámetros de ruta siempre llegan como texto

    return (
        <SafeAreaView style={styles.pantalla} edges={["bottom", "left", "right"]}>
            <Text style={styles.titulo}>Tercera pantalla</Text>
            <Text style={styles.saludo}>Hola, {userName ?? "invitado"}</Text>

            <BotonControl titulo="Volver" onPress={() => router.back()} />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    pantalla: {
        flex: 1,
        backgroundColor: "white",
        alignItems: "center",
        justifyContent: "center",
        gap: 16,
        padding: 20,
    },
    titulo: {
        fontSize: 24,
        fontWeight: "bold",
    },
    saludo: {
        fontSize: 20,
        color: "#1e6fd9",
    },
});
