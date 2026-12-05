/**
 * Práctica 21 · Stack con tres pantallas
 * Primera pantalla del Stack de stack/p21. Abre la segunda pantalla, o la tercera
 * enviándole como parámetro el nombre escrito en el campo.
 */
import { router } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import BotonControl from "../components/BotonControl";

export default function PrimeraScreen() {
    const [nombre, setNombre] = useState("");

    function irATercera() {
        const limpio = nombre.trim();
        router.push({
            pathname: "/stack/p21/tercera",
            params: limpio ? { userName: limpio } : {}, // campo vacío: no se envía nada y la tercera dirá «invitado»
        });
    }

    return (
        // Sin el borde de arriba: ese hueco ya lo ocupa la cabecera del Stack
        <SafeAreaView style={styles.pantalla} edges={["bottom", "left", "right"]}>
            <Text style={styles.titulo}>Primera pantalla</Text>

            <TextInput
                style={styles.campo}
                value={nombre}
                onChangeText={setNombre}
                placeholder="Nombre de usuario"
                autoCapitalize="words"
            />

            <BotonControl titulo="Ir a la segunda" onPress={() => router.push("/stack/p21/segunda")} />
            <BotonControl titulo="Ir a la tercera con el nombre" onPress={irATercera} />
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
    campo: {
        alignSelf: "stretch", // ocupa todo el ancho, aunque la pantalla centre los elementos
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 8,
        padding: 12,
        fontSize: 16,
    },
});
