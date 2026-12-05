/**
 * Navegador de la práctica 22 · Personalizar la cabecera.
 * Stack de dos pantallas con la cabecera de color, el título blanco y centrado
 * y sin la flecha visual de volver.
 */
import { Stack } from "expo-router";

const COLOR_CABECERA = "#216c76";

export default function StackP22Layout() {
    return (
        <Stack
            // screenOptions: se aplican a todas las pantallas de este Stack
            screenOptions={{
                headerStyle: { backgroundColor: COLOR_CABECERA }, // fondo de la cabecera
                headerTintColor: "#fff", // color del título y de los botones de la cabecera
                headerTitleAlign: "center", // título centrado (en iOS ya lo está siempre)
                headerBackVisible: false, // oculta la flecha, pero no desactiva los gestos de volver
            }}
        >
            {/* options: solo para esa pantalla, y gana a screenOptions si repite una opción */}
            <Stack.Screen name="index" options={{ title: "Carlos Marrero" }} />
            <Stack.Screen name="segunda" options={{ title: "Segunda pantalla" }} />
        </Stack>
    );
}
