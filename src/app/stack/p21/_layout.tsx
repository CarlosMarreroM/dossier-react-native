/**
 * Navegador de la práctica 21 · Stack con tres pantallas.
 * Stack propio de la carpeta stack/p21, con un título de cabecera para cada pantalla.
 */
import { Stack } from "expo-router";

export default function StackP21Layout() {
    return (
        <Stack>
            <Stack.Screen name="index" options={{ title: "Primera" }} />
            <Stack.Screen name="segunda" options={{ title: "Segunda" }} />
            <Stack.Screen name="tercera" options={{ title: "Tercera" }} />
        </Stack>
    );
}
