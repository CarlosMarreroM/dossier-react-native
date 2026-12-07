/**
 * Drawer de la práctica 26 · Aplicación de mascotas.
 * Menú lateral con dos opciones, Gatos y Perros, cada una con su icono (`drawerIcon`).
 * Con `drawerContent`, el menú muestra arriba una foto redonda y el título «Mascotas».
 * La carpeta (menu) es un grupo: no aparece en la URL, así que quedan /drawer/p26/gatos y /drawer/p26/perros.
 */
import { MaterialDesignIcons } from "@react-native-vector-icons/material-design-icons";
import {
    Drawer,
    DrawerContentScrollView,
    DrawerItemList,
    type DrawerContentComponentProps,
} from "expo-router/drawer";
import { Image, StyleSheet, Text, View } from "react-native";
import { COLORES_MASCOTAS } from "../../../../theme/mascotas";

const FOTO_MENU = "https://images.dog.ceo/breeds/samoyed/n02111889_1402.jpg"; // samoyedo, como en la figura del dossier
const TAMANO_FOTO = 100;

// Contenido propio del menú: foto y título arriba y, debajo, las opciones del Drawer
function ContenidoMenu(props: DrawerContentComponentProps) {
    return (
        <DrawerContentScrollView>
            <View style={styles.cabeceraMenu}>
                <Image source={{ uri: FOTO_MENU }} style={styles.foto} />
                <Text style={styles.titulo}>Mascotas</Text>
            </View>
            {/* Crea los enlaces a Gatos y Perros, con sus iconos. Sin esta línea, el menú no tendría opciones */}
            <DrawerItemList {...props} />
        </DrawerContentScrollView>
    );
}

export default function DrawerP26Layout() {
    return (
        <Drawer
            drawerContent={(props) => <ContenidoMenu {...props} />} // prop del navegador, no de screenOptions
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

const styles = StyleSheet.create({
    cabeceraMenu: {
        alignItems: "center", // foto y título centrados
        gap: 8,
        paddingVertical: 20,
        marginBottom: 8,
        borderBottomWidth: 1, // línea que separa la cabecera de las opciones
        borderBottomColor: "#e5e5e5",
    },
    foto: {
        width: TAMANO_FOTO,
        height: TAMANO_FOTO,
        borderRadius: TAMANO_FOTO / 2, // círculo
    },
    titulo: {
        fontSize: 16,
        color: COLORES_MASCOTAS.textoSecundario,
    },
});
