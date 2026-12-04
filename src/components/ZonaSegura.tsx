/**
 * Componente ZonaSegura (índice de prácticas).
 * Envuelve una pantalla en un SafeAreaView para que no quede bajo la muesca ni la barra de estado.
 * Se usa en las rutas de las prácticas 4 a 7, que se hicieron cuando aún había cabecera nativa.
 * Props: `children` (la pantalla) y `fondo` (color de la zona segura, el mismo que el de la pantalla).
 */
import type { ReactNode } from "react";
import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type Props = {
    children: ReactNode;
    fondo?: string;
};

export default function ZonaSegura({ children, fondo = "white" }: Props) {
    return (
        <SafeAreaView style={[styles.contenedor, { backgroundColor: fondo }]}>
            {children}
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    contenedor: {
        flex: 1,
    },
});