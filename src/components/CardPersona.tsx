/**
 * Componente CardPersona (práctica 17).
 * Tarjeta con el nombre, la altura (cm) y el peso (kg) de una persona, guardados en su propio estado.
 * Recibe su `id` y la función `onEliminar`, a la que avisa con su id cuando se pulsa «Eliminar».
 */
import { useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";
import BotonControl from "./BotonControl";

type Props = {
    id: number;
    onEliminar: (id: number) => void; // la pone el padre; la tarjeta solo la llama
};

export default function CardPersona({ id, onEliminar }: Props) {
    // estado local: cada tarjeta tiene sus propios valores, independientes de las demás
    const [nombre, setNombre] = useState("");
    const [altura, setAltura] = useState(""); // en centímetros, como texto (lo que da el TextInput)
    const [peso, setPeso] = useState(""); // en kilos, como texto

    return (
        <View style={styles.tarjeta}>
            <View style={styles.cabecera}>
                <Text style={styles.titulo}>Persona {id}</Text>
                <BotonControl
                    titulo="Eliminar"
                    onPress={() => onEliminar(id)} // avisa al padre de cuál borrar
                />
            </View>

            <Text style={styles.etiqueta}>Nombre</Text>
            <TextInput
                style={styles.campo}
                value={nombre}
                onChangeText={setNombre}
                placeholder="Saso"
            />

            <View style={styles.fila}>
                <View style={styles.columna}>
                    <Text style={styles.etiqueta}>Altura (cm)</Text>
                    <TextInput
                        style={styles.campo}
                        value={altura}
                        onChangeText={setAltura}
                        placeholder="175"
                        keyboardType="number-pad" // centímetros enteros: sin coma ni punto
                        maxLength={3}
                    />
                </View>
                <View style={styles.columna}>
                    <Text style={styles.etiqueta}>Peso (kg)</Text>
                    <TextInput
                        style={styles.campo}
                        value={peso}
                        onChangeText={setPeso}
                        placeholder="70,5"
                        keyboardType="decimal-pad" // permite decimales
                        maxLength={5}
                    />
                </View>
            </View>

            <Text style={styles.imc}>IMC: —</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    tarjeta: {
        padding: 16,
        gap: 8,
        backgroundColor: "#eef4ff",
        borderRadius: 12,
        borderWidth: 1,
        borderColor: "#c5d6f2",
    },
    cabecera: {
        flexDirection: "row", // título a la izquierda y botón a la derecha
        justifyContent: "space-between",
        alignItems: "center",
    },
    titulo: {
        fontSize: 18,
        fontWeight: "bold",
    },
    etiqueta: {
        fontSize: 14,
        fontWeight: "bold",
    },
    campo: {
        borderWidth: 1,
        borderColor: "#999",
        borderRadius: 8,
        paddingHorizontal: 12,
        paddingVertical: 8,
        fontSize: 16,
        backgroundColor: "white",
    },
    fila: {
        flexDirection: "row", // altura y peso uno al lado del otro
        gap: 12,
    },
    columna: {
        flex: 1, // las dos columnas se reparten el ancho a partes iguales
        gap: 8,
    },
    imc: {
        fontSize: 16,
        fontWeight: "bold",
        marginTop: 4,
    },
});
