/**
 * Práctica 24 · Drawer con tareas y «About»
 * Pantalla «Acerca de» del Drawer: un círculo con mis iniciales, mi nombre
 * y una tarjeta con el curso, el centro y la asignatura.
 */
import { Ionicons } from "@react-native-vector-icons/ionicons";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const COLOR_PRINCIPAL = "#216c76";

// Una fila de la tarjeta por dato: así añadir uno nuevo es añadir una línea aquí
const DATOS = [
    { icono: "school-outline", etiqueta: "Curso", valor: "2.º DAM" },
    { icono: "business-outline", etiqueta: "Centro", valor: "IES Telesforo Bravo" },
    { icono: "phone-portrait-outline", etiqueta: "Asignatura", valor: "Programación de aplicaciones móviles" },
] as const; // as const: TypeScript guarda los nombres exactos de los iconos, no un string cualquiera

export default function AboutScreen() {
    return (
        // Sin el borde de arriba: ese hueco ya lo ocupa la cabecera del Drawer
        <SafeAreaView style={styles.pantalla} edges={["bottom", "left", "right"]}>
            <View style={styles.avatar}>
                <Text style={styles.iniciales}>CM</Text>
            </View>
            <Text style={styles.nombre}>Carlos Marrero Martín</Text>

            <View style={styles.tarjeta}>
                {DATOS.map((dato, indice) => (
                    <View
                        key={dato.etiqueta}
                        style={[styles.fila, indice > 0 && styles.filaConBorde]} // línea de separación salvo en la primera
                    >
                        <Ionicons name={dato.icono} size={24} color={COLOR_PRINCIPAL} />
                        <View style={styles.textos}>
                            <Text style={styles.etiqueta}>{dato.etiqueta}</Text>
                            <Text style={styles.valor}>{dato.valor}</Text>
                        </View>
                    </View>
                ))}
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    pantalla: {
        flex: 1,
        alignItems: "center",
        paddingTop: 40,
        paddingHorizontal: 20,
        backgroundColor: "#f2f4f5",
    },
    avatar: {
        width: 110,
        height: 110,
        borderRadius: 55, // la mitad del lado: círculo
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: COLOR_PRINCIPAL,
    },
    iniciales: {
        fontSize: 40,
        fontWeight: "bold",
        color: "white",
    },
    nombre: {
        marginTop: 16,
        marginBottom: 28,
        fontSize: 24,
        fontWeight: "bold",
    },
    tarjeta: {
        alignSelf: "stretch", // ocupa todo el ancho aunque la pantalla centre a sus hijos
        borderRadius: 12,
        backgroundColor: "white",
    },
    fila: {
        flexDirection: "row", // icono a la izquierda, textos a la derecha
        alignItems: "center",
        gap: 16,
        paddingVertical: 14,
        paddingHorizontal: 16,
    },
    filaConBorde: {
        borderTopWidth: 1,
        borderTopColor: "#e5e5e5",
    },
    textos: {
        flex: 1, // el texto largo de la asignatura salta de línea en vez de salirse
    },
    etiqueta: {
        fontSize: 13,
        color: "#888",
    },
    valor: {
        fontSize: 17,
    },
});
