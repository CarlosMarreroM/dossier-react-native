/**
 * Navegador de la práctica 28 · Aplicación Pokémon.
 * Stack con la cuadrícula de Pokémon (index) y la ficha de detalle de cada uno ([id]).
 */
import { Stack } from "expo-router";
import { COLORES_POKEMON } from "../../../theme/pokemon";

export default function StackP28Layout() {
    return (
        <Stack
            screenOptions={{
                headerStyle: { backgroundColor: COLORES_POKEMON.principal },
                headerTintColor: "white", // título y flecha de volver
            }}
        >
            <Stack.Screen name="index" options={{ title: "Pokédex" }} />
            {/* Un solo archivo para los 151. El título final lo pone la pantalla: el nombre */}
            <Stack.Screen name="[id]" options={{ title: "Pokémon" }} />
        </Stack>
    );
}
