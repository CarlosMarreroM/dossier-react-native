/**
 * Componente CardPersona (práctica 17).
 * Tarjeta con el nombre, la altura (cm) y el peso (kg) de una persona, guardados en su propio estado.
 * Recibe su `id` y la función `onEliminar`, a la que avisa con su id cuando se pulsa «Eliminar».
 * Calcula el IMC (peso / altura²) solo si los datos son válidos y muestra su categoría según la OMS.
 */
import { useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";
import BotonControl from "./BotonControl";

const ALTURA_MIN = 50; // cm; por debajo seguramente se ha escrito en metros (1,75 → «1»)
const ALTURA_MAX = 250; // cm

type Props = {
    id: number;
    onEliminar: (id: number) => void; // la pone el padre; la tarjeta solo la llama
};

// convierte el IMC en el texto que se enseña, con su categoría de la OMS
function describirImc(imc: number) {
    const redondeado = Math.round(imc * 10) / 10; // 24.96 → 25, para que número y categoría coincidan
    const valor = redondeado.toFixed(1).replace(".", ","); // 25 → "25,0"

    if (redondeado < 18.5) return { valor, categoria: "Bajo peso", color: "#b8860b" };
    if (redondeado < 25) return { valor, categoria: "Normal", color: "#2e7d32" };
    if (redondeado < 30) return { valor, categoria: "Sobrepeso", color: "#ef6c00" };
    return { valor, categoria: "Obesidad", color: "#c62828" };
}

export default function CardPersona({ id, onEliminar }: Props) {
    // estado local: cada tarjeta tiene sus propios valores, independientes de las demás
    const [nombre, setNombre] = useState("");
    const [altura, setAltura] = useState(""); // en centímetros, como texto (lo que da el TextInput)
    const [peso, setPeso] = useState(""); // en kilos, como texto

    // valores derivados: se recalculan en cada render a partir del estado, no se guardan aparte
    const alturaCm = Number(altura); // "175" → 175, "" → 0
    const pesoKg = Number(peso.replace(",", ".")); // "70,5" → 70.5 (Number no entiende la coma)

    let aviso = "";
    if (altura === "" || peso === "") {
        aviso = "Escribe la altura y el peso";
    } else if (Number.isNaN(alturaCm) || alturaCm < ALTURA_MIN || alturaCm > ALTURA_MAX) {
        aviso = `La altura tiene que estar entre ${ALTURA_MIN} y ${ALTURA_MAX} cm`;
    } else if (Number.isNaN(pesoKg) || pesoKg <= 0) {
        aviso = "El peso tiene que ser mayor que 0"; // evita un IMC de 0 o NaN
    }

    const alturaM = alturaCm / 100; // la fórmula usa metros: 175 → 1.75
    // solo se divide si no hay aviso: la altura ya es como mínimo 0,5 m, nunca 0
    const resultado = aviso === "" ? describirImc(pesoKg / (alturaM * alturaM)) : null;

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

            {resultado === null ? (
                <Text style={styles.aviso}>{aviso}</Text>
            ) : (
                <View style={styles.resultado}>
                    <Text style={styles.imc}>IMC: {resultado.valor}</Text>
                    <Text style={[styles.categoria, { color: resultado.color }]}>
                        {resultado.categoria}
                    </Text>
                </View>
            )}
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
    resultado: {
        flexDirection: "row", // número y categoría en la misma línea
        justifyContent: "space-between",
        alignItems: "center",
        marginTop: 4,
    },
    imc: {
        fontSize: 18,
        fontWeight: "bold",
    },
    categoria: {
        fontSize: 16,
        fontWeight: "bold", // el color llega en línea según la categoría
    },
    aviso: {
        color: "#666",
        fontStyle: "italic",
        marginTop: 4,
    },
});
