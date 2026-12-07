/**
 * Stack de tareas de la práctica 25 · Personalización y orientación del Drawer.
 * Igual que el de la práctica 24, pero con el color del Drawer en la cabecera:
 * la cabecera del Drawer está oculta en esta opción, así que la que se ve es la del Stack.
 */
import { Stack } from "expo-router";
import { DrawerToggleButton } from "expo-router/drawer";

const COLOR_PRINCIPAL = "#0b776a"; // el mismo que la cabecera del Drawer (p25/_layout.tsx)

export default function StackTareasP25Layout() {
    return (
        <Stack
            screenOptions={{
                headerStyle: { backgroundColor: COLOR_PRINCIPAL },
                headerTintColor: "white", // título y flecha de volver
            }}
        >
            <Stack.Screen
                name="index"
                options={{
                    title: "Tareas",
                    // El Stack le pasa su tintColor: así el ☰ sale blanco como el título
                    headerLeft: ({ tintColor }) => <DrawerToggleButton tintColor={tintColor} />,
                }}
            />
            <Stack.Screen name="editar" options={{ title: "Tarea" }} />
        </Stack>
    );
}
