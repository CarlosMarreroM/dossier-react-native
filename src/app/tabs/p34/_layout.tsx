/**
 * Navegador de la práctica 34 · Tienda de productos.
 * Dos pestañas: «Nuevo» (alta de productos) y «Lista» (consulta con filtros).
 * Aquí no hay Stack dentro de cada pestaña: la cabecera la pone el propio Tabs.
 */
import { Ionicons } from "@react-native-vector-icons/ionicons";
import { Tabs } from "expo-router";
import { COLORES_TIENDA } from "../../../theme/tienda";

export default function TabsP34Layout() {
    return (
        <Tabs
            screenOptions={{
                tabBarActiveTintColor: COLORES_TIENDA.principal, // texto e icono de la pestaña activa
            }}
        >
            <Tabs.Screen
                name="nuevo" // el primero de la lista es la pestaña que se abre al entrar
                options={{
                    title: "Nuevo producto", // texto de la cabecera
                    tabBarLabel: "Nuevo", // texto bajo el icono (más corto que el título)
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
        </Tabs>
    );
}
