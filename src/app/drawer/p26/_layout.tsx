/**
 * Navegador exterior de la práctica 26 · Aplicación de mascotas.
 * Stack que contiene el Drawer entero (grupo «(menu)») y la ficha de detalle «[id]».
 * Está fuera del Drawer para que la ficha se apile encima del menú y la compartan gatos y perros.
 */
import { Stack } from "expo-router";
import { COLORES_MASCOTAS } from "../../../theme/mascotas";

export default function StackP26Layout() {
    return (
        <Stack
            screenOptions={{
                headerStyle: { backgroundColor: COLORES_MASCOTAS.principal }, // la misma cabecera que el Drawer
                headerTintColor: "white", // título y flecha de volver
            }}
        >
            {/* La cabecera la pone el Drawer de dentro: si no, saldrían dos */}
            <Stack.Screen name="(menu)" options={{ headerShown: false }} />
            {/* Un solo archivo para todas las fichas. El título final lo pone la pantalla: el nombre */}
            <Stack.Screen name="[id]" options={{ title: "Mascota" }} />
        </Stack>
    );
}
