/**
 * Navegador de la práctica 31 · Contenido web y noticias.
 * Stack con la lista de noticias (index) y la pantalla que abre una página en un WebView (web).
 */
import { Stack } from "expo-router";

export default function StackP31Layout() {
    return (
        <Stack>
            <Stack.Screen name="index" options={{ title: "Noticias" }} />
            {/* El título final lo pone la pantalla: el que le llega por parámetro */}
            <Stack.Screen name="web" options={{ title: "Página web" }} />
        </Stack>
    );
}
