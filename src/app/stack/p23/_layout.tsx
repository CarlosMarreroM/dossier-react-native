/**
 * Navegador de la práctica 23 · Lista de tareas.
 * Stack de la carpeta stack/p23 envuelto en `TareasProvider`: como el layout no se desmonta
 * al cambiar de pantalla, las tareas se conservan al navegar.
 */
import { Stack } from "expo-router";
import { TareasProvider } from "../../../context/TareasContext";

export default function StackP23Layout() {
    return (
        <TareasProvider>
            <Stack>
                <Stack.Screen name="index" options={{ title: "Tareas" }} />
                {/* El título final lo pone la propia pantalla: «Nueva tarea» o «Editar tarea» */}
                <Stack.Screen name="editar" options={{ title: "Tarea" }} />
            </Stack>
        </TareasProvider>
    );
}
