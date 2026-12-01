/**
 * Prácticas 10 y 11 · Calculadora
 * Interfaz de la calculadora: resultado arriba y las filas de teclas de FILAS_TECLAS.
 * La lógica se añade en el hook useCalculadora.
 */
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import TeclaCalculadora from '../components/TeclaCalculadora';
import { FILAS_TECLAS } from '../constants/calculadora';
import { COLORES_CALC, MEDIDAS_CALC, TIPOGRAFIA_CALC } from '../theme/calculadora';

export default function CalculadoraScreen() {
  const [resultado, setResultado] = useState('0');

  // TEMPORAL: muestra la tecla pulsada; en el paso siguiente lo sustituye el hook
  function pulsar(texto: string) {
    setResultado(texto);
  }

  return (
    <SafeAreaView style={styles.pantalla}>
      <StatusBar style="light" />

      <Text style={styles.resultado} numberOfLines={1} adjustsFontSizeToFit>
        {resultado}
      </Text>

      <View style={styles.teclado}>
        {FILAS_TECLAS.map((fila, indiceFila) => (
          <View key={indiceFila} style={styles.fila}>
            {fila.map(tecla => (
              <TeclaCalculadora
                key={tecla.texto} // el texto no se repite en el teclado: sirve de key
                texto={tecla.texto}
                tipo={tecla.tipo}
                ancha={tecla.ancha}
                onPress={pulsar}
              />
            ))}
          </View>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  pantalla: {
    flex: 1,
    backgroundColor: COLORES_CALC.fondo,
    padding: MEDIDAS_CALC.padding,
    justifyContent: 'flex-end', // empuja resultado y teclado hacia abajo, como en la figura
  },
  resultado: {
    ...TIPOGRAFIA_CALC.resultado,
    color: COLORES_CALC.texto,
    textAlign: 'right',
    marginBottom: MEDIDAS_CALC.margenResultado,
  },
  teclado: {
    gap: MEDIDAS_CALC.gap,  // separación entre filas
    alignItems: 'center',   // centra las filas si las teclas llegan al tamaño máximo
  },
  fila: {
    flexDirection: 'row',
    gap: MEDIDAS_CALC.gap,  // separación entre teclas
  },
});