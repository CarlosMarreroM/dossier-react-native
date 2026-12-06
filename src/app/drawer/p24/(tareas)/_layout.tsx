/**
 * Stack de tareas de la práctica 24 · Drawer con tareas y «About».
 * Va dentro de la opción «Tareas» del Drawer. La carpeta (tareas) es un grupo:
 * los paréntesis hacen que no aparezca en la URL, así que el listado queda en /drawer/p24.
 */
import { Stack } from "expo-router";
import { DrawerToggleButton } from "expo-router/drawer";

export default function StackTareasP24Layout() {
    return (
        <Stack>
            <Stack.Screen
                name="index"
                options={{
                    title: "Tareas",
                    headerLeft: () => <DrawerToggleButton />, // el botón ☰: la cabecera del Drawer está oculta
                }}
            />
            {/* El título final lo pone la propia pantalla: «Nueva tarea» o «Editar tarea» */}
            <Stack.Screen name="editar" options={{ title: "Tarea" }} />
        </Stack>
    );
}
