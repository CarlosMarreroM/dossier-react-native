/**
 * Práctica 32 · Guardar personas
 * Al entrar prepara la tabla `personas` de SQLite. El formulario guarda el nombre con `runAsync`
 * y muestra el id que le ha dado la base y cuántas personas hay guardadas.
 */
import { useEffect, useState } from "react";
import { Keyboard, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import BotonControl from "../components/BotonControl";
import { contarPersonas, insertarPersona, prepararTablaPersonas } from "../db/personas";

export default function GuardarPersonasScreen() {
    const [nombre, setNombre] = useState("");
    const [total, setTotal] = useState<number | null>(null); // null hasta que la tabla está lista
    const [mensaje, setMensaje] = useState("");

    // Cada vez que se entra en la pantalla: crear la tabla (si no existe) y contar las filas
    useEffect(() => {
        prepararTablaPersonas()
            .then(contarPersonas)
            .then(setTotal)
            .catch(() => setMensaje("No se ha podido preparar la base de datos."));
    }, []);

    async function guardar() {
        Keyboard.dismiss();
        const limpio = nombre.trim();
        if (limpio === "") {
            setMensaje("Escribe un nombre.");
            return;
        }

        try {
            const id = await insertarPersona(limpio);
            const nuevoTotal = await contarPersonas(); // se vuelve a preguntar a la base, no se suma 1 a mano
            setTotal(nuevoTotal);
            setNombre(""); // deja el campo listo para la siguiente persona
            setMensaje(`Guardada «${limpio}» con id ${id}.`);
        } catch {
            setMensaje("No se ha podido guardar la persona.");
        }
    }

    return (
        <SafeAreaView style={styles.pantalla}>
            <Text style={styles.titulo}>Práctica 32 · Guardar personas</Text>

            <View style={styles.formulario}>
                <Text style={styles.etiqueta}>Nombre</Text>
                <TextInput
                    style={styles.campo}
                    value={nombre}
                    onChangeText={setNombre}
                    placeholder="Alicia"
                    returnKeyType="done"
                    onSubmitEditing={guardar} // la tecla «Hecho» del teclado también guarda
                />
                {/* Sin la tabla preparada, el botón no aparece */}
                {total !== null && <BotonControl titulo="Guardar" onPress={guardar} />}
            </View>

            <Text style={styles.info}>
                {total === null ? "Preparando la base de datos…" : `Personas guardadas: ${total}`}
            </Text>
            {mensaje !== "" && <Text style={styles.mensaje}>{mensaje}</Text>}
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    pantalla: {
        flex: 1,
        padding: 20,
    },
    titulo: {
        fontSize: 20,
        textAlign: "center",
    },
    formulario: {
        gap: 10,
        marginTop: 24,
        alignItems: "flex-start", // el botón no se estira a todo el ancho
    },
    etiqueta: {
        fontSize: 16,
        fontWeight: "bold",
    },
    campo: {
        alignSelf: "stretch", // el campo sí ocupa todo el ancho
        borderWidth: 1,
        borderColor: "#999",
        borderRadius: 8,
        padding: 10,
        fontSize: 16,
    },
    info: {
        fontSize: 18,
        marginTop: 24,
    },
    mensaje: {
        fontSize: 16,
        marginTop: 8,
        color: "#333",
    },
});
