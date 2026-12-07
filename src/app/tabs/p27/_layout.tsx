/**
 * Navegador de la práctica 27 · Tabs combinadas con Stack.
 * Barra de pestañas con Inicio y Perfil. Cada `name` es una carpeta con su propio Stack,
 * así que lo que se abre en una pestaña no afecta a la otra.
 */
import { Ionicons } from "@react-native-vector-icons/ionicons";
import { Tabs } from "expo-router";

export default function TabsP27Layout() {
    return (
        <Tabs
            screenOptions={{
                headerShown: false, // la cabecera la pone el Stack de cada pestaña: si no, saldrían dos
                tabBarActiveTintColor: "#2b6cb0", // texto e icono de la pestaña seleccionada
            }}
        >
            <Tabs.Screen
                name="inicio"
                options={{
                    title: "Inicio",
                    // focused: true en la pestaña activa → icono relleno; en la otra, solo el contorno
                    tabBarIcon: ({ color, size, focused }) => (
                        <Ionicons name={focused ? "home" : "home-outline"} color={color} size={size} />
                    ),
                }}
            />
            <Tabs.Screen
                name="perfil"
                options={{
                    title: "Perfil",
                    tabBarIcon: ({ color, size, focused }) => (
                        <Ionicons name={focused ? "person" : "person-outline"} color={color} size={size} />
                    ),
                }}
            />
        </Tabs>
    );
}
