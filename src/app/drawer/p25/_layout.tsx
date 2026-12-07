/**
 * Navegador de la práctica 25 · Personalización y orientación del Drawer.
 * El mismo Drawer de la práctica 24 (Tareas y Acerca de), personalizado con `screenOptions`:
 * anchura de 200, fondo del menú, color de la opción seleccionada y de la cabecera.
 * Con `drawerContent` se sustituye el contenido del menú por `ContenidoMenu`.
 */
import {
    Drawer,
    DrawerContentScrollView,
    DrawerItemList,
    type DrawerContentComponentProps,
} from "expo-router/drawer";
import { StyleSheet, Text } from "react-native";
import { TareasProvider } from "../../../context/TareasContext";

const COLOR_PRINCIPAL = "#0b776a"; // el del ejemplo del dossier (también en el Stack de tareas)
const COLOR_FONDO_MENU = "#dcefeb"; // cambiado respecto al #f3f8f7 del ejemplo
const ANCHO_MENU = 200; // anchura que pide la práctica

// Cambia a false para comparar con el contenido por defecto del Drawer
const CONTENIDO_PERSONALIZADO = true;

// Contenido propio del menú: un título y, debajo, las opciones del Drawer
function ContenidoMenu(props: DrawerContentComponentProps) {
    return (
        <DrawerContentScrollView>
            <Text style={styles.titulo}>Menú de la práctica 25</Text>
            {/* Crea los enlaces a Tareas y Acerca de con las props. Sin esta línea, desaparecen */}
            <DrawerItemList {...props} />
        </DrawerContentScrollView>
    );
}

export default function DrawerP25Layout() {
    return (
        <TareasProvider>
            <Drawer
                // Prop del navegador, no de screenOptions. undefined: el Drawer usa su contenido por defecto
                drawerContent={CONTENIDO_PERSONALIZADO ? (props) => <ContenidoMenu {...props} /> : undefined}
                screenOptions={{
                    drawerStyle: { width: ANCHO_MENU, backgroundColor: COLOR_FONDO_MENU }, // panel del menú
                    drawerActiveTintColor: COLOR_PRINCIPAL, // texto de la opción seleccionada
                    headerStyle: { backgroundColor: COLOR_PRINCIPAL }, // fondo de la cabecera
                    headerTintColor: "white", // título y botón ☰ de la cabecera
                }}
            >
                <Drawer.Screen
                    name="(tareas)"
                    options={{
                        title: "Tareas",
                        drawerLabel: "Tareas",
                        headerShown: false, // la cabecera la pone el Stack de dentro
                    }}
                />
                <Drawer.Screen name="about" options={{ title: "Acerca de", drawerLabel: "Acerca de" }} />
            </Drawer>
        </TareasProvider>
    );
}

const styles = StyleSheet.create({
    titulo: {
        paddingHorizontal: 16,
        paddingVertical: 12,
        fontSize: 18,
        fontWeight: "bold",
        color: COLOR_PRINCIPAL,
    },
});
