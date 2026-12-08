/**
 * Navegador de la práctica 28 · Aplicación Pokémon.
 * Stack con la cuadrícula de Pokémon (index) y, en el paso siguiente, su ficha de detalle.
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
        </Stack>
    );
}
