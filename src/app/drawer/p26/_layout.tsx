/**
 * Navegador exterior de la práctica 26 · Aplicación de mascotas.
 * Stack que contiene el Drawer entero (grupo «(menu)»). Está fuera del Drawer para que
 * la ficha de detalle se apile encima del menú y la compartan gatos y perros.
 */
import { Stack } from "expo-router";

export default function StackP26Layout() {
    return (
        <Stack>
            {/* La cabecera la pone el Drawer de dentro: si no, saldrían dos */}
            <Stack.Screen name="(menu)" options={{ headerShown: false }} />
        </Stack>
    );
}
