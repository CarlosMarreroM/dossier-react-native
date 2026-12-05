/**
 * Práctica 15 · Completar el formulario
 * Formulario de persona con nombre, edad, casado y jubilado guardados en un único estado.
 * Al enviar se valida el nombre y la edad, y se muestra un resumen con los cuatro campos.
 */
import { useState } from "react";
import { Keyboard, StyleSheet, Switch, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import BotonControl from "../components/BotonControl";

type DatosPersona = {
    nombre: string;
    edad: string; // TextInput siempre devuelve texto; se convierte al validar
    casado: boolean;
    jubilado: boolean;
};

const DATOS_INICIALES: DatosPersona = {
    nombre: "",
    edad: "",
    casado: false,
    jubilado: false,
};

export default function FormularioPersonaScreen() {
    const [datos, setDatos] = useState<DatosPersona>(DATOS_INICIALES); // lo que hay escrito ahora
    const [resumen, setResumen] = useState<DatosPersona | null>(null); // copia de lo enviado (null = aún no se ha enviado)
    const [error, setError] = useState("");

    // K solo puede ser un campo de DatosPersona, y valor tiene que ser del tipo de ese campo
    function cambiarCampo<K extends keyof DatosPersona>(campo: K, valor: DatosPersona[K]) {
        setDatos((actual) => ({ ...actual, [campo]: valor })); // copia el objeto y cambia solo ese campo
        setError(""); // al corregir, el aviso desaparece
    }

    function enviar() {
        Keyboard.dismiss(); // cierra el teclado para que no tape el resumen
        const nombre = datos.nombre.trim();
        const edad = Number(datos.edad); // "42" → 42, "4a" → NaN

        if (nombre === "") {
            setError("Escribe el nombre");
            return;
        }
        // Number("") da 0, por eso se comprueba antes que no esté vacía
        if (datos.edad.trim() === "" || !Number.isInteger(edad) || edad < 0) {
            setError("La edad tiene que ser un número entero");
            return;
        }
        setResumen({ ...datos, nombre, edad: String(edad) }); // guarda una copia limpia (" 042" → "42")
    }

    return (
        <SafeAreaView style={styles.pantalla}>
            <Text style={styles.titulo}>Práctica 15 · Completar el formulario</Text>

            <View style={styles.formulario}>
                <Text style={styles.etiqueta}>Nombre</Text>
                <TextInput
                    style={styles.campo}
                    value={datos.nombre}
                    onChangeText={(v) => cambiarCampo("nombre", v)}
                    placeholder="Ana"
                />

                <Text style={styles.etiqueta}>Edad</Text>
                <TextInput
                    style={styles.campo}
                    value={datos.edad}
                    onChangeText={(v) => cambiarCampo("edad", v)}
                    placeholder="42"
                    keyboardType="number-pad" // teclado solo con números
                    maxLength={3}
                />

                <View style={styles.fila}>
                    <Text style={styles.etiqueta}>Casado</Text>
                    <Switch
                        value={datos.casado} // el campo nuevo de la práctica
                        onValueChange={(v) => cambiarCampo("casado", v)}
                    />
                </View>

                <View style={styles.fila}>
                    <Text style={styles.etiqueta}>Jubilado</Text>
                    <Switch
                        value={datos.jubilado}
                        onValueChange={(v) => cambiarCampo("jubilado", v)}
                    />
                </View>

                {error ? <Text style={styles.error}>{error}</Text> : null}

                <BotonControl titulo="Enviar" onPress={enviar} />
            </View>

            {resumen && ( // solo se pinta después de un envío correcto
                <View style={styles.resumen}>
                    <Text style={styles.resumenTitulo}>Resumen</Text>
                    <Text>Nombre: {resumen.nombre}</Text>
                    <Text>Edad: {resumen.edad} años</Text>
                    <Text>Casado: {resumen.casado ? "Sí" : "No"}</Text>
                    <Text>Jubilado: {resumen.jubilado ? "Sí" : "No"}</Text>
                </View>
            )}
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    pantalla: {
        flex: 1,
        padding: 20,
        gap: 24,
        backgroundColor: "white",
    },
    titulo: {
        fontSize: 20,
        textAlign: "center",
    },
    formulario: {
        gap: 10,
    },
    etiqueta: {
        fontSize: 16,
        fontWeight: "bold",
    },
    campo: {
        borderWidth: 1,
        borderColor: "#999",
        borderRadius: 8,
        paddingHorizontal: 12,
        paddingVertical: 8,
        fontSize: 16,
    },
    fila: {
        flexDirection: "row", // etiqueta a la izquierda y Switch a la derecha
        justifyContent: "space-between",
        alignItems: "center",
    },
    error: {
        color: "#c62828",
    },
    resumen: {
        padding: 16,
        gap: 4,
        backgroundColor: "#eef4ff",
        borderRadius: 8,
    },
    resumenTitulo: {
        fontSize: 18,
        fontWeight: "bold",
    },
});
