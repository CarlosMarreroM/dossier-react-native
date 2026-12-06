/**
 * Navegador de la práctica 24 · Drawer con tareas y «About».
 * Drawer (menú lateral) de la carpeta drawer/p24. Cada Drawer.Screen es una opción del menú
 * y su `name` coincide con un archivo de esta carpeta.
 */
import { Drawer } from "expo-router/drawer";

export default function DrawerP24Layout() {
    return (
        <Drawer>
            {/* title: texto de la cabecera · drawerLabel: texto de la opción en el menú */}
            <Drawer.Screen name="index" options={{ title: "Tareas", drawerLabel: "Tareas" }} />
            <Drawer.Screen name="about" options={{ title: "Acerca de", drawerLabel: "Acerca de" }} />
        </Drawer>
    );
}
