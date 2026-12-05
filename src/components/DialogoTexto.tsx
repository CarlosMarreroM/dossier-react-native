/**
 * Componente DialogoTexto (práctica 13).
 * Diálogo hecho con `Modal` y `TextInput` para pedir un texto en Android e iOS
 * Es controlado: la pantalla guarda el texto (`valor`, `onChangeText`) y decide qué
 * hacer al aceptar o cancelar. `error` muestra un aviso debajo del campo.
 */
import {
    KeyboardAvoidingView,
    Modal,
    Platform,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";
import BotonControl from "./BotonControl";

type Props = {
    visible: boolean;
    titulo: string;
    valor: string;
    onChangeText: (texto: string) => void;
    onAceptar: () => void;
    onCancelar: () => void;
    placeholder?: string;
    error?: string;
};

export default function DialogoTexto({
    visible,
    titulo,
    valor,
    onChangeText,
    onAceptar,
    onCancelar,
    placeholder,
    error,
}: Props) {
    return (
        <Modal
            visible={visible} // el padre decide si se ve
            transparent // deja ver la pantalla de detrás (oscurecida por `fondo`)
            animationType="fade"
            onRequestClose={onCancelar} // botón «atrás» de Android = cancelar
        >
            <KeyboardAvoidingView
                style={styles.fondo}
                behavior={Platform.OS === "ios" ? "padding" : undefined} // en iOS sube el diálogo para que el teclado no lo tape
            >
                <View style={styles.caja}>
                    <Text style={styles.titulo}>{titulo}</Text>

                    <TextInput
                        style={styles.campo}
                        value={valor} // controlado: muestra lo que guarda la pantalla
                        onChangeText={onChangeText} // cada letra escrita actualiza ese estado
                        placeholder={placeholder}
                        autoFocus // abre el teclado al mostrarse
                        autoCapitalize="none" // si no, iOS escribe «Red»
                        autoCorrect={false} // si no, corrige «lightblue» a otra palabra
                        returnKeyType="done"
                        onSubmitEditing={onAceptar} // la tecla «Intro» del teclado también acepta
                    />

                    {error ? <Text style={styles.error}>{error}</Text> : null}

                    <View style={styles.botones}>
                        <BotonControl titulo="Cancelar" onPress={onCancelar} />
                        <BotonControl titulo="Aceptar" onPress={onAceptar} />
                    </View>
                </View>
            </KeyboardAvoidingView>
        </Modal>
    );
}

const styles = StyleSheet.create({
    fondo: {
        flex: 1,
        justifyContent: "center",
        padding: 24,
        backgroundColor: "#0008", // negro con transparencia (el último dígito es la opacidad)
    },
    caja: {
        padding: 20,
        gap: 12,
        backgroundColor: "white",
        borderRadius: 12,
    },
    titulo: {
        fontSize: 18,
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
    error: {
        color: "#c62828",
    },
    botones: {
        flexDirection: "row",
        justifyContent: "flex-end",
        gap: 12,
    },
});
