/**
 * Navegador de la práctica 24 · Drawer con tareas y «About».
 * Drawer (menú lateral) de la carpeta drawer/p24. Cada Drawer.Screen es una opción del menú
 * y su `name` coincide con un archivo o una carpeta de aquí: «(tareas)» abre su propio Stack.
 * Todo va dentro de `TareasProvider`, con su propia lista, independiente de la de la práctica 23.
 */
import { Drawer } from "expo-router/drawer";
import { TareasProvider } from "../../../context/TareasContext";

export default function DrawerP24Layout() {
    return (
        <TareasProvider>
            <Drawer>
                {/* title: texto de la cabecera · drawerLabel: texto de la opción en el menú */}
                <Drawer.Screen
                    name="(tareas)"
                    options={{
                        title: "Tareas",
                        drawerLabel: "Tareas",
                        headerShown: false, // la cabecera la pone el Stack de dentro: si no, saldrían dos
                    }}
                />
                <Drawer.Screen name="about" options={{ title: "Acerca de", drawerLabel: "Acerca de" }} />
            </Drawer>
        </TareasProvider>
    );
}
