/**
 * Navegador de la práctica 37 · Mostrar las categorías.
 * Las tres pestañas de la práctica 36, sin cambiar sus formularios, más «Por categoría»,
 * que lista cada categoría con sus productos. Las prácticas 34, 35 y 36 siguen intactas.
 */
import { Ionicons } from "@react-native-vector-icons/ionicons";
import { Tabs } from "expo-router";
import { COLORES_TIENDA } from "../../../theme/tienda";

export default function TabsP37Layout() {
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
            <Tabs.Screen
                name="por-categoria" // la pestaña nueva de esta práctica
                options={{
                    title: "Productos por categoría",
                    tabBarLabel: "Por categoría",
                    tabBarIcon: ({ color, size, focused }) => (
                        <Ionicons name={focused ? "albums" : "albums-outline"} color={color} size={size} />
                    ),
                }}
            />
        </Tabs>
    );
}
