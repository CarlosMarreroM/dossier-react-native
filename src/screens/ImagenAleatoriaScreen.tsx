/**
 * Práctica 9.1 · Imagen aleatoria
 * Muestra una imagen de una colección local y, al pulsar el botón,
 * elige otra al azar con Math.random y la guarda como índice en un estado.
 */
import { useState } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import type { ImageSourcePropType } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import BotonControl from '../components/BotonControl';

type ImagenLocal = {
  nombre: string;
  source: ImageSourcePropType; // tipo de lo que devuelve require() para una imagen
};

// Cada require lleva su ruta escrita tal cual: Metro tiene que conocer los archivos al compilar
const IMAGENES: ImagenLocal[] = [
  { nombre: 'Imagen 1', source: require('../../assets/images/aleatorias/imagen1.png') },
  { nombre: 'Imagen 2', source: require('../../assets/images/aleatorias/imagen2.png') },
  { nombre: 'Imagen 3', source: require('../../assets/images/aleatorias/imagen3.webp') },
  { nombre: 'Imagen 4', source: require('../../assets/images/aleatorias/imagen4.jpg') },
];

export default function ImagenAleatoriaScreen() {
  const [indice, setIndice] = useState(0); // posición de la imagen que se muestra

  function elegirAleatoria() {
    let nuevo: number;
    do {
      nuevo = Math.floor(Math.random() * IMAGENES.length); // entero entre 0 y length - 1
    } while (nuevo === indice && IMAGENES.length > 1);    // repite si sale la misma
    setIndice(nuevo);
  }

  const elegida = IMAGENES[indice];

  return (
    <SafeAreaView style={styles.pantalla}>
      <Text style={styles.titulo}>Práctica 9.1 · Imagen aleatoria</Text>

      <View style={styles.escenario}>
        <Image source={elegida.source} style={styles.imagen} resizeMode="cover" />
        <Text style={styles.info}>
          {elegida.nombre} ({indice + 1} de {IMAGENES.length})
        </Text>
        <BotonControl titulo="Imagen aleatoria" onPress={elegirAleatoria} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  pantalla: {
    flex: 1,
    backgroundColor: '#b9b9b9',
    padding: 20,
  },
  titulo: {
    fontSize: 20,
    textAlign: 'center',
    marginBottom: 12,
  },
  escenario: {
    flex: 1,
    backgroundColor: '#fbfbfb',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
    padding: 10,
  },
  imagen: {
    width: 250,
    height: 250,
    borderRadius: 12,
  },
  info: {
    fontSize: 16,
    fontWeight: 'bold',
  },
});