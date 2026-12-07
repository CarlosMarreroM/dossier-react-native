/** Stack de la pestaña Perfil de la práctica 27 · Tabs combinadas con Stack. */
import { Stack } from "expo-router";

export default function StackPerfilP27Layout() {
    return (
        <Stack>
            <Stack.Screen name="index" options={{ title: "Perfil" }} />
            <Stack.Screen name="detalle" options={{ title: "Detalle de Perfil" }} />
        </Stack>
    );
}
