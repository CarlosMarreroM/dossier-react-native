/** Stack de la pestaña Inicio de la práctica 27 · Tabs combinadas con Stack. */
import { Stack } from "expo-router";

export default function StackInicioP27Layout() {
    return (
        <Stack>
            <Stack.Screen name="index" options={{ title: "Inicio" }} />
            <Stack.Screen name="detalle" options={{ title: "Detalle de Inicio" }} />
        </Stack>
    );
}
