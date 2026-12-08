/**
 * Navegador de la práctica 36 · Asignar categorías a productos.
 * Las mismas tres pestañas de la práctica 35; el formulario de «Nuevo» trabaja con categorías.
 * Las prácticas 34 y 35 siguen intactas en `tabs/p34` y `tabs/p35`.
 */
import { Ionicons } from "@react-native-vector-icons/ionicons";
import { Tabs } from "expo-router";
import { COLORES_TIENDA } from "../../../theme/tienda";

export default function TabsP36Layout() {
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
                name="categorias"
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
