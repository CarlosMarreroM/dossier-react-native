/**
 * Práctica 22 · Personalizar la cabecera
 * Segunda pantalla del Stack de stack/p22. La cabecera no tiene flecha de volver,
 * así que se vuelve con el botón o con el gesto / botón de atrás del sistema.
 */
import { router } from "expo-router";
import { StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import BotonControl from "../components/BotonControl";

export default function CabeceraSegundaScreen() {
    return (
        <SafeAreaView style={styles.pantalla} edges={["bottom", "left", "right"]}>
            <Text style={styles.titulo}>Sin flecha de volver</Text>
            <Text style={styles.texto}>
                La flecha está oculta, pero el botón de atrás de Android y el deslizamiento desde el borde
                izquierdo en iOS siguen funcionando.
            </Text>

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
    texto: {
        fontSize: 16,
        color: "#444",
        textAlign: "center",
    },
});
