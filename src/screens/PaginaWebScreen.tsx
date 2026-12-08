/**
 * Práctica 31 · Contenido web y noticias
 * Muestra dentro de la app la página web que le llega por parámetro (`url`) con un WebView.
 * El título de la cabecera también llega por parámetro (`titulo`).
 */
import { Stack, useLocalSearchParams } from "expo-router";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { WebView } from "react-native-webview";

export default function PaginaWebScreen() {
    const { url, titulo } = useLocalSearchParams<{ url: string; titulo?: string }>(); // ?url=…&titulo=…

    return (
        <SafeAreaView style={styles.pantalla} edges={["bottom", "left", "right"]}>
            <Stack.Screen options={{ title: titulo ?? "Página web" }} />
            <WebView
                source={{ uri: url }} // la página que se carga
                style={styles.web} // flex: 1 → sin esto el WebView mide 0 de alto y no se ve
                contentInsetAdjustmentBehavior="automatic" // iOS 26: que no quede debajo de la cabecera
                startInLoadingState // muestra renderLoading hasta que la página termina de cargar
                renderLoading={() => <ActivityIndicator size="large" style={styles.cargando} />}
                // Sin conexión o URL que no existe: en vez de la página de error del sistema, un mensaje propio
                renderError={() => (
                    <View style={styles.error}>
                        <Text style={styles.textoError}>No se ha podido cargar la página.</Text>
                    </View>
                )}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    pantalla: {
        flex: 1,
    },
    web: {
        flex: 1,
    },
    cargando: {
        ...StyleSheet.absoluteFill, // encima del WebView, ocupándolo entero
    },
    error: {
        ...StyleSheet.absoluteFill,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "white", // tapa la página en blanco o a medio cargar
        padding: 20,
    },
    textoError: {
        fontSize: 16,
        textAlign: "center",
    },
});
