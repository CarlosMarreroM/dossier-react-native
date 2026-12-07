/**
 * Práctica 26 · Aplicación de mascotas
 * Listado con FlatList de las mascotas de una especie. La misma pantalla sirve
 * para las dos opciones del Drawer: recibe la especie por la prop `especie`.
 */
import { FlatList, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import MascotaCard from "../components/MascotaCard";
import { COLORES_MASCOTAS, MASCOTAS, type Especie } from "../constants/mascotas";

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
                renderItem={({ item }) => <MascotaCard mascota={item} />}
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
