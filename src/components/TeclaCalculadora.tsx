/**
 * Componente TeclaCalculadora (prácticas 10 y 11).
 * Tecla redonda de la calculadora hecha con TouchableOpacity; su tamaño se adapta al ancho de pantalla.
 * Props: `texto`, `tipo` ('numero' | 'funcion' | 'operador', define el color),
 * `ancha` (ocupa el sitio de dos teclas, como el 0), `activa` (operador elegido, colores invertidos)
 * y `onPress`, que recibe el texto de la tecla.
 */
import { StyleSheet, Text, TouchableOpacity, useWindowDimensions } from "react-native";
import type { TipoTecla } from "../constants/calculadora";
import {
    ESTILO_OPERADOR_ACTIVO,
    ESTILO_TECLA,
    MEDIDAS_CALC,
    TIPOGRAFIA_CALC,
} from "../theme/calculadora";

type Props = {
    texto: string;
    tipo?: TipoTecla;
    ancha?: boolean;
    activa?: boolean;
    onPress: (texto: string) => void;
};

export default function TeclaCalculadora({
    texto,
    tipo = "numero",
    ancha = false,
    activa = false,
    onPress,
}: Props) {
    const { width } = useWindowDimensions(); // ancho actual de la pantalla, en unidades lógicas
    const { padding, gap, ladoMaximo } = MEDIDAS_CALC;
    const lado = Math.min(ladoMaximo, (width - padding * 2 - gap * 3) / 4); // 4 teclas y 3 huecos por fila
    const colores = activa ? ESTILO_OPERADOR_ACTIVO : ESTILO_TECLA[tipo]; // activa: colores invertidos

    return (
        <TouchableOpacity
            onPress={() => onPress(texto)} // la tecla avisa de cuál es: un solo manejador para todas
            activeOpacity={0.7}
            style={[
                styles.tecla,
                {
                    width: ancha ? lado * 2 + gap : lado, // la ancha ocupa dos teclas más el hueco entre ellas
                    height: lado,
                    borderRadius: lado / 2, // la mitad del lado: círculo (o píldora si es ancha)
                    backgroundColor: colores.fondo,
                },
                ancha && [styles.teclaAncha, { paddingLeft: lado * 0.38 }], // el 0 va a la izquierda
            ]}
        >
            <Text style={[styles.texto, { color: colores.texto }]}>{texto}</Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    tecla: {
        justifyContent: "center",
        alignItems: "center",
    },
    teclaAncha: {
        alignItems: "flex-start",
    },
    texto: {
        ...TIPOGRAFIA_CALC.tecla,
    },
});