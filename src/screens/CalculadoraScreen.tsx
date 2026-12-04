/**
 * Prácticas 10 y 11 · Calculadora
 * Interfaz de la calculadora: resultado arriba y las filas de teclas de FILAS_TECLAS.
 * La lógica está en el hook useCalculadora; esta pantalla solo pinta.
 */
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import TeclaCalculadora from '../components/TeclaCalculadora';
import { FILAS_TECLAS } from '../constants/calculadora';
import { COLORES_CALC, MEDIDAS_CALC, TIPOGRAFIA_CALC } from '../theme/calculadora';
import useCalculadora from '../hooks/useCalculadora';

export default function CalculadoraScreen() {

const { numero, operacionPendiente, operadorActivo, pulsar } = useCalculadora();

  return (
    <SafeAreaView style={styles.pantalla}>
      <StatusBar style="light" />

      <Text style={styles.pendiente} numberOfLines={1}>
        {operacionPendiente}
      </Text>

      <Text style={styles.resultado} numberOfLines={1} adjustsFontSizeToFit>
        {numero}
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
                activa={tecla.texto === operadorActivo} // solo la tecla del operador elegido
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

  pendiente: {
    ...TIPOGRAFIA_CALC.pendiente,
    color: COLORES_CALC.textoSecundario,
    textAlign: "right",
    minHeight: TIPOGRAFIA_CALC.pendiente.lineHeight, // reserva la línea aunque esté vacía
},
});