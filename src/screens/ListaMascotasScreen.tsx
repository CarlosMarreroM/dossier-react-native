/**
 * Práctica 26 · Aplicación de mascotas
 * Listado con FlatList de las mascotas de una especie. La misma pantalla sirve
 * para las dos opciones del Drawer: recibe la especie por la prop `especie`.
 * Al pulsar una tarjeta, abre su ficha en la ruta dinámica /drawer/p26/[id].
 */
import { router } from "expo-router";
import { FlatList, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import MascotaCard from "../components/MascotaCard";
import { MASCOTAS, type Especie } from "../constants/mascotas";
import { COLORES_MASCOTAS } from "../theme/mascotas";

type Props = {
    especie: Especie;
};

export default function ListaMascotasScreen({ especie }: Props) {
    const mascotas = MASCOTAS.filter((mascota) => mascota.especie === especie); // solo las de esta especie

    return (
        // Sin el borde de arriba: ese hueco ya lo ocupa la cabecera del Drawer
        <SafeAreaView style={styles.pantalla} edges={["bottom", "left", "right"]}>
            <FlatList
                data={mascotas}
                keyExtractor={(item) => String(item.id)} // la clave tiene que ser texto
                renderItem={({ item }) => (
                    <MascotaCard
                        mascota={item}
                        onPress={() =>
                            router.push({
                                pathname: "/drawer/p26/[id]", // la ruta dinámica, tal como se llama el archivo
                                params: { id: String(item.id) }, // rellena el [id]: /drawer/p26/3
                            })
                        }
                    />
                )}
                contentContainerStyle={styles.contenidoLista}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    pantalla: {
        flex: 1,
        backgroundColor: COLORES_MASCOTAS.fondo,
    },
    contenidoLista: {
        padding: 16,
        gap: 12, // separación entre tarjetas
    },
});
