/**
 * Componente EstadoPeticion (práctica 28).
 * Lo que se ve cuando una petición no tiene datos que enseñar: la rueda de carga,
 * un error de conexión o el aviso de que no hay resultados.
 * Props: `tipo` ("cargando", "error" o "vacio"), `mensaje` y, opcional, `onReintentar`,
 * que añade un botón para repetir la petición.
 */
import { MaterialDesignIcons } from "@react-native-vector-icons/material-design-icons";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { COLORES_POKEMON } from "../theme/pokemon";
import BotonControl from "./BotonControl";

type Props = {
    tipo: "cargando" | "error" | "vacio";
    mensaje: string;
    onReintentar?: () => void;
};

export default function EstadoPeticion({ tipo, mensaje, onReintentar }: Props) {
    return (
        <View style={styles.contenedor}>
            {tipo === "cargando" ? (
                <ActivityIndicator size="large" color={COLORES_POKEMON.principal} /> // la rueda que gira
            ) : (
                <MaterialDesignIcons
                    name={tipo === "error" ? "wifi-off" : "pokeball"}
                    size={56}
                    color={COLORES_POKEMON.textoSecundario}
                />
            )}
            <Text style={styles.mensaje}>{mensaje}</Text>
            {/* Solo si la pantalla pasa la función */}
            {onReintentar && <BotonControl titulo="Reintentar" onPress={onReintentar} />}
        </View>
    );
}

const styles = StyleSheet.create({
    contenedor: {
        flex: 1, // ocupa todo el hueco para quedar centrado en la pantalla
        alignItems: "center",
        justifyContent: "center",
        gap: 12,
        padding: 24,
    },
    mensaje: {
        fontSize: 17,
        textAlign: "center",
        color: COLORES_POKEMON.textoSecundario,
    },
});
