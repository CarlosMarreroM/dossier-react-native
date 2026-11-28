/**
 * Práctica 9 · Distribución, alineación e imágenes
 * Cambia justifyContent escribiéndolo en un TextInput y alignItems con botones,
 * y muestra el efecto sobre tres imágenes (una local con require y dos remotas).
 */
import { useState } from 'react';
import { Image, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import BotonControl from '../components/BotonControl';

const VALORES_JUSTIFY = [
  'flex-start',
  'center',
  'flex-end',
  'space-between',
  'space-around',
  'space-evenly',
] as const;
type Justify = (typeof VALORES_JUSTIFY)[number]; // tipo unión: 'flex-start' | 'center' | ...

const VALORES_ALIGN = ['flex-start', 'center', 'flex-end', 'stretch'] as const;
type Align = (typeof VALORES_ALIGN)[number];

// Type guard: si devuelve true, TypeScript sabe que el texto es un Justify
function esJustifyValido(texto: string): texto is Justify {
  return (VALORES_JUSTIFY as readonly string[]).includes(texto);
}

export default function AlineacionScreen() {
  const [texto, setTexto] = useState('center');              // lo que hay escrito en el campo
  const [justify, setJustify] = useState<Justify>('center'); // último valor válido aplicado
  const [align, setAlign] = useState<Align>('center');

  function cambiarTexto(nuevo: string) {
    setTexto(nuevo);
    const limpio = nuevo.trim().toLowerCase();
    if (esJustifyValido(limpio)) setJustify(limpio); // solo se aplica si es un valor válido
  }

  const textoValido = esJustifyValido(texto.trim().toLowerCase());

  return (
    <SafeAreaView style={styles.pantalla}>
      <Text style={styles.titulo}>Práctica 9 · Alineación e imágenes</Text>

      <Text style={styles.etiqueta}>justifyContent:</Text>
      <TextInput
        style={[styles.campo, !textoValido && styles.campoError]} // borde rojo si no es válido
        value={texto}
        onChangeText={cambiarTexto}
        placeholder="center, space-around..."
        autoCapitalize="none" // evita que el teclado ponga «Center»
        autoCorrect={false}
      />
      {!textoValido && (
        <Text style={styles.aviso}>
          «{texto}» no es válido. Usa: {VALORES_JUSTIFY.join(', ')}
        </Text>
      )}

      <Text style={styles.etiqueta}>alignItems:</Text>
      <View style={styles.controles}>
        {VALORES_ALIGN.map(valor => (
          <BotonControl
            key={valor}
            titulo={valor}
            activo={valor === align}
            onPress={() => setAlign(valor)}
          />
        ))}
      </View>

      <Text style={styles.activo}>
        Activo → justifyContent: {justify} · alignItems: {align}
      </Text>

      <View style={[styles.escenario, { justifyContent: justify, alignItems: align }]}>
        <Image source={require('../../assets/images/icon.png')} style={styles.imagen} />
        <Image source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }} style={styles.imagen} />
        <Image source={{ uri: 'https://picsum.photos/id/237/200' }} style={styles.imagen} />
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
  etiqueta: {
    fontWeight: 'bold',
    marginBottom: 4,
  },
  campo: {
    backgroundColor: 'white',
    borderWidth: 2,
    borderColor: '#222',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginBottom: 4,
  },
  campoError: {
    borderColor: 'crimson',
  },
  aviso: {
    color: 'crimson',
    fontSize: 12,
    marginBottom: 4,
  },
  controles: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 8,
  },
  activo: {
    fontSize: 14,
    fontStyle: 'italic',
    marginBottom: 8,
  },
  escenario: {
    flex: 1,               // ocupa el resto de la pantalla para que se vea justifyContent
    flexWrap: 'nowrap',    // lo pide el enunciado: todo en una sola columna
    backgroundColor: '#fbfbfb',
    padding: 10,
  },
  imagen: {
    width: 80,
    height: 80,
    borderWidth: 1,
    borderColor: '#999',
  },
});