/**
 * Navegador de la práctica 20 · Primer Stack.
 * Stack propio de la carpeta stack/p20: sus pantallas sí muestran cabecera con título y flecha de volver.
 */
import { Stack } from "expo-router";

export default function StackP20Layout() {
    return (
        <Stack>
            {/* name = nombre del archivo de la ruta dentro de esta carpeta */}
            <Stack.Screen name="index" options={{ title: "Inicio" }} />
            <Stack.Screen name="detalle" options={{ title: "Detalle" }} />
        </Stack>
    );
}
