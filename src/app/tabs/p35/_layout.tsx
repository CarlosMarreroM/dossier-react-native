/**
 * Navegador de la práctica 35 · Crear categorías.
 * Las dos pestañas de la tienda de la práctica 34 (mismas pantallas y misma tabla)
 * más una tercera, «Categorías». La práctica 34 sigue intacta en `tabs/p34`.
 */
import { Ionicons } from "@react-native-vector-icons/ionicons";
import { Tabs } from "expo-router";
import { COLORES_TIENDA } from "../../../theme/tienda";

export default function TabsP35Layout() {
    return (
        <Tabs
            screenOptions={{
                tabBarActiveTintColor: COLORES_TIENDA.principal, // texto e icono de la pestaña activa
            }}
        >
            <Tabs.Screen
                name="nuevo"
                options={{
                    title: "Nuevo producto",
                    tabBarLabel: "Nuevo",
                    tabBarIcon: ({ color, size, focused }) => (
                        <Ionicons name={focused ? "add-circle" : "add-circle-outline"} color={color} size={size} />
                    ),
                }}
            />
            <Tabs.Screen
                name="lista"
                options={{
                    title: "Productos",
                    tabBarLabel: "Lista",
                    tabBarIcon: ({ color, size, focused }) => (
                        <Ionicons name={focused ? "list" : "list-outline"} color={color} size={size} />
                    ),
                }}
            />
            <Tabs.Screen
                name="categorias" // la pestaña nueva de esta práctica
                options={{
                    title: "Categorías",
                    tabBarIcon: ({ color, size, focused }) => (
                        <Ionicons name={focused ? "pricetags" : "pricetags-outline"} color={color} size={size} />
                    ),
                }}
            />
        </Tabs>
    );
}
