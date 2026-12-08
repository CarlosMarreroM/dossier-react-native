/**
 * Práctica 31 · Contenido web y noticias
 * Pantalla principal: un botón abre la web de React Native en un WebView
 * (debajo irá la lista de noticias RSS).
 */
import { router } from "expo-router";
import { ScrollView, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import BotonControl from "../components/BotonControl";

const WEB_REACT_NATIVE = "https://reactnative.dev/"; // la del ejemplo del dossier

export default function NoticiasScreen() {
    // Abre la pantalla del WebView pasándole la dirección y el título por parámetros
    function abrirWeb(url: string, titulo: string) {
        router.push({ pathname: "/stack/p31/web", params: { url, titulo } });
    }

    return (
        <SafeAreaView style={styles.pantalla} edges={["bottom", "left", "right"]}>
            {/* Una View normal queda debajo de la cabecera de cristal de iOS 26: el ScrollView deja el hueco */}
            <ScrollView
                contentInsetAdjustmentBehavior="automatic" // iOS 26: deja el hueco de la cabecera (Android lo ignora)
                contentContainerStyle={styles.cabecera}
            >
                <Text style={styles.texto}>Página web dentro de la app:</Text>
                <BotonControl titulo="Abrir reactnative.dev" onPress={() => abrirWeb(WEB_REACT_NATIVE, "React Native")} />
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    pantalla: {
        flex: 1,
    },
    cabecera: {
        alignItems: "center",
        gap: 12,
        padding: 20,
    },
    texto: {
        fontSize: 16,
    },
});
