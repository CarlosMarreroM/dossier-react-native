/**
 * Drawer de la práctica 26 · Aplicación de mascotas.
 * Menú lateral con dos opciones, Gatos y Perros, cada una con su icono (`drawerIcon`).
 * La carpeta (menu) es un grupo: no aparece en la URL, así que quedan /drawer/p26/gatos y /drawer/p26/perros.
 */
import { MaterialDesignIcons } from "@react-native-vector-icons/material-design-icons";
import { Drawer } from "expo-router/drawer";
import { COLORES_MASCOTAS } from "../../../../constants/mascotas";

export default function DrawerP26Layout() {
    return (
        <Drawer
            screenOptions={{
                drawerActiveTintColor: COLORES_MASCOTAS.principal, // texto e icono de la opción seleccionada
                headerStyle: { backgroundColor: COLORES_MASCOTAS.principal },
                headerTintColor: "white", // título y botón ☰
            }}
        >
            <Drawer.Screen
                name="gatos"
                options={{
                    title: "Gatos",
                    // El Drawer le pasa el color y el tamaño: así el icono cambia de color al seleccionarlo
                    drawerIcon: ({ color, size }) => <MaterialDesignIcons name="cat" color={color} size={size} />,
                }}
            />
            <Drawer.Screen
                name="perros"
                options={{
                    title: "Perros",
                    drawerIcon: ({ color, size }) => <MaterialDesignIcons name="dog" color={color} size={size} />,
                }}
            />
        </Drawer>
    );
}
