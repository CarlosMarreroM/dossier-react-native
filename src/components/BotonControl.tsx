/**
 * Componente BotonControl (práctica 8, ampliado en la práctica 9).
 * Botón personalizado con TouchableOpacity, reutilizable en varias pantallas.
 * Recibe el texto (`titulo`) y la función que se ejecuta al pulsar (`onPress`).
 * P9: prop opcional `activo` que resalta el botón de la opción seleccionada.
 */
import { StyleSheet, Text, TouchableOpacity } from 'react-native';

type Props = {
  titulo: string;
  onPress: () => void;
  activo?: boolean;
};

export default function BotonControl({ titulo, onPress, activo = false }: Props) {
  return (
    <TouchableOpacity
      style={[styles.boton, activo && styles.botonActivo]} // si activo es false, se ignora
      onPress={onPress}
      activeOpacity={0.6}
    >
      <Text style={styles.texto}>{titulo}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  boton: {
    backgroundColor: '#222',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  botonActivo: {
    backgroundColor: '#1e6fd9', // azul para la opción seleccionada
  },
  texto: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
});