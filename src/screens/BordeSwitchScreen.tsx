/**
 * Práctica 14 · Borde activado por Switch
 * Un `Switch` con el indicador marrón (desactivado) o naranja (activado).
 * Al activarlo aparece un borde rojo alrededor de la pantalla; al desactivarlo, desaparece.
 */
import { useState } from "react";
import { StyleSheet, Switch, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const GROSOR_BORDE = 8;

export default function BordeSwitchScreen() {
    const [activo, setActivo] = useState(false); // ¿está encendido el Switch?

    return (
        <SafeAreaView style={styles.pantalla}>
            <View
                style={[
                    styles.marco,
                    { borderColor: activo ? "red" : "transparent" }, // el grosor no cambia: solo se ve u oculta el color
                ]}
            >
                <Text style={styles.titulo}>
                    Práctica 14 · Borde activado por Switch
                </Text>

                <View style={styles.centro}>
                    <Switch
                        value={activo} // controlado: muestra lo que guarda el estado
                        onValueChange={setActivo} // recibe true o false al pulsarlo
                        thumbColor={activo ? "orange" : "brown"} // color del círculo según el estado
                        style={styles.interruptor}
                    />
                    <Text style={styles.info}>
                        Borde {activo ? "activado" : "desactivado"}
                    </Text>
                </View>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    pantalla: {
        flex: 1,
        backgroundColor: "white",
    },
    marco: {
        flex: 1, // ocupa toda la zona segura, así el borde rodea la pantalla
        padding: 20,
        borderWidth: GROSOR_BORDE, // siempre el mismo grosor: el contenido no se mueve al activarlo
    },
    titulo: {
        fontSize: 20,
        textAlign: "center",
    },
    centro: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        gap: 16,
    },
    interruptor: {
        alignSelf: "center", // en iOS, Switch trae alignSelf: "flex-start" y se iría a la izquierda
    },
    info: {
        fontSize: 18,
        fontWeight: "bold",
    },
});
