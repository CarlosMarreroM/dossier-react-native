# Dossier React Native con Expo – 2.º DAM

**Alumno:** Carlos Marrero Martín
**Módulo:** Programación Multimedia y Dispositivos Móviles

## Cómo ejecutar

1. `npm install`
2. Lanzar en los emuladores (no hace falta abrirlos antes, Expo los arranca):
   - Android: `npm run android`
   - iOS: `npm run ios`
   - Los dos a la vez: `npm run emuladores`

La app se abre en un índice (`src/app/index.tsx`) con una tarjeta por práctica. Para volver al índice: botón o gesto de atrás en Android; en iOS, deslizar desde el borde izquierdo.

## Estado de las prácticas

| Práctica | Descripción | Estado |
|---|---|---|
| 1 | Hola mundo | ✅ |
| 2 | Contador con dos botones | ✅ |
| 3 | InicioScreen y estilos separados | ✅ |
| 4 | PrincipalScreen con tres cajas | ✅ |
| 5 | Modificar flex dinámicamente | ✅ |
| 6 | Sustituir los botones por componentes táctiles | ✅ |
| 7 | Nombre y estilos personalizados | ✅ |
| 8 | Círculos dinámicos | ✅ |
| 9 | Distribución, alineación e imágenes | ✅ |
| 9.1 | Imagen aleatoria | ✅ |
| 10 | Calculadora | ✅ |
| 11 | Hook personalizado para la calculadora | ✅ |
| 12 | Color aleatorio con confirmación | ✅ |
| 13 | Introducir el color | ✅ |
| 14 | Borde activado por Switch | ✅ |
| 15 | Completar el formulario | ✅ |
| 16 | Lista de productos | ✅ |
| 17 | Tarjetas para calcular el IMC | ✅ |
| 18 | Diario de emociones | ✅ |
| 19 | Insertar emoticonos en el texto | ✅ |
| 20 | Primer Stack | ✅ |
| 21 | Stack con tres pantallas | ✅ |
| 22 | Personalizar la cabecera | ✅ |
| 23 | Lista de tareas | ✅ |
| 24 | Drawer con tareas y «About» | ✅ |
| 25 | Personalización y orientación del Drawer | ✅ |
| 26 | Aplicación de mascotas | ✅ |
| 27 | Tabs combinadas con Stack | ✅ |
| 28 | Aplicación Pokémon | ✅ |
| 29 | Localización del dispositivo | ✅ |
| 30 | Historial de ubicaciones | ✅ |
| 31 | Contenido web y noticias | ✅ |
| 32 | Guardar personas | ✅ |
| 33 | Recuperar personas | ✅ |
| 34 | Tienda de productos | ✅ |
| 35 | Crear categorías | ✅ |
| 36 | Asignar categorías a productos | ✅ |
| 37 | Mostrar las categorías | ✅ |

---

## Práctica 1 – Hola mundo

**Procedimiento:**

1. Limpié la plantilla de Expo para dejar solo la pantalla de inicio en `src/app/index.tsx`.
2. Cambié el texto por `¡Hola mundo! Soy Carlos`, centrado con `justifyContent` y `alignItems`.
3. Moví los estilos a un `StyleSheet` (estilo `pantalla`) con fondo `lightpink`.
4. Configuré ESLint (`eslint.config.js`) y comprobé el código con `npm run lint` y `npx tsc --noEmit`.
5. Lo ejecuté en el emulador de Android y en el simulador de iOS.

**Captura:** ![P1](capturas/p01.png)

**Problemas encontrados:**
Tuve problemas para abrir la app en los emuladores. Lo solucioné ajustando los scripts de `package.json`:

- `"android": "expo start --localhost --android"`
- `"ios": "expo start --localhost --ios"`
- `"emuladores": "expo start --localhost --android --ios"` (nuevo, abre los dos a la vez)

Después de este cambio la app cargó correctamente en el Pixel 9 Pro (Android) y en el iPhone 17 (iOS).

**Estado:** ✅ Terminada

## Práctica 2 – Contador con dos botones

**Procedimiento:**

1. Partí del ejemplo del contador del dossier y lo escribí en `src/app/index.tsx`, con un estado `contador` creado con `useState(0)`.
2. Muestro el valor en un `Text` (`Contador: {contador}`) con tamaño de letra 22.
3. Añadí un segundo `Button` para decrementar. Los dos usan el mismo estado:
   - **Incrementar** (`seagreen`): `setContador(n => n + 1)`
   - **Decrementar** (`crimson`): `setContador(n => n - 1)`
4. Personalicé el contenedor (estilo `caja`) con `StyleSheet.create()`:
   - Borde de 3 de grosor en color `purple` (`borderWidth`, `borderColor`).
   - Fondo lila claro `#f3e8ff` (`backgroundColor`).
   - Esquinas redondeadas con `borderRadius: 16`.
5. Coloqué los botones uno al lado del otro con `flexDirection: 'row'` y `gap: 10` (estilo `botones`), y centré la caja en la pantalla con `flex: 1`, `justifyContent` y `alignItems`.
6. Comprobé el código con `npm run lint` y `npx tsc --noEmit`.
7. Lo ejecuté en el emulador de Android y en el simulador de iOS y comprobé que el contador sube y baja al pulsar cada botón.

**Captura:** ![P2](capturas/p02.png)

**Problemas encontrados:**
Ninguno. La práctica funcionó a la primera en los dos emuladores.

**Estado:** ✅ Terminada

## Práctica 3 – InicioScreen y estilos separados

**Procedimiento:**

1. Creé la carpeta `src/screens/` para guardar las pantallas fuera de `src/app/`, que queda solo para las rutas de Expo Router.
2. Guardé el «Hola mundo» de la práctica 1 en `src/screens/HolaMundoScreen.tsx` para no perderlo.
3. Moví el contador de la práctica 2 a `src/screens/InicioScreen.tsx`, con sus estilos declarados en `StyleSheet.create()` (`pantalla`, `caja`, `texto` y `botones`).
4. Dejé `src/app/index.tsx` solo importando y mostrando la pantalla:

   ```tsx
   import InicioScreen from '../screens/InicioScreen';

   export default function Index() {
     return <InicioScreen />;
   }
   ```

5. Comprobé que no había errores de importación con `npm run lint` y `npx tsc --noEmit`.
6. Lo ejecuté en el emulador de Android y en el simulador de iOS y comprobé que el contador sigue funcionando igual que en la práctica 2.

**Estructura resultante:**

```text
src/
├── app/
│   ├── _layout.tsx
│   └── index.tsx            → muestra <InicioScreen />
└── screens/
    ├── HolaMundoScreen.tsx  → práctica 1
    └── InicioScreen.tsx     → práctica 2 (contador)
```

**Captura:** el resultado visual es el mismo que en la práctica 2 ([captura P2](capturas/p02.png)), porque solo se ha reorganizado el código.

**Problemas encontrados:**
Ninguno.

**Estado:** ✅ Terminada

## Práctica 4 – PrincipalScreen con varias cajas

**Procedimiento:**

1. Creé el componente reutilizable `src/components/Caja.tsx`, que recibe dos propiedades:
   - `nombre`: el texto que se muestra dentro de la caja.
   - `bg` (opcional): el color de fondo; si no se pasa, es `green`.

   La caja mide 100 × 100 y combina el estilo base con el color recibido mediante `style={[styles.caja, { backgroundColor: bg }]}`.
2. Creé la pantalla `src/screens/PrincipalScreen.tsx` con:
   - Un `Text` con «Contenedor Principal», centrado y en amarillo.
   - Un `View` de escenario con `flex: 1`, fondo `#fbfbfb`, `padding: 10` y `gap: 10` entre las cajas.
   - Tres `Caja`: **Caja A** (`brown`), **Caja B** (`purple`) y **Caja C** (color por defecto, `green`).
3. Cambié `src/app/index.tsx` para que muestre `<PrincipalScreen />` en lugar de `<InicioScreen />`. La pantalla del contador sigue guardada en `src/screens/`.
4. Comprobé el código con `npm run lint` y `npx tsc --noEmit`.
5. Lo ejecuté en el simulador de iOS (iPhone 16e) y en el emulador de Android.

Como en React Native los contenedores van en columna por defecto (`flexDirection: 'column'`), las tres cajas aparecen una debajo de otra, pegadas a la izquierda.

**Captura:** ![P4](capturas/p04.png)

**Problemas encontrados:**
En iOS la cabecera de la navegación («index») es transparente y el contenido queda por debajo: el texto «Contenedor Principal» se mete en la zona de la muesca y el título «index» se superpone al escenario. En Android se ve correctamente.

**Estado:** ✅ Terminada

## Práctica 5 – Modificar flex dinámicamente

**Procedimiento:**

1. Creé el componente `src/components/CajaFlex.tsx`, una variante de `Caja` **sin altura fija**, para que el `height: 100` no condicione el reparto de `flex`.
2. Cada `CajaFlex` tiene su propio estado `valorFlex` (`useState(0)`), así que los valores de las tres cajas son independientes. Se aplica con `style={[styles.caja, { flex: valorFlex, backgroundColor: bg }]}`.
3. Añadí dos botones a cada caja:
   - **+**: `setValorFlex(f => f + 1)`
   - **−**: `setValorFlex(f => Math.max(0, f - 1))`, para que no baje de 0.
4. Muestro el valor actual en el texto de la caja (`Caja A - Flex: 3`).
5. Creé `src/screens/FlexScreen.tsx` con el mismo escenario de la práctica 4 y las tres `CajaFlex`, y la mostré desde `src/app/index.tsx`.
6. Comprobé el código con `npm run lint` y `npx tsc --noEmit` y lo probé en Android (Pixel 9 Pro) y en iOS (iPhone 16e).

**Resultado:** el espacio libre se reparte en proporción a los valores. Por ejemplo, con A = 3, B = 1 y C = 1, la caja A ocupa 3/5 del escenario. Una caja con `flex: 0` no desaparece: se queda con el tamaño de su contenido.

**Captura:** ![P5](capturas/p05.png)

**Problemas encontrados:**
Los botones `−` y `+` usan `color="black"`. En Android se ven como botones negros, pero en iOS ese color se aplica solo al texto y apenas se distinguen sobre el fondo morado (se ve en la captura). Es la diferencia del `Button` nativo entre sistemas; se solucionaría con un botón propio hecho con `Pressable`.

**Estado:** ✅ Terminada

## Práctica 6 – Sustituir los botones por componentes táctiles

**Procedimiento:**

1. Para no perder la práctica 5, creé un componente nuevo, `src/components/CajaTouch.tsx`, a partir de `CajaFlex`. `CajaFlex.tsx` no se ha modificado.
2. Sustituí los `Button` nativos por componentes táctiles, que no tienen aspecto propio y envuelven un `Text` con mi propio estilo:
   - **+** con `TouchableHighlight`: muestra una alerta con `Alert.alert()` y aumenta el valor con `setValorFlex(f => f + 1)`. Al pulsarlo aparece un fondo gris oscuro (`underlayColor="#555"`).
   - **−** con `TouchableOpacity`: reduce el valor con `setValorFlex(f => Math.max(0, f - 1))`. Al pulsarlo se vuelve semitransparente.
3. Personalicé los dos botones con `StyleSheet.create()` (estilo `boton`): fondo negro, `borderRadius: 8`, `padding` y texto blanco en negrita de tamaño 18.
4. Desactivé el botón **−** cuando el valor es 0 con `disabled={valorFlex === 0}`. Como `disabled` no cambia el aspecto del botón, añadí un estilo condicional que lo pone en gris:

   ```tsx
   style={[styles.boton, desactivado && styles.botonDesactivado]}
   ```

   Si `desactivado` es `false`, React Native ignora ese valor dentro del array de estilos.
5. Creé `src/screens/TouchScreen.tsx` con el mismo escenario de la práctica 5 y las tres `CajaTouch`, y la mostré desde `src/app/index.tsx`.
6. Comprobé el código con `npm run lint` y `npx tsc --noEmit` y lo probé en Android (Pixel 9 Pro) y en iOS (iPhone 16e).

**Resultado:** los botones se ven igual en Android y en iOS, porque su aspecto lo define mi estilo y no el sistema operativo. Esto resuelve el problema de la práctica 5, donde el `Button` nativo se veía distinto en cada sistema.

**Captura:** ![P6](capturas/p06.png)

**Problemas encontrados:**

- `Alert.alert()` no detiene la ejecución: la alerta aparece y el valor se actualiza a la vez. Además, dentro del `onPress` la variable `valorFlex` todavía tiene el valor anterior, porque `setValorFlex` no la cambia al momento sino en el siguiente render. Por eso el mensaje de la alerta muestra `valorFlex + 1`.
- Con un `underlayColor` claro (`#ddd`), el texto blanco del botón casi no se veía al pulsarlo. Lo cambié por un gris oscuro (`#555`).

**Estado:** ✅ Terminada

## Práctica 7 – Nombre y estilos personalizados

**Procedimiento:**

1. Amplié el componente `src/components/Caja.tsx` con una nueva propiedad **opcional** `style`, del tipo `StyleProp<ViewStyle>`:

   ```tsx
   import type { StyleProp, ViewStyle } from 'react-native';

   type Props = {
     nombre: string;
     bg?: string;
     style?: StyleProp<ViewStyle>;
   };
   ```

   - `ViewStyle` limita la propiedad a estilos válidos para un `View` (por ejemplo, TypeScript no permite `fontSize`).
   - `StyleProp` permite recibir cualquier cosa que acepte la prop `style`: un objeto, un estilo de `StyleSheet` o un array de estilos.
   - Al ser opcional (`?`), la práctica 4 sigue funcionando sin cambios: allí no se pasa `style` y la caja se ve igual que antes.
2. Añadí el estilo recibido **al final** del array de estilos de la caja:

   ```tsx
   <View style={[styles.caja, { backgroundColor: bg }, style]}>
   ```

   React Native fusiona los estilos de izquierda a derecha y, si dos tienen la misma propiedad, gana el último. Así, quien usa la caja puede añadir estilos nuevos o sobrescribir los del componente. Cuando no se pasa `style`, vale `undefined` y se ignora.
3. Creé la pantalla `src/screens/EstilosScreen.tsx`, a partir de `PrincipalScreen`, con tres cajas que muestran su nombre:
   - **Caja A** (`brown`): sin `style`, para comprobar que la propiedad es opcional.
   - **Caja B** (`purple`): con esquinas redondeadas y un borde distinto: `style={{ borderRadius: 20, borderWidth: 7, borderColor: 'gold' }}`.
   - **Caja C** (color por defecto): con `style={{ width: 150 }}`, que sobrescribe el `width: 100` del estilo base porque va después en el array.
4. Mostré la pantalla desde `src/app/index.tsx` y comprobé que `PrincipalScreen` (práctica 4) se sigue viendo igual que antes.
5. Comprobé el código con `npm run lint` y `npx tsc --noEmit` y lo probé en Android (Pixel 9 Pro) y en iOS (iPhone 16e).

**Captura:** ![P7](capturas/p07.png)

**Observación sobre el color:**
Al añadir `style` hay dos formas de dar color a la caja: la propiedad `bg` y un `backgroundColor` dentro de `style`. Si se usan las dos a la vez, gana el de `style`, porque va el último en el array. Lo dejé así a propósito:

- `bg` es un atajo cómodo para el caso habitual y `style` permite sobrescribir cualquier propiedad, incluido el color. Es el comportamiento habitual en los componentes de React Native.
- Poner `bg` al final no funcionaría bien: como tiene valor por defecto (`green`), siempre taparía el `backgroundColor` de `style`.
- Eliminar `bg` obligaría a modificar la práctica 4.

**Problemas encontrados:**
Ninguno.

**Estado:** ✅ Terminada

## Práctica 8 – Círculos dinámicos

**Procedimiento:**

1. Creé el componente reutilizable `src/components/BotonControl.tsx`: un `TouchableOpacity` con un `Text` que recibe por props el título (`titulo`) y la función a ejecutar (`onPress: () => void`). Todos los controles de la pantalla lo usan.
2. Creé `src/screens/CirculosScreen.tsx` con tres estados:
   - `colores` (`useState<string[]>([])`): los colores de los círculos. El escenario empieza vacío.
   - `enFila`: alterna entre `flexDirection: 'row'` y `'column'`.
   - `conWrap`: alterna entre `flexWrap: 'wrap'` y `'nowrap'`.
3. El botón **Añadir círculo** calcula un color a partir del número de círculos y lo añade al array creando uno nuevo: `setColores(actual => [...actual, color])`. Los valores RGB se limitan con `Math.min(255, valor)` para que no superen 255.
4. Los círculos se pintan con `colores.map(...)`: cada uno es un `View` de 50 × 50 con `borderRadius: 25`, y usa el índice como `key`, ya que solo se añaden al final.
5. Los botones **wrap/nowrap** y **row/column** invierten su estado con `setValor(v => !v)` y muestran el modo activo. El escenario aplica `flexDirection` y `flexWrap` con un operador ternario.
6. Añadí un botón **Vaciar** para reiniciar el escenario durante las pruebas.
7. Comprobé el código con `npm run lint` y `npx tsc --noEmit` y lo probé en Android (Pixel 9 Pro) y en iOS (iPhone 16e).

**Resultado:** con `nowrap`, los círculos se colocan en una sola línea aunque no quepan y se salen del escenario. Con `wrap`, al llegar al borde pasan a la fila (o columna) siguiente.

**Captura:** ![P8](capturas/p08.png)

**Problemas encontrados:**
En el simulador de iOS (iPhone 16e, iOS 26) **ningún botón respondía**, aunque se veían bien. El código de los botones era correcto: el problema era la cabecera de navegación.

- `src/app/_layout.tsx` usaba `<Stack />` sin opciones, así que Expo Router añade una cabecera nativa con el nombre de la ruta («index»).
- En iOS 26 esa cabecera es transparente (efecto «cristal líquido») y la pantalla se dibuja por debajo de ella. Es el mismo problema que vi en la práctica 4, donde «index» se superponía al contenido.
- Aunque no se vea, la cabecera es una capa nativa que está **por encima** del contenido y recibe los toques. Como los botones estaban justo en esa franja superior, los toques nunca les llegaban.

**Solución:**

1. Oculté la cabecera nativa en `src/app/_layout.tsx`:

   ```tsx
   return <Stack screenOptions={{ headerShown: false }} />;
   ```

2. Al quitar la cabecera, el contenido empieza en el borde superior de la pantalla y quedaría debajo de la muesca y de la barra de estado. Para evitarlo, cambié el `View` raíz de `CirculosScreen` por un `SafeAreaView` de `react-native-safe-area-context`, que añade el margen necesario en cada dispositivo:

   ```tsx
   import { SafeAreaView } from 'react-native-safe-area-context';

   <SafeAreaView style={styles.pantalla}>
     ...
   </SafeAreaView>
   ```

Después de estos cambios, los botones funcionan en iOS y el título ya no se mezcla con «index».

**Estado:** ✅ Terminada

## Práctica 9 – Distribución, alineación e imágenes

**Procedimiento:**

1. Creé `src/screens/AlineacionScreen.tsx` con un escenario (`flex: 1`, `flexWrap: 'nowrap'`) que contiene tres imágenes de 80 × 80.
2. Cargué las imágenes de dos formas:
   - Local, con `require('../../assets/images/icon.png')`, escrito con ruta estática porque Metro necesita conocer el archivo al compilar.
   - Remotas, con `source={{ uri: '...' }}`: el logo de React Native y una imagen de Picsum.
3. Definí los valores válidos de `justifyContent` en un array con `as const` y obtuve de él un tipo unión (`type Justify = (typeof VALORES_JUSTIFY)[number]`).
4. Añadí un `TextInput` controlado con dos estados:
   - `texto`: lo que se escribe en el campo.
   - `justify`: el último valor válido, que es el que se aplica al escenario.

   La función `esJustifyValido` (un *type guard*) comprueba el texto (sin espacios y en minúsculas) antes de llamar a `setJustify`. Si el valor no es válido, el campo se pone con borde rojo y se muestra un aviso con los valores admitidos.
5. Desactivé `autoCapitalize` y `autoCorrect` en el campo para que el teclado no cambie lo escrito.
6. Amplié `BotonControl` con una propiedad opcional `activo` que pone el botón en azul. La práctica 8 no la usa y se ve igual que antes.
7. Generé con `.map()` un `BotonControl` por cada valor de `alignItems` (`flex-start`, `center`, `flex-end`, `stretch`), resaltando el activo.
8. Muestro en pantalla la alineación activa: `Activo → justifyContent: … · alignItems: …`.
9. Mostré la pantalla desde `src/app/index.tsx`.
10. Comprobé el código con `npm run lint` y `npx tsc --noEmit` y lo probé en Android (Pixel 9 Pro) y en iOS (iPhone 16e).

**Resultado:** como el escenario va en columna, `justifyContent` mueve las imágenes en vertical y `alignItems` en horizontal. Con `stretch` las imágenes no se estiran, porque tienen un `width` fijo: `stretch` solo afecta a los hijos sin tamaño en el eje transversal.

**Captura:** ![P9](capturas/p09.png)

**Problemas encontrados:**
Ninguno.

**Estado:** ✅ Terminada

## Práctica 9.1 – Imagen aleatoria

**Procedimiento:**

1. Añadí cuatro imágenes propias en `assets/images/aleatorias/`.
2. Creé `src/screens/ImagenAleatoriaScreen.tsx` con una colección `IMAGENES`, tipada con `ImageSourcePropType`, en la que cada elemento tiene un `nombre` y un `source` con su `require` escrito con ruta estática. Así Metro conoce todos los archivos al compilar y lo único dinámico es la posición elegida.
3. Guardé la posición de la imagen mostrada en un estado `indice` (`useState(0)`) y obtengo la imagen con `IMAGENES[indice]`.
4. El botón **Imagen aleatoria** (`BotonControl`) calcula un índice nuevo con `Math.floor(Math.random() * IMAGENES.length)` y lo guarda con `setIndice`. Lo metí en un `do...while` para que vuelva a sortear si sale la misma imagen que ya se ve.
5. Muestro debajo el nombre y la posición (`Imagen 2 (2 de 4)`), y la imagen con `resizeMode="cover"` en un cuadro de 250 × 250.
6. Mostré la pantalla desde `src/app/index.tsx`.
7. Comprobé el código con `npm run lint` y `npx tsc --noEmit` y lo probé en Android (Pixel 9 Pro) y en iOS (iPhone 16e).

**Resultado:** cada pulsación muestra una imagen distinta de la anterior y, tras varias pulsaciones, aparecen las cuatro.

**Captura:** ![P9.1](capturas/p09-1.png)

**Problemas encontrados:**
Ninguno.

**Estado:** ✅ Terminada

## Prácticas 10 y 11 – Calculadora y hook personalizado

Hice las dos prácticas a la vez: la lógica de la calculadora la escribí directamente en el hook `useCalculadora` (lo que pide la práctica 11) en lugar de escribirla primero dentro de la pantalla y extraerla después. Así la pantalla solo se encarga de la interfaz desde el principio. La calculadora se construyó por pasos, con un commit por cada parte (prefijo `calculadora`).

**Estructura:**

```text
src/
├── screens/CalculadoraScreen.tsx  → interfaz: usa el hook y pinta las teclas
├── components/TeclaCalculadora.tsx → tecla reutilizable con TouchableOpacity
├── hooks/useCalculadora.ts        → estado y lógica (práctica 11)
├── utils/calculadora.ts           → funciones puras: operar, formatear, porcentaje
├── constants/calculadora.ts       → teclado (FILAS_TECLAS), operaciones y límites
└── theme/calculadora.ts           → colores, medidas, tipografía y estilo de cada tecla
```

Separé el **tema** (cómo se ve) de las **constantes** (qué teclas hay y en qué orden): así puedo cambiar el diseño sin tocar el teclado y al revés.

**Procedimiento:**

1. Reproduje el diseño de la figura del dossier: fondo negro, resultado grande alineado a la derecha y teclas redondas de tres tipos (`numero`, `funcion` y `operador`), con un color cada uno, guardado en `ESTILO_TECLA` dentro del tema.
2. Creé el componente `TeclaCalculadora` con `TouchableOpacity`. Recibe `texto`, `tipo`, `ancha` (el 0 ocupa dos teclas), `activa` y `onPress`, que recibe el texto de la tecla, para que la pantalla tenga un solo manejador para todas.
3. El tamaño de cada tecla se calcula con `useWindowDimensions`: `(ancho − 2 márgenes − 3 huecos) / 4`, con un máximo de 85. Así las cuatro teclas de cada fila caben exactas en cualquier pantalla; con un tamaño fijo se salían en el iPhone 16e. Con `borderRadius: lado / 2` las teclas son círculos y el 0 una píldora.
4. Definí el teclado como datos (`FILAS_TECLAS: Tecla[][]`) y lo pinté con dos `.map()` anidados: uno por fila y otro por tecla.
5. Creé el hook `src/hooks/useCalculadora.ts`, que guarda el estado y devuelve a la pantalla solo lo que necesita: `numero`, `operacionPendiente`, `operadorActivo` y `pulsar`. La pantalla lo usa con `const { numero, operacionPendiente, operadorActivo, pulsar } = useCalculadora();`.
6. El número en pantalla se guarda como texto (`numero`), porque mientras se escribe pasa por estados que un `number` no puede representar (`"0."`, `"1.50"`, `"-0"`). Se convierte con `Number()` solo al calcular.
7. Implementé la escritura de números: el 0 inicial se sustituye, solo se admite un punto por número y como máximo 9 dígitos (`MAX_DIGITOS`; el signo y el punto no cuentan).
8. Implementé `±` poniendo o quitando el `-` del texto (sin pasar por `Number`, para no perder un punto o un cero final) y `%` según la operación pendiente: con `+` y `-` es un porcentaje del primer número (`100 - 20 % = 80`); con `x`, `/` o sin operación, el número entre 100.
9. Las operaciones se calculan **sin `eval`**, con la función pura `operar(a, b, operacion)` y un `switch` sobre el tipo `Operacion` (`"+" | "-" | "x" | "/"`), obtenido de la lista `OPERACIONES` con `as const`. El hook guarda el primer número (`anterior`) y el operador (`operacion`), y el `=` hace la cuenta.
10. Al pulsar un operador con una operación pendiente y un segundo número ya escrito, primero se calcula la pendiente: `2 + 3 x` muestra `5` y sigue. Si se pulsan dos operadores seguidos, solo se cambia el operador.
11. Todos los resultados pasan por `mostrarResultado`, que los formatea con `formatearNumero` (redondeo a 12 cifras para evitar errores de coma flotante: `0.1 + 0.2` muestra `0.3`) y muestra `Error` si el resultado no es finito (`5 / 0`, `0 / 0`). Con `Error` en pantalla solo funcionan los números, el punto y `AC`.
12. Añadí dos valores derivados del estado, calculados en cada render sin `useState`: `operacionPendiente` (el texto `12 +` encima del resultado) y `operadorActivo` (la tecla del operador elegido se ve blanca con texto naranja hasta que se escribe el segundo número).
13. Mostré la pantalla desde `src/app/index.tsx`.
14. Comprobé el código con `npm run lint` y `npx tsc --noEmit` y lo probé en Android (Pixel 9 Pro) y en iOS (iPhone 16e).

**Funcionamiento:**

| Pulsaciones | Resultado |
|---|---|
| `12 + 3 =` | `15` |
| `2 + 3 x 4 =` | `20` (de izquierda a derecha, como una calculadora básica) |
| `0.1 + 0.2 =` | `0.3` |
| `100 - 20 % =` | `80` |
| `5 / 0 =` | `Error` |
| `3 + =` | `3` (sin segundo número, se cancela la operación) |

**Resultado:** la calculadora funciona igual en Android y en iOS. La pantalla no contiene ninguna lógica: si cambia el funcionamiento solo se toca el hook o las utilidades, y si cambia el diseño solo el tema.

**Captura:** ![P10](capturas/p10.png)

**Problemas encontrados:**

- **Errores de coma flotante.** `1.1 / 100` daba `0.011000000000000001`, porque los decimales se guardan en binario y algunos no tienen representación exacta. Lo solucioné con `formatearNumero`, que redondea a 12 cifras significativas antes de mostrar el número.
- **Un estado con dos significados.** Al principio usaba un solo booleano, `empezarNuevo`, para dos cosas: si el próximo dígito sustituye lo que hay en pantalla y si todavía falta el segundo número de la operación. Tras un `%` la primera respuesta es «sí» y la segunda «no», así que `80 - 25 % + 5 =` daba `25` en lugar de `65` (el `+` creía que no había segundo número y perdía el 80), y el `-` se volvía a resaltar. Lo solucioné separándolo en dos estados: `empezarNuevo` y `esperandoSegundo`.
- **`3 + =` daba `6`.** Sin segundo número, el `=` usaba el que había en pantalla (3 + 3). Las calculadoras del iPhone y de Android hacen lo mismo, pero decidí que el `=` cancele la operación, usando `esperandoSegundo`.
- **Números largos.** Sin límite, la letra del resultado se reducía sin fin con `adjustsFontSizeToFit` y, a partir de unas 15 cifras, JavaScript pierde precisión. Lo limité a 9 dígitos al escribir.

**Estado:** ✅ Terminada

## Índice de prácticas y estructura de carpetas

**Procedimiento:**

1. Creé una ruta de Expo Router por práctica en `src/app/` (`practica01.tsx`, `practica02.tsx`…). Las prácticas 2 y 3 comparten ruta porque son la misma pantalla (`InicioScreen`), igual que la 10 y la 11 (`CalculadoraScreen`).
2. La mayoría de las rutas solo reexportan su pantalla, como indica el dossier: `export { default } from "../screens/HolaMundoScreen";`.
3. Las prácticas 4 a 7 se hicieron cuando la app tenía cabecera nativa, así que no tienen `SafeAreaView`. Desde que la quité (práctica 8), su título quedaba bajo la muesca. Para no modificar esas pantallas, creé el componente `ZonaSegura`, que envuelve lo que recibe en `children` en un `SafeAreaView`, y lo usé en sus rutas.
4. Guardé la lista de prácticas como datos en `src/constants/practicas.ts`, con la ruta tipada como `Href`. Como el proyecto tiene `typedRoutes` activado, TypeScript da error si un enlace apunta a una ruta que no existe.
5. Creé `src/screens/IndiceScreen.tsx`, que recorre la lista con `.map()` y pinta una tarjeta por práctica: un `Link` de Expo Router con `asChild` y un `Pressable` que se oscurece al pulsarlo. Todo va dentro de un `ScrollView` para cuando haya más prácticas.
6. Dejé `src/app/index.tsx` exportando `IndiceScreen`, para mantener en `src/app/` solo rutas.
7. Comprobé el código con `npm run lint` y `npx tsc --noEmit` y lo probé en Android (Pixel 9 Pro) y en iOS (iPhone 16e).

**Captura:** ![Índice](capturas/indice.png)

**Problemas encontrados:**
Ninguno.

## Práctica 12 – Color aleatorio con confirmación

**Procedimiento:**

1. Creé `src/screens/ColorAleatorioScreen.tsx` con una lista `COLORES` de nombres de color CSS (`"lightblue"`, `"khaki"`…) al principio del archivo y un estado `fondo` (`useState("white")`) con el color que se ve.
2. Apliqué el fondo en el `SafeAreaView` con un array de estilos: la parte fija en el `StyleSheet` y el color en línea, `{ backgroundColor: fondo }`.
3. El botón **Cambiar de color** (`BotonControl`) llama a `cambiarColor`, que sortea un color con `Math.floor(Math.random() * COLORES.length)` dentro de un `do...while` para no proponer el que ya está puesto.
4. El color sorteado se guarda en una variable local, `propuesto`, y no en un estado, porque solo hace falta mientras la alerta está abierta.
5. Muestro la propuesta con `Alert.alert("Cambiar color", "¿Aplicar el fondo «...»?", [...])` y dos botones: **Cancelar**, con `style: "cancel"` y sin `onPress`, y **Aceptar**, con `onPress: () => setFondo(propuesto)`. Solo al aceptar cambia el estado; al cancelar no se llama a `setFondo` y el fondo se queda como estaba.
6. Añadí la ruta `src/app/practica12.tsx` y la entrada de la práctica en `PRACTICAS` para que aparezca en el índice.
7. Comprobé el código con `npm run lint` y `npx tsc --noEmit` y lo probé en Android (Pixel 9 Pro) y en iOS (iPhone 16e).

**Resultado:** cada pulsación propone un color distinto del actual. Con «Aceptar» cambia el fondo y el texto «Fondo actual»; con «Cancelar» (o tocando fuera de la alerta en Android) no cambia nada.

**Captura:** ![P12](capturas/p12.png)

**Problemas encontrados:**
Sin problemas.

**Estado:** ✅ Terminada

## Práctica 13 – Introducir el color

**Procedimiento:**

1. Creé el componente `src/components/DialogoTexto.tsx` con un `Modal` (`transparent`, `animationType="fade"`) que muestra, sobre un fondo oscuro semitransparente (`#0008`), una caja con un título, un `TextInput` y dos `BotonControl`: **Cancelar** y **Aceptar**. Lo hice así porque `Alert.prompt()` solo existe en iOS.
2. Hice `DialogoTexto` controlado: no tiene estado propio y recibe por props `visible`, `valor`, `onChangeText`, `onAceptar`, `onCancelar` y un `error` opcional que se muestra en rojo debajo del campo. `onRequestClose` llama a `onCancelar`, así que el botón «atrás» de Android cierra el diálogo sin cambiar nada.
3. Configuré el `TextInput` con `autoFocus`, `autoCapitalize="none"` y `autoCorrect={false}` para que el teclado no cambie lo escrito, y con `onSubmitEditing` para que la tecla Intro también acepte. Envolví la caja en un `KeyboardAvoidingView` (`behavior="padding"` en iOS) para que el teclado no tape los botones.
4. Creé `src/screens/IntroducirColorScreen.tsx` partiendo de la práctica 12, con cuatro estados: `fondo`, `visible`, `colorEscrito` y `error`. El botón **Cambiar de color** llama a `abrirDialogo`, que pone el color actual en el campo y abre el diálogo.
5. En `aceptar` limpio el texto con `trim().toLowerCase()` y lo valido con `processColor` de `react-native`, que devuelve `null` o `undefined` si React Native no reconoce el color. Si no es válido, guardo el mensaje en `error` y el diálogo sigue abierto; si es válido, llamo a `setFondo` y lo cierro. Al escribir de nuevo, el aviso se borra.
6. `cancelar` solo cierra el diálogo (`setVisible(false)`), sin llamar a `setFondo`, así que el fondo no cambia.
7. Añadí la ruta `src/app/practica13.tsx` y la entrada de la práctica en `PRACTICAS` para que aparezca en el índice.
8. Comprobé el código con `npm run lint` y `npx tsc --noEmit` y lo probé en Android (Pixel 9 Pro) y en iOS (iPhone 16e).

**Resultado:** al escribir un color válido (`lightblue`, `#ff8800`, `rgb(0, 128, 0)`) y aceptar, cambian el fondo y el texto «Fondo actual». Con un valor no válido (`rojo`) aparece un aviso y el diálogo no se cierra. Al cancelar, el fondo se queda como estaba.

**Captura:** ![P13](capturas/p13.png)

**Problemas encontrados:**

- **Validar el color.** React Native no avisa si un color no existe: simplemente no lo pinta. Lo solucioné con `processColor`, que devuelve `undefined` cuando no reconoce el color. Como los nombres de color distinguen mayúsculas (`Red` no es válido), paso el texto a minúsculas antes de validarlo.

**Estado:** ✅ Terminada

## Práctica 14 – Borde activado por Switch

**Procedimiento:**

1. Creé `src/screens/BordeSwitchScreen.tsx` con un único estado booleano, `activo`, que empieza en `false`.
2. Añadí un `Switch` controlado: `value={activo}` muestra el estado y `onValueChange={setActivo}` lo actualiza con `true` o `false` al pulsarlo. Con `thumbColor={activo ? "orange" : "brown"}` el indicador es marrón cuando está desactivado y naranja cuando está activado. Le añadí el estilo `alignSelf: "center"` para que quede centrado también en iOS.
3. Metí el contenido en un `View` (`marco`) con `flex: 1` dentro del `SafeAreaView`, para que el borde rodee toda la zona visible y no quede tapado por la Dynamic Island de iOS.
4. Le di al `marco` un `borderWidth` fijo de 8 y cambié solo el color en línea: `borderColor: activo ? "red" : "transparent"`. Así el contenido no se desplaza al activar o desactivar el borde.
5. Añadí un texto que indica si el borde está activado o desactivado.
6. Añadí la ruta `src/app/practica14.tsx` y la entrada de la práctica en `PRACTICAS` para que aparezca en el índice.
7. Comprobé el código con `npm run lint` y `npx tsc --noEmit` y lo probé en Android (Pixel 9 Pro) y en iOS (iPhone 16e).

**Resultado:** al activar el `Switch`, el indicador se vuelve naranja y aparece un borde rojo alrededor de la pantalla; al desactivarlo, el indicador vuelve a ser marrón y el borde desaparece.

**Captura:** ![P14](capturas/p14.png)

**Problemas encontrados:**

- **El `Switch` salía a la izquierda en iOS.** En Android estaba centrado, pero en iOS aparecía pegado al borde izquierdo aunque el contenedor tenía `alignItems: "center"`. En el código de React Native (`Switch.js`) vi que en iOS el `Switch` añade por defecto `alignSelf: "flex-start"`, y `alignSelf` de un hijo tiene prioridad sobre el `alignItems` del padre. Lo solucioné pasándole `style={{ alignSelf: "center" }}` (en `styles.interruptor`), que se aplica después y sustituye al de por defecto.

**Estado:** ✅ Terminada

## Práctica 15 – Completar el formulario

**Procedimiento:**

1. Creé `src/screens/FormularioPersonaScreen.tsx` con el tipo `DatosPersona` (`nombre`, `edad`, `casado` y `jubilado`) y un único estado `datos` que empieza con `DATOS_INICIALES`. Guardé la edad como texto porque `TextInput` siempre devuelve texto.
2. Escribí la función genérica `cambiarCampo<K extends keyof DatosPersona>(campo, valor)`, que copia el objeto con `{ ...actual, [campo]: valor }` y cambia solo ese campo. TypeScript solo acepta nombres de campos que existen y un valor del tipo correcto (texto para `nombre`, booleano para `casado`).
3. Añadí dos `TextInput` controlados para el nombre y la edad. El de la edad usa `keyboardType="number-pad"` y `maxLength={3}`.
4. Añadí el `Switch` de `jubilado` del ejemplo y el `Switch` nuevo de `casado`, cada uno en una fila (`flexDirection: "row"`) con su etiqueta. Los dos llaman a `cambiarCampo`.
5. En `enviar` cierro el teclado con `Keyboard.dismiss()` y valido los datos: el nombre (sin espacios, con `trim()`) no puede estar vacío, y la edad tiene que ser un número entero de 0 o más (`Number.isInteger`). Antes compruebo que la edad no esté vacía, porque `Number("")` devuelve `0`. Si algo falla, guardo el mensaje en `error` y se muestra en rojo; al volver a escribir, el aviso se borra.
6. Si los datos son válidos, guardo una copia en el estado `resumen`, que muestra los cuatro campos (los booleanos como «Sí» o «No»). El resumen solo se actualiza al pulsar **Enviar**, no mientras se escribe.
7. Añadí la ruta `src/app/practica15.tsx` y la entrada de la práctica en `PRACTICAS` para que aparezca en el índice.
8. Comprobé el código con `npm run lint` y `npx tsc --noEmit` y lo probé en Android (Pixel 9 Pro) y en iOS (iPhone 16e).

**Resultado:** al rellenar el formulario y pulsar **Enviar** aparece el resumen con el nombre, la edad, si está casado y si está jubilado. Con el nombre vacío o una edad no válida aparece un aviso y el resumen no cambia.

**Captura:** ![P15](capturas/p15.png)

**Problemas encontrados:**

- **Una edad vacía se aceptaba como 0.** `Number("")` devuelve `0`, que es un entero válido, así que el formulario se enviaba sin edad. Lo solucioné comprobando primero que el texto de la edad no esté vacío.

**Estado:** ✅ Terminada

## Práctica 16 – Lista de productos

**Procedimiento:**

1. Creé `src/screens/ListaProductosScreen.tsx` con el tipo `Producto` (`id`, `nombre`, `precio` y `stock`) y la constante `PRODUCTOS` con 15 productos, suficientes para que la lista necesite scroll.
2. Pinté la lista con un `FlatList`: `data={PRODUCTOS}`, `keyExtractor={(item) => item.id}` para dar una clave única a cada fila y `renderItem`, que muestra el nombre en negrita y debajo el precio (con `toFixed(2)`) y el stock en la misma línea.
3. Usé el `index` que recibe `renderItem` para alternar el fondo: `index % 2 === 0` da blanco en las filas pares y azul claro (`#e8eef7`) en las impares. El color va en línea dentro del array de estilos de la fila.
4. Añadí la cabecera con `ListHeaderComponent`: un `Text` «Lista Productos» con `textAlign: "center"` y `fontSize: 28`, más grande que el texto de las filas.
5. No añadí `ItemSeparatorComponent`, así que no hay línea entre las filas: se distinguen solo por el color de fondo.
6. Añadí la ruta `src/app/practica16.tsx` y la entrada de la práctica en `PRACTICAS` para que aparezca en el índice.
7. Comprobé el código con `npm run lint` y `npx tsc --noEmit` y lo probé en Android (Pixel 9 Pro) y en iOS (iPhone 16e).

**Resultado:** la pantalla muestra la cabecera «Lista Productos» centrada y, debajo, los productos con su nombre, precio y stock, con el fondo alternando entre blanco y azul claro. La cabecera forma parte de la lista, así que se desplaza junto con las filas al hacer scroll.

**Captura:** ![P16](capturas/p16.png)

**Problemas encontrados:**

Ninguno.

**Estado:** ✅ Terminada

## Práctica 17 – Tarjetas para calcular el IMC

**Procedimiento:**

1. Creé el componente `src/components/CardPersona.tsx`, que recibe por props su `id` y la función `onEliminar`. El nombre, la altura y el peso son estados locales (`useState`) de cada tarjeta, conectados a tres `TextInput` controlados: la altura en centímetros con `keyboardType="number-pad"` y el peso en kilos con `keyboardType="decimal-pad"`.
2. Añadí a la tarjeta un `BotonControl` «Eliminar» con `onPress={() => onEliminar(id)}`, para que la tarjeta avise al padre de cuál hay que borrar sin borrarse ella misma.
3. Creé la pantalla `src/screens/TarjetasImcScreen.tsx`. Su único estado es `ids`, un array de números: el padre sabe qué tarjetas hay, pero no sus datos.
4. Para generar ids que nunca se repitan usé un contador con `useRef` (`siguienteId`), que se conserva entre renders sin provocar uno nuevo. No usé `ids.length + 1` porque, con `[1, 2, 3]` y borrando la 2, daría otra vez 3.
5. Añadí un botón flotante «+» abajo a la derecha (`TouchableOpacity` con `position: "absolute"`) que añade el id nuevo con `setIds((actual) => [...actual, nuevo])`. La función `eliminar(id)` quita una tarjeta con `setIds((actual) => actual.filter((x) => x !== id))` y se pasa a cada tarjeta como `onEliminar`.
6. Pinté las tarjetas con un `FlatList`: `data={ids}`, `keyExtractor={(id) => String(id)}` para que cada tarjeta tenga una clave estable (su id, no su posición), `ItemSeparatorComponent` para separarlas y `ListEmptyComponent` para el mensaje cuando no hay ninguna. Con `keyboardShouldPersistTaps="handled"` los botones responden a la primera aunque el teclado esté abierto.
7. En `CardPersona` calculé el IMC como valor derivado en cada render: paso la altura a metros (`alturaCm / 100`), cambio la coma del peso por un punto y aplico `peso / (altura * altura)`. Antes valido los datos: si falta alguno, si la altura no está entre 50 y 250 cm o si el peso no es mayor que 0, se muestra un aviso en vez de calcular, así nunca se divide entre cero.
8. Como extra, la función `describirImc` redondea el IMC a un decimal y muestra su categoría según la OMS (bajo peso, normal, sobrepeso u obesidad) en un color distinto.
9. Añadí la ruta `src/app/practica17.tsx` y la entrada de la práctica en `PRACTICAS` para que aparezca en el índice.
10. Comprobé el código con `npm run lint` y `npx tsc --noEmit` y lo probé en Android (Pixel 9 Pro) y en iOS (iPhone 16e).

**Resultado:** cada pulsación del «+» añade una tarjeta «Persona N» con un número que no se repite. Cada tarjeta guarda sus propios datos y calcula su IMC al escribir (por ejemplo, 175 cm y 70 kg dan 22,9, «Normal»). Al eliminar una tarjeta, las demás conservan sus datos porque la clave de cada una es su id y no su posición en la lista.

**Captura:** ![P17](capturas/p17.png)

**Problemas encontrados:**

Ninguno.

**Estado:** ✅ Terminada

## Práctica 18 – Diario de emociones

**Procedimiento:**

1. Instalé la librería de iconos con `npx expo install @react-native-vector-icons/ionicons`. El dossier propone `@expo/vector-icons`, pero la guía de iconos de Expo indica que se va a quedar obsoleto y recomienda los paquetes de `@react-native-vector-icons`, uno por familia. Se usa igual: `<Ionicons name="..." size={...} color="..." />`.
2. Importé el icono con `import { Ionicons } from "@react-native-vector-icons/ionicons"`, la forma de carga dinámica: `expo-font` carga la fuente de los iconos desde JavaScript la primera vez que se pinta uno, así que funciona en Expo Go sin compilar nada nativo.
3. Creé la pantalla `src/screens/DiarioEmocionesScreen.tsx` con un título con icono, un `TextInput` controlado (`texto`, con `multiline` y `maxHeight`), un `BotonControl` «Añadir» y un `FlatList` con `ListEmptyComponent` para cuando no hay entradas.
4. Definí el tipo `Entrada` (`id`, `texto` y `fecha`) y el estado `entradas: Entrada[]`. Los ids salen de un contador con `useRef` (`siguienteId`), como en la práctica 17.
5. En `anadir()` quito los espacios con `trim()` y, si el texto queda vacío, no hago nada. Si no, creo la entrada con `fecha: new Date()` en el momento de pulsar, la pongo al principio con `setEntradas((actual) => [nueva, ...actual])` y vacío el campo con `setTexto("")`. Como se crea un array nuevo con las anteriores detrás, ninguna entrada desaparece al añadir otra.
6. Creé la función `formatearFecha`, que usa `toLocaleDateString` y `toLocaleTimeString` con `"es-ES"` y opciones `"2-digit"` para mostrar la fecha y la hora con segundos (por ejemplo, `05/12/2026 18:42:07`).
7. Creé la función `emocionDe(texto)`, que con `includes` devuelve el icono y su color: `happy-outline` en verde si el texto tiene `:-)`, `sad-outline` en rojo si tiene `:-(` y `remove-circle-outline` en gris si no tiene ninguno. El tipo `ComponentProps<typeof Ionicons>["name"]` hace que TypeScript solo acepte nombres de icono que existen.
8. En `renderItem` calculo la emoción a partir del texto (es un valor derivado, no se guarda en el estado) y pinto cada tarjeta como una fila con `flexDirection: "row"`: el icono a la izquierda y el texto y la fecha a la derecha.
9. Añadí la ruta `src/app/practica18.tsx` y la entrada de la práctica en `PRACTICAS` para que aparezca en el índice.
10. Comprobé el código con `npm run lint` y `npx tsc --noEmit` y lo probé en Android (Pixel 9 Pro) y en iOS (iPhone 16e).

**Resultado:** cada entrada aparece arriba de la lista con su texto, su fecha y hora con segundos y un icono según la emoción. Las entradas anteriores se conservan y cada una mantiene la hora en que se escribió, porque la fecha se guarda al añadirla y no se recalcula al pintar.

**Captura:** ![P18](capturas/p18.png)

**Problemas encontrados:**

- `@expo/vector-icons`, el paquete que propone el dossier, ya no lo recomienda Expo. Usé `@react-native-vector-icons/ionicons`, que es su sustituto.

**Estado:** ✅ Terminada

## Práctica 19 – Insertar emoticonos en el texto

**Procedimiento:**

1. Creé la pantalla `src/screens/EmoticonosScreen.tsx` con un `TextInput` controlado por el estado `texto` (`value={texto}` y `onChangeText={setTexto}`).
2. Definí al principio del archivo la constante `EMOTICONOS`, un array con la secuencia, el icono de Ionicons y el color de cada emoticono: `:-)` (`happy-outline`), `:-D` (`happy`), `:-(` (`sad-outline`) y `<3` (`heart`). El tipo `ComponentProps<typeof Ionicons>["name"]` hace que TypeScript solo acepte nombres de icono que existen.
3. Encima del campo pinté una fila de botones con `EMOTICONOS.map(...)`: cada uno es un `TouchableOpacity` con el icono y, debajo, su secuencia, y usa la secuencia como `key`.
4. Creé la función `insertar(secuencia)`, que añade la secuencia al final del campo con `setTexto((actual) => actual + " " + secuencia)`, como indica el dossier. Cada botón la llama con `onPress={() => insertar(emoticono.secuencia)}`.
5. Como el campo es controlado, no hace falta tocar el `TextInput`: al cambiar el estado, el campo muestra el texto nuevo, y se puede seguir escribiendo con el teclado después de insertar un emoticono.
6. Añadí la ruta `src/app/practica19.tsx` y la entrada de la práctica en `PRACTICAS` para que aparezca en el índice.
7. Comprobé el código con `npm run lint` y `npx tsc --noEmit` y lo probé en Android (Pixel 9 Pro) y en iOS (iPhone 16e).

**Resultado:** al escribir «Hola» y pulsar la cara sonriente y el corazón, el campo muestra «Hola :-) <3». Es el camino inverso de la práctica 18: allí el texto decidía el icono y aquí el icono escribe el texto.

**Captura:** ![P19](capturas/p19.png)

**Problemas encontrados:**

Ninguno.

**Estado:** ✅ Terminada

## Práctica 20 – Primer Stack

**Procedimiento:**

1. Creé la carpeta `src/app/stack/p20/`, como propone el dossier, para que las rutas de esta práctica vayan separadas de las demás. Expo Router convierte la carpeta en las rutas `/stack/p20` (su `index.tsx`) y `/stack/p20/detalle`.
2. En `src/app/stack/p20/_layout.tsx` puse un `<Stack>` propio con dos `<Stack.Screen>`: `index` con `title: "Inicio"` y `detalle` con `title: "Detalle"`. El `name` de cada una es el nombre del archivo de la ruta.
3. El `_layout.tsx` raíz sigue con `headerShown: false`. Ese ajuste solo afecta a las pantallas del Stack raíz; el Stack de `p20` es otro navegador y muestra su cabecera, que es la que pide la práctica.
4. Creé `src/screens/HomeScreen.tsx`, con un texto y un `<Link href="/stack/p20/detalle" asChild>` que envuelve un `TouchableOpacity`. Al pulsarlo, la pantalla de detalle se pone encima en la pila.
5. Creé `src/screens/DetalleScreen.tsx`, con un texto y un `BotonControl` «Volver» que llama a `router.back()` y quita la pantalla de la pila.
6. En las dos pantallas usé `SafeAreaView` con `edges={["bottom", "left", "right"]}`: el borde de arriba ya lo ocupa la cabecera del Stack y, si lo dejaba, el contenido bajaba dos veces.
7. Las rutas `index.tsx` y `detalle.tsx` solo reexportan las pantallas. No cambié `src/app/index.tsx`: el índice general sigue siendo el de las prácticas y solo añadí la entrada `/stack/p20` en `PRACTICAS`.
8. Comprobé el código con `npm run lint` y `npx tsc --noEmit` y lo probé en Android (Pixel 9 Pro) y en iOS (iPhone 16e).

**Resultado:** al abrir la práctica desde el índice, la cabecera muestra «Inicio». Al pulsar «Ir a detalle» se abre la pantalla «Detalle» con la flecha de volver en la cabecera. Tanto el botón «Volver» como la flecha o el gesto de atrás del sistema devuelven a «Inicio», porque todos quitan la pantalla de arriba de la pila.

**Captura:** ![P20](capturas/p20.png)

**Problemas encontrados:**

Ninguno.

**Estado:** ✅ Terminada

## Práctica 21 – Stack con tres pantallas

**Procedimiento:**

1. Creé la carpeta `src/app/stack/p21/`, separada de la práctica 20, con un `_layout.tsx` que define un `<Stack>` con tres `<Stack.Screen>`: `index` («Primera»), `segunda` («Segunda») y `tercera` («Tercera»).
2. Las rutas `index.tsx`, `segunda.tsx` y `tercera.tsx` reexportan las pantallas `PrimeraScreen`, `SegundaScreen` y `TerceraScreen` de `src/screens/`.
3. En `PrimeraScreen` añadí un `TextInput` controlado por el estado `nombre` y dos `BotonControl`. El primero navega con `router.push("/stack/p21/segunda")`. El segundo llama a `irATercera()`, que hace `router.push({ pathname: "/stack/p21/tercera", params: { userName } })` con el nombre sin espacios sobrantes (`trim()`). Si el campo está vacío, no envía ningún parámetro.
4. En `TerceraScreen` leo el parámetro con `useLocalSearchParams<{ userName?: string }>()` y muestro `Hola, {userName ?? "invitado"}`. Si no llega nombre, `??` usa «invitado».
5. `SegundaScreen` no recibe parámetros. Tanto la segunda como la tercera tienen un botón «Volver» con `router.back()`.
6. No definí ningún `RootStackParamList`: con `typedRoutes`, Expo Router genera los tipos de las rutas y TypeScript avisa si escribo mal un `pathname`.
7. Añadí la entrada `/stack/p21` en `PRACTICAS` sin tocar `src/app/index.tsx` ni la carpeta de la práctica 20.
8. Comprobé el código con `npm run lint` y `npx tsc --noEmit` y lo probé en Android (Pixel 9 Pro) y en iOS (iPhone 16e), incluido el botón de atrás de Android.

**Resultado:** al escribir «Aquilino» y pulsar «Ir a la tercera con el nombre», la tercera pantalla muestra «Hola, Aquilino»; con el campo vacío, muestra «Hola, invitado». La cabecera cambia de título en cada pantalla, y el botón «Volver», la flecha de la cabecera y el botón de atrás de Android devuelven a la primera.

**Captura:** ![P21](capturas/p21.png)

**Problemas encontrados:**

Ninguno.

**Estado:** ✅ Terminada

## Práctica 22 – Personalizar la cabecera

**Procedimiento:**

1. Creé la carpeta `src/app/stack/p22/` con un `_layout.tsx` de `Stack` y dos rutas, `index.tsx` y `segunda.tsx`, que reexportan `CabeceraInicioScreen` y `CabeceraSegundaScreen`.
2. En el `<Stack>` puse las opciones comunes en `screenOptions`, para que las dos pantallas tengan la misma cabecera: `headerStyle: { backgroundColor: "#216c76" }`, `headerTintColor: "#fff"` (título y botones en blanco), `headerTitleAlign: "center"` y `headerBackVisible: false`.
3. En cada `<Stack.Screen>` puse solo lo que cambia, el título: `title: "Carlos Marrero"` en `index` y `title: "Segunda pantalla"` en `segunda`. Las `options` de una pantalla se suman a `screenOptions` y, si repiten una opción, ganan.
4. En `CabeceraInicioScreen` un `BotonControl` navega con `router.push("/stack/p22/segunda")`.
5. Como la cabecera ya no tiene flecha, en `CabeceraSegundaScreen` añadí un `BotonControl` «Volver» con `router.back()`.
6. Comparé las formas de volver: la flecha no aparece, pero el botón de atrás de Android y el deslizamiento desde el borde izquierdo en iOS siguen funcionando. `headerBackVisible` solo oculta el dibujo del botón, no la navegación.
7. Añadí la entrada `/stack/p22` en `PRACTICAS`.
8. Comprobé el código con `npm run lint` y `npx tsc --noEmit` y lo probé en Android (Pixel 9 Pro) y en iOS (iPhone 16e).

**Resultado:** la cabecera se ve verde azulada con el título en blanco y centrado («Carlos Marrero» en la primera pantalla y «Segunda pantalla» en la segunda), y sin flecha de volver. Aun así, se puede volver con el botón, con el atrás de Android o con el gesto de iOS.

**Captura:** ![P22](capturas/p22.png)

**Problemas encontrados:**

Ninguno.

**Estado:** ✅ Terminada

## Práctica 23 – Lista de tareas

**Procedimiento:**

1. Creé `src/context/TareasContext.tsx` con el tipo `Tarea` (`id`, `texto`, `completada`), el contexto `TareasContext` creado con `createContext<TareasContexto | null>(null)`, el componente `TareasProvider`, que guarda las tareas en un `useState` y las comparte junto con `setTareas`, y el hook `useTareas()`, que lee el contexto con `useContext` y lanza un error si falta el proveedor.
2. Creé la carpeta `src/app/stack/p23/` con un `_layout.tsx` que envuelve el `<Stack>` en `<TareasProvider>`. Como el layout no se desmonta al cambiar de pantalla, las tareas se conservan al navegar entre el listado y la edición.
3. Creé `ListaTareasScreen` (ruta `index.tsx`) con una `FlatList` que lee las tareas con `useTareas()`. Las completadas se muestran con el icono `checkmark-circle` en verde y el texto tachado (`textDecorationLine: "line-through"`); las pendientes, con `ellipse-outline`.
4. Al tocar el icono, `alternarCompletada` cambia `completada` con `setTareas((actual) => actual.map(...))` y `{ ...tarea, completada: !tarea.completada }`. La papelera abre un `Alert` de confirmación y, si se acepta, `eliminar` quita la tarea con `filter`.
5. Creé `EditarTareaScreen` (ruta `editar.tsx`), que sirve para crear y para editar. Si recibe el parámetro `id` con `useLocalSearchParams`, lo convierte con `Number(id)` y busca la tarea con `find` para editarla con `map`; si no lo recibe, crea una nueva con `[...actual, nueva]` y el identificador `Date.now()`. Al guardar vuelve al listado con `router.back()`.
6. Desde el listado, tocar el texto de una tarea navega con `router.push({ pathname: "/stack/p23/editar", params: { id: String(item.id) } })`, y el botón «Añadir tarea» navega sin parámetros. El título de la cabecera («Nueva tarea» o «Editar tarea») lo pone la propia pantalla con `<Stack.Screen options={{ title }} />`.
7. Añadí `ListEmptyComponent` para mostrar «No hay tareas» cuando la lista está vacía, e impedí guardar tareas vacías con `trim()`.
8. Añadí la entrada `/stack/p23` en `PRACTICAS`.
9. Comprobé el código con `npm run lint` y `npx tsc --noEmit` y lo probé en Android (Pixel 9 Pro) y en iOS (iPhone 16e).

**Resultado:** se pueden añadir, marcar, editar y eliminar tareas. Los cambios hechos en la pantalla de edición se ven en el listado al volver, porque las dos pantallas leen el mismo estado del contexto. Al salir al índice general, el layout se desmonta y las tareas vuelven a las de ejemplo, porque todavía no se guardan en el dispositivo.

**Captura:** ![P23](capturas/p23.png)

**Problemas encontrados:**

En iPhone (iOS 26), la lista empezaba arriba del todo y la primera tarea quedaba debajo de la cabecera. Desde iOS 26 la cabecera es de cristal (Liquid Glass) y la pantalla empieza detrás de ella; en iOS es la lista la que debe dejar ese hueco, pero en React Native `contentInsetAdjustmentBehavior` vale `"never"` por defecto. Lo solucioné poniendo `contentInsetAdjustmentBehavior="automatic"` en la `FlatList` y en el `ScrollView` de la pantalla de edición. Android ignora esta propiedad.

**Estado:** ✅ Terminada

## Práctica 24 – Drawer con tareas y «About»

**Procedimiento:**

1. Comprobé en la documentación de Expo que desde el SDK 56 el Drawer viene incluido en `expo-router` (`expo-router/drawer`) y solo necesita `react-native-reanimated`, `react-native-worklets` y `react-native-gesture-handler`, que ya estaban instaladas en el proyecto.
2. Creé la carpeta `src/app/drawer/p24/` con un `_layout.tsx` que devuelve un `<Drawer>` con dos opciones: `(tareas)` y `about`. En cada `<Drawer.Screen>` puse `title` (texto de la cabecera) y `drawerLabel` (texto de la opción en el menú).
3. Creé `AboutScreen` (ruta `about.tsx`) con un círculo con mis iniciales, mi nombre y una tarjeta con el curso, el centro y la asignatura. Los datos están en el array `DATOS` con `as const` y se pintan con `map`.
4. Creé el grupo `src/app/drawer/p24/(tareas)/`. Los paréntesis hacen que la carpeta no aparezca en la URL, así que el listado queda en `/drawer/p24` y la edición en `/drawer/p24/editar`. Su `_layout.tsx` es un `<Stack>` con las pantallas `index` y `editar`.
5. Reutilicé las pantallas de la práctica 23 sin cambiar su comportamiento: añadí a `ListaTareasScreen` la prop opcional `rutaEditar`, que por defecto vale `"/stack/p23/editar"`, y desde `(tareas)/index.tsx` le paso `"/drawer/p24/editar"`. `EditarTareaScreen` se reutiliza tal cual, porque vuelve con `router.back()`.
6. Envolví el `<Drawer>` en `<TareasProvider>`, el mismo contexto de la práctica 23. Al ser otro proveedor, tiene su propio `useState` y su lista de tareas es independiente de la de la 23.
7. Oculté la cabecera del Drawer en la opción «Tareas» con `headerShown: false` para que no salieran dos cabeceras, y añadí el botón ☰ a la cabecera del listado del Stack con `headerLeft: () => <DrawerToggleButton />`.
8. Añadí la entrada `/drawer/p24` en `PRACTICAS`.
9. Comprobé el código con `npm run lint` y `npx tsc --noEmit` y lo probé en Android (Pixel 9 Pro) y en iOS (iPhone 16e).

**Resultado:** el menú lateral se abre con el botón ☰ o deslizando desde el borde izquierdo. La opción «Tareas» abre el Stack con el listado y la edición, que funcionan igual que en la práctica 23, y «Acerca de» muestra mis datos. Al cambiar de opción en el menú, el Stack de tareas no se desmonta, así que se vuelve a la misma pantalla en la que estaba.

**Captura:** ![P24](capturas/p24.png)

**Problemas encontrados:**

`ListaTareasScreen` tenía escrita a mano la ruta `/stack/p23/editar`, así que, si la reutilizaba tal cual en el Drawer, habría abierto la pantalla de edición de la práctica 23. Lo solucioné con la prop opcional `rutaEditar`, que mantiene la ruta de la 23 por defecto.

**Estado:** ✅ Terminada

## Práctica 25 – Personalización y orientación del Drawer

**Procedimiento:**

1. Creé la carpeta `src/app/drawer/p25/` con la misma estructura que la práctica 24 (el grupo `(tareas)` con su `Stack` y la ruta `about.tsx`), para no tocar la 24. Añadí `"/drawer/p25/editar"` a los valores de la prop `rutaEditar` de `ListaTareasScreen`.
2. En el `_layout.tsx` del Drawer personalicé el menú con `screenOptions`: `drawerStyle: { width: 200, backgroundColor: "#dcefeb" }`, `drawerActiveTintColor` para el texto de la opción seleccionada, y `headerStyle` y `headerTintColor` para la cabecera. Los valores están en constantes al principio del archivo.
3. La cabecera del Drawer está oculta en «Tareas» (`headerShown: false`), así que puse el mismo color en `screenOptions` del `Stack` de `(tareas)`. Para que el botón ☰ saliera blanco, le pasé el color que da el Stack: `headerLeft: ({ tintColor }) => <DrawerToggleButton tintColor={tintColor} />`.
4. En el mismo `_layout.tsx` creé la función `ContenidoMenu`, que recibe las props de `drawerContent` (`DrawerContentComponentProps`) y, dentro de un `DrawerContentScrollView`, pinta un título y las opciones del menú con `<DrawerItemList {...props} />`.
5. Se la pasé al Drawer con la prop `drawerContent`, controlada por la constante `CONTENIDO_PERSONALIZADO` para poder comparar el menú con y sin contenido personalizado.
6. Cambié `orientation` en `app.json` de `"portrait"` a `"default"`, porque con `"portrait"` la app estaba bloqueada en vertical y no giraba al rotar el emulador.
7. Añadí la entrada `/drawer/p25` en `PRACTICAS`.
8. Comprobé el código con `npm run lint` y `npx tsc --noEmit` y lo probé en Android (Pixel 9 Pro) y en iOS (iPhone 16e), en vertical y en horizontal.

**Resultado:** el menú mide 200 de ancho, tiene fondo verde claro y la opción seleccionada sale en verde azulado. Al girar el emulador con el menú abierto, el menú sigue abierto y se redibuja con el mismo ancho. En horizontal ocupa una parte menor de la pantalla, porque los 200 son fijos y no un porcentaje.

Con `drawerContent`, el Drawer deja de pintar su contenido por defecto y pinta solo lo que devuelve mi función. Si no incluye `<DrawerItemList {...props} />`, los enlaces a «Tareas» y «Acerca de» desaparecen y el menú solo muestra el título. `DrawerItemList` vuelve a crear esos enlaces a partir de `state` y `descriptors`, que vienen en las props, así que siguen funcionando y respetan `drawerLabel` y los colores de `screenOptions`. Con `CONTENIDO_PERSONALIZADO = false`, el menú vuelve a mostrar solo las dos opciones, sin título.

**Capturas:**

Vertical: ![P25 vertical](capturas/p25.png)

Horizontal: ![P25 horizontal](capturas/p25-horizontal.png)

**Problemas encontrados:**

- Al principio puse `drawerContent` dentro de `screenOptions` y `tsc` dio error: `drawerContent` es una prop del navegador `<Drawer>`, no una opción de cada pantalla. Lo pasé como prop.
- La app no giraba al rotar el emulador porque `app.json` tenía `"orientation": "portrait"`. Lo cambié a `"default"`, que permite las dos orientaciones en toda la app.

**Estado:** ✅ Terminada

## Práctica 26 – Aplicación de mascotas

**Procedimiento:**

1. Creé `src/constants/mascotas.ts` con el tipo `Mascota` (`id`, `nombre`, `especie`, `raza`, `edad`, `sexo`, `descripcion` y `foto`), la lista `MASCOTAS` con 4 gatos y 4 perros y la función `textoEdad`, que escribe «1 año» o «5 años». La especie es el tipo `Especie = "gato" | "perro"`, y los `id` son únicos entre todas las mascotas porque la ficha las busca solo por `id`. Las fotos son remotas: los gatos de thecatapi.com y los perros de dog.ceo.
2. Puse los colores compartidos en `src/theme/mascotas.ts` (`COLORES_MASCOTAS`), porque los usan el Drawer, el Stack, la tarjeta, la ficha y las pantallas.
3. Instalé `@react-native-vector-icons/material-design-icons` con `npx expo install`, porque Ionicons no tiene iconos de gato ni de perro y esta familia sí (`cat` y `dog`).
4. Organicé las rutas en `src/app/drawer/p26/`: un `Stack` exterior en `_layout.tsx` que contiene el grupo `(menu)`, con el `Drawer`, y la ruta dinámica `[id].tsx`. El Stack va por fuera del Drawer para que la ficha se apile encima del menú y la compartan gatos y perros con un solo archivo. En `(menu)` oculté la cabecera del Stack (`headerShown: false`), porque la pone el Drawer.
5. En `(menu)/_layout.tsx` creé las opciones `gatos` y `perros`, con `drawerIcon: ({ color, size }) => <MaterialDesignIcons name="cat" ... />`, que usa el color que le pasa el Drawer, y los colores de `screenOptions`.
6. Creé `ListaMascotasScreen`, que recibe la prop `especie`, filtra con `MASCOTAS.filter(...)` y muestra las mascotas en una `FlatList`. Las rutas `gatos.tsx` y `perros.tsx` usan la misma pantalla con `especie="gato"` y `especie="perro"`.
7. Creé el componente `MascotaCard`, un `TouchableOpacity` con la foto redonda, el nombre, la raza, la edad y una flecha. Recibe `mascota` y `onPress`. Al pulsarla, el listado abre la ficha con `router.push({ pathname: "/drawer/p26/[id]", params: { id: String(item.id) } })`, y Expo Router mete el `id` en la URL: `/drawer/p26/6`.
8. Creé `DetalleMascotaScreen` para la ruta `[id].tsx`. Lee el `id` con `useLocalSearchParams`, lo convierte con `Number(id)` y busca la mascota con `MASCOTAS.find(...)`. Pone su nombre como título con `<Stack.Screen options={{ title: mascota.nombre }} />` y la muestra con el componente `MascotaDetalle`: foto grande con `aspectRatio: 4 / 3`, nombre, una tarjeta con especie, raza, edad y sexo, cada uno con su icono, y la descripción. Si el `id` no existe, muestra un aviso.
9. Personalicé el menú con `drawerContent`. La función `ContenidoMenu` pinta, dentro de un `DrawerContentScrollView`, una foto redonda y el título «Mascotas» y, debajo, las opciones con `<DrawerItemList {...props} />`, como en la figura del dossier.
10. Añadí la entrada `/drawer/p26/gatos` en `PRACTICAS`. Apunta a Gatos porque la carpeta no tiene `index`.
11. Comprobé el código con `npm run lint` y `npx tsc --noEmit` y lo probé en Android (Pixel 9 Pro) y en iOS (iPhone 16e).

**Resultado:** el menú lateral muestra la foto, el título «Mascotas» y las opciones Gatos y Perros con su icono. La opción seleccionada sale en naranja. Cada opción muestra su lista de mascotas y, al pulsar una, se abre su ficha encima del menú con el nombre en la cabecera. Al volver, sigues en la misma lista, porque el Drawer se queda debajo en la pila del Stack. Las 8 fichas salen del mismo archivo, `[id].tsx`: solo cambia el `id` de la URL.

**Capturas:**

Menú: ![P26 menú](capturas/p26.png)

Listado: ![P26 listado](capturas/p26-listado.png)

Ficha: ![P26 ficha](capturas/p26-ficha.png)

**Problemas encontrados:**

- Ionicons no tiene iconos de gato ni de perro. Instalé la familia Material Design Icons, del mismo grupo de paquetes `@react-native-vector-icons`.
- Al instalarla, `npx expo install` añadió su *config plugin* a `app.json`. Lo quité: solo se necesita al compilar la app nativa, y con Ionicons tampoco está, porque la fuente se carga desde JavaScript.

**Estado:** ✅ Terminada

## Práctica 27 – Tabs combinadas con Stack

**Procedimiento:**

1. Creé la carpeta `src/app/tabs/p27/` con un `_layout.tsx` de pestañas (`<Tabs>` de `expo-router`) y dos carpetas, `inicio/` y `perfil/`. Cada carpeta tiene su propio `_layout.tsx` con un `Stack` y dos rutas: `index.tsx` (la sección) y `detalle.tsx`.
2. En el layout de las pestañas puse un `Tabs.Screen` por carpeta, con su `title` y un `tabBarIcon` de Ionicons. El icono usa `focused` para salir relleno en la pestaña activa (`home`) y con contorno en la otra (`home-outline`). Oculté la cabecera de las pestañas (`headerShown: false`) porque cada Stack ya pone la suya.
3. Creé `SeccionTabScreen`, la pantalla de una sección, que recibe por props el nombre de la sección, su icono y la ruta de su detalle. El botón «Ver detalle» (`BotonControl`) abre el detalle con `router.push(rutaDetalle)` dentro del Stack de esa pestaña.
4. Creé `DetalleTabScreen`, que recibe la sección y tiene un botón «Volver» con `router.back()`. Las dos pestañas usan las mismas dos pantallas con props distintas.
5. Usé `SafeAreaView` con `edges={["left", "right"]}`, porque arriba está la cabecera del Stack y abajo la barra de pestañas, que ya dejan su hueco.
6. Añadí la entrada `/tabs/p27/inicio` en `PRACTICAS`. Apunta a Inicio porque la carpeta no tiene `index`.
7. Comprobé el código con `npm run lint` y `npx tsc --noEmit` y lo probé en Android (Pixel 9 Pro) y en iOS (iPhone 16e).

**Resultado:** si abro el detalle en Inicio, cambio a Perfil y vuelvo a Inicio, el detalle sigue abierto, y Perfil sigue en su sección. Cada pestaña tiene su propio Stack con su propia pila de pantallas, así que navegar en una no cambia la otra. La barra de pestañas se queda abajo también en el detalle, porque el Stack va dentro de cada pestaña.

**Capturas:**

Sección: ![P27 sección](capturas/p27.png)

Detalle: ![P27 detalle](capturas/p27-detalle.png)

**Problemas encontrados:**
Ninguno.

**Estado:** ✅ Terminada

## Práctica 28 – Aplicación Pokémon

**Procedimiento:**

1. Creé `src/api/pokemon.ts` con las funciones HTTP, como sugiere el dossier. La función `pedirJson<T>(url)` hace el `fetch`, devuelve `null` si la API responde 404 (no existe), lanza un error si `respuesta.ok` es `false` (porque `fetch` solo falla por sí mismo cuando no hay conexión) y convierte la respuesta con `respuesta.json()`. Usé `fetch` y no Axios, porque ya viene incluido y el dossier dice que no hace falta instalar nada.
2. En el mismo archivo definí los tipos que usa la app (`PokemonResumen` y `PokemonDetalle`) y los de las respuestas de la API (`RespuestaLista`, `RespuestaPokemon` y `RespuestaEspecie`). Las funciones convierten unos en otros: capitalizan el nombre, preparan el número de la Pokédex con `padStart(3, "0")` y pasan la altura de decímetros a metros y el peso de hectogramos a kilos. Así las pantallas no dependen de cómo responde la API.
3. `obtenerListaPokemon()` pide los 151 Pokémon de la primera generación (`TOTAL_POKEMON`) en una sola petición, `/pokemon?limit=151`, de unos 10 KB. Como la lista solo trae `name` y `url`, saco el `id` de la url con `url.split("/").at(-2)` y formo con él la dirección del sprite. No cargué los tipos en las tarjetas, porque harían falta 151 peticiones de unos 320 KB cada una.
4. `obtenerPokemon(id)` lanza a la vez, con `Promise.all`, las peticiones a `/pokemon/{id}` (tipos, medidas, estadísticas e ilustraciones normal y variocolor) y a `/pokemon-species/{id}` (categoría y descripción en español). De las descripciones en español me quedo con la última, que es la más reciente, y le quito los saltos de línea con `replace(/\s+/g, " ")`.
5. Puse en `src/constants/pokemon.ts` los nombres en español de los 18 tipos y de las 6 estadísticas, y en `src/theme/pokemon.ts` los colores compartidos (`COLORES_POKEMON`) y el de cada tipo (`COLORES_TIPO`).
6. Creé el componente `EstadoPeticion`, que recibe `tipo` (`"cargando"`, `"error"` o `"vacio"`), `mensaje` y, opcional, `onReintentar`. Muestra un `ActivityIndicator` o un icono con el mensaje y, si recibe la función, un `BotonControl` «Reintentar». Lo usan la lista y la ficha.
7. Organicé las rutas en `src/app/stack/p28/`: un `Stack` en `_layout.tsx` con la cabecera roja, `index.tsx` para la lista y la ruta dinámica `[id].tsx` para la ficha.
8. Creé `ListaPokemonScreen` con tres estados: `pokemons`, `cargando` (empieza en `true`) y `error`. El `useEffect` llama a `obtenerListaPokemon()` y cambia los estados en `.then`, `.catch` y `.finally`. Para reintentar, la función `reintentar()` vuelve a poner la carga y sube un contador `intento` que está en la lista de dependencias del efecto, así que la petición se repite. Los Pokémon se muestran en una `FlatList` con `numColumns={2}`, cada uno en una celda de `width: "50%"`. Si la lista llega vacía, `ListEmptyComponent` muestra un aviso.
9. Creé el componente `PokemonCard`, un `TouchableOpacity` con el número, el sprite de frente (96 × 96, su tamaño real) y el nombre. Al pulsarlo, la lista abre la ficha con `router.push({ pathname: "/stack/p28/[id]", params: { id: String(item.id) } })`.
10. Creé `DetallePokemonScreen` para la ruta `[id].tsx`. Lee el `id` con `useLocalSearchParams` y lo pide con el mismo patrón de estados que la lista, con `[id, intento]` como dependencias. Si falla la conexión, muestra el error con «Reintentar». Si la API responde 404, muestra «No existe ningún Pokémon con el número…» sin botón, porque reintentar no lo arreglaría. Cuando llegan los datos, pone el nombre como título con `<Stack.Screen options={{ title: ... }} />`.
11. Creé el componente `FichaPokemon`, que solo dibuja. Muestra la ilustración oficial sobre un fondo del color del primer tipo con un 20 % de opacidad (el color más `"33"`), el número, el nombre y la categoría, las etiquetas de tipo con su color, la altura y el peso, la descripción y las estadísticas base con barras de ancho `valor / 255 × 100 %`.
12. Añadí a la ficha un botón «Variocolor» flotando en la esquina de la ilustración (`position: "absolute"`). Un estado `variocolor` elige entre `imagen` e `imagenVariocolor`, y el botón se pone dorado mientras está activado. Si la API no tiene la versión variocolor, el botón no aparece.
13. Añadí la entrada `/stack/p28` en `PRACTICAS`.
14. Comprobé el código con `npm run lint` y `npx tsc --noEmit` y lo probé en Android (Pixel 9 Pro) y en iOS (iPhone 16e).

**Resultado:** al abrir la práctica sale un momento la rueda de carga y después la cuadrícula con los 151 Pokémon. Las imágenes se van descargando según se hace scroll, porque `FlatList` solo dibuja lo que se ve. Al pulsar uno se abre su ficha con su nombre en la cabecera y los datos en español, y el botón cambia entre la ilustración normal y la variocolor. Sin conexión, la lista y la ficha muestran el error y se recuperan con «Reintentar». Las 151 fichas salen del mismo archivo, `[id].tsx`.

**Capturas:**

Lista: ![P28 lista](capturas/p28.png)

Ficha: ![P28 ficha](capturas/p28-ficha.png)

Variocolor: ![P28 variocolor](capturas/p28-variocolor.png)

**Problemas encontrados:**

- Al principio, el `useEffect` llamaba a una función `cargarLista()` que empezaba con `setCargando(true)`. El linter dio el error `react-hooks/set-state-in-effect`: cambiar el estado nada más empezar un efecto provoca un renderizado de más. Lo resolví cambiando el estado solo en los callbacks de la promesa (`.then`, `.catch` y `.finally`), cuando llega la respuesta, y moviendo lo de volver a cargar a `reintentar()`, que se ejecuta al pulsar el botón y repite el efecto con el contador `intento`.

**Estado:** ✅ Terminada

## Práctica 29 – Localización del dispositivo

**Procedimiento:**

1. Instalé la librería de ubicación con `npx expo install expo-location`, que eligió la versión compatible con el SDK 58 (`~58.0.24`).
2. Añadí en `app.json` el plugin `expo-location` con `locationWhenInUsePermission`, el texto en español que muestra iOS al pedir el permiso. Solo se aplica al compilar la app, no en Expo Go.
3. Creé `LocalizacionScreen` con cinco estados: `permiso` (`"granted"`, `"denied"` o `"undetermined"`, y `null` mientras se consulta), `puedePreguntar`, `coords`, `buscando` y `mensaje`.
4. En un `useEffect` llamé a `Location.getForegroundPermissionsAsync()`, que solo consulta el permiso sin mostrar ningún diálogo. Así la pantalla sabe desde el principio si ya estaba concedido.
5. El botón «Pedir permiso» llama a `Location.requestForegroundPermissionsAsync()`, que muestra el diálogo del sistema. Según la respuesta, muestro un mensaje: concedido, rechazado o bloqueado (`canAskAgain` en `false`). Pedí solo el permiso en primer plano, porque el ejercicio no necesita la ubicación en segundo plano.
6. Si el permiso está bloqueado, aparece un botón «Abrir ajustes» que llama a `Linking.openSettings()`, porque el sistema ya no vuelve a mostrar el diálogo.
7. El botón «Obtener ubicación» comprueba primero que el permiso esté concedido. Después llama a `Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.High })` dentro de un `try/catch/finally`. Mientras espera muestra un `ActivityIndicator`. Si va bien, guarda `posicion.coords` y muestra la latitud y la longitud con seis decimales (`toFixed(6)`) y la precisión en metros. Si falla, muestra un mensaje de error.
8. Creé la ruta `src/app/practica29.tsx` y añadí la entrada en `PRACTICAS`.
9. Comprobé el código con `npm run lint` y `npx tsc --noEmit` y lo probé en Android (Pixel 9 Pro) y en iOS (iPhone 16e), con la posición simulada desde los controles ampliados del emulador.

**Resultado:** al pulsar «Pedir permiso» aparece el diálogo del sistema. Si se acepta, el estado pasa a «Concedido» en verde y «Obtener ubicación» muestra las coordenadas simuladas en el emulador. Al cambiar la posición simulada y volver a pulsar, cambian las coordenadas. Si se rechaza, el estado pasa a «Denegado» y aparece el aviso. Con la ubicación del dispositivo desactivada, se muestra el mensaje de error en lugar de las coordenadas.

**Captura:** ![P29](capturas/p29.png)

**Problemas encontrados:**
Ninguno.

**Estado:** ✅ Terminada

## Práctica 30 – Historial de ubicaciones

**Procedimiento:**

1. Instalé AsyncStorage con `npx expo install @react-native-async-storage/async-storage`, que eligió la versión compatible con el SDK 58 (`2.2.0`).
2. Creé una pantalla nueva, `HistorialUbicacionesScreen`, en lugar de modificar `LocalizacionScreen`, para no cambiar la práctica 29, en la que «Obtener ubicación» no pide el permiso. Mantiene el estado del permiso, «Pedir permiso» y «Abrir ajustes» de la práctica 29.
3. Definí el tipo `Posicion` (`latitud`, `longitud` y `timestamp`) y la constante `CLAVE_HISTORIAL`, la clave de AsyncStorage donde se guarda el array.
4. Escribí `leerHistorial()`, que lee la clave con `AsyncStorage.getItem` y convierte el texto en array con `JSON.parse`. Si todavía no hay nada guardado, `getItem` devuelve `null` y la función devuelve `[]`.
5. Escribí `guardarPosicion()`, que recupera el array con `leerHistorial()`, añade la posición nueva con `push` y guarda de nuevo la lista entera con `AsyncStorage.setItem` y `JSON.stringify`. Así no se sustituye el historial por la última ubicación.
6. Hice que `pedirPermiso()` devuelva `true` si el permiso queda concedido. «Obtener ubicación» (`obtenerYGuardar`) la llama solo si el permiso no está concedido y, si el usuario lo rechaza, no sigue.
7. Con el permiso concedido, `obtenerYGuardar` lee la posición con `getCurrentPositionAsync`, la guarda con `guardarPosicion()` y muestra en un `Text` la fecha (`toLocaleString("es-ES")`) y las coordenadas de la posición guardada. Todo está dentro de un `try/catch/finally`: si falla la lectura o el guardado, se muestra un error.
8. Añadí el botón «Historial», que llama a `leerHistorial()` y guarda el array en el estado `historial`. Este estado vale `null` mientras la lista no se ha abierto. La lista es una `FlatList` con `flex: 1`, una cabecera con el número de posiciones y un `ListEmptyComponent` para cuando no hay ninguna. Si la lista está abierta al guardar una posición nueva, se actualiza con el array que devuelve `guardarPosicion()`.
9. Creé la ruta `src/app/practica30.tsx` y añadí la entrada en `PRACTICAS`.
10. Comprobé el código con `npm run lint` y `npx tsc --noEmit` y lo probé en Android (Pixel 9 Pro) y en iOS (iPhone 16e).

**Resultado:** guardé varias posiciones simuladas desde el emulador, cerré la aplicación del todo y la volví a abrir. Al pulsar «Historial» siguen apareciendo todas, en el orden en que se guardaron, porque AsyncStorage las conserva entre ejecuciones.

**Captura:** ![P30](capturas/p30.png)

**Problemas encontrados:**
Ninguno.

**Estado:** ✅ Terminada

## Práctica 31 – Contenido web y noticias

**Procedimiento:**

1. Instalé WebView con `npx expo install react-native-webview`, que eligió la versión compatible con el SDK 58 (`14.0.1`). Viene incluido en Expo Go, así que no hace falta una development build.
2. Creé el Stack `src/app/stack/p31/` con dos rutas: `index` («Noticias») y `web` («Página web»).
3. Creé `PaginaWebScreen`, que recibe `url` y `titulo` por parámetros con `useLocalSearchParams` y muestra la página con `<WebView source={{ uri: url }} />`. El título de la cabecera lo pone la pantalla con `<Stack.Screen options={{ title }} />`. Con `startInLoadingState` y `renderLoading` se ve una rueda mientras carga, y con `renderError`, un mensaje propio si la página no se puede abrir.
4. En `NoticiasScreen` añadí el botón «Abrir reactnative.dev», que abre la web del ejemplo del dossier en `PaginaWebScreen` con `router.push({ pathname: "/stack/p31/web", params: { url, titulo } })`.
5. Instalé `fast-xml-parser` con `npx expo install fast-xml-parser` (versión `5.12.1`). Es una biblioteca solo de JavaScript, sin código nativo, así que funciona en Expo Go.
6. Escribí `obtenerNoticias()`, que descarga la fuente RSS de BBC Mundo con `fetch`, la lee como texto con `respuesta.text()` (no con `.json()`, porque un RSS es XML), la convierte en objetos con `parser.parse(xml)` y se queda con el título, el enlace y la fecha de cada elemento de `rss.channel.item`. En el `XMLParser` usé la opción `isArray` para que `item` sea siempre un array, aunque la fuente traiga una sola noticia.
7. Mostré las noticias en una `FlatList` con título, fecha y enlace. El botón de la web va en `ListHeaderComponent`, y la rueda de carga, el error con «Reintentar» o el aviso de lista vacía, en `ListEmptyComponent`. Al pulsar una noticia se abre su enlace en `PaginaWebScreen`.
8. Creé las rutas `src/app/stack/p31/index.tsx` y `web.tsx` y añadí la entrada en `PRACTICAS`.
9. Comprobé el código con `npm run lint` y `npx tsc --noEmit` y lo probé en Android (Pixel 9 Pro) y en iOS (iPhone 16e).

**Resultado:** al entrar se ve la lista de noticias de BBC Mundo con su título, su fecha y su enlace. Al pulsar una, su página se abre dentro de la app y se vuelve a la lista con la flecha de la cabecera.

**Fuente RSS:** el dossier no indica ninguna, así que elegí la de BBC Mundo (`https://feeds.bbci.co.uk/mundo/rss.xml`), que es pública, está en español y responde sin bloquear las peticiones.

**Captura:** ![P31](capturas/p31.png)

**Problemas encontrados:**
En iOS 26 el texto y el botón de la pantalla de noticias quedaban debajo de la cabecera del Stack, que es transparente. Lo solucioné metiendo el contenido en un `ScrollView` (después, la `FlatList`) con `contentInsetAdjustmentBehavior="automatic"`, igual que en las prácticas 23 y 28.

**Estado:** ✅ Terminada

## Práctica 32 – Guardar personas

**Procedimiento:**

1. Instalé SQLite con `npx expo install expo-sqlite`, que eligió la versión compatible con el SDK 58 (`~58.0.18`) y añadió `"expo-sqlite"` a `plugins` en `app.json`. Viene incluido en Expo Go, así que no hace falta una development build.
2. Creé `src/db/database.ts`, como pide el dossier, para separar el código de la base de datos de las pantallas. Su función `obtenerBase()` abre `dossier.db` con `openDatabaseAsync` solo la primera vez, activa `PRAGMA foreign_keys = ON` y después devuelve siempre la misma conexión. La usarán también las prácticas siguientes.
3. Creé `src/db/personas.ts` con tres funciones: `prepararTablaPersonas()`, que crea la tabla `personas` (`id INTEGER PRIMARY KEY AUTOINCREMENT`, `nombre TEXT NOT NULL`) con `execAsync` y `CREATE TABLE IF NOT EXISTS`; `insertarPersona()`, que guarda el nombre con `runAsync` y un parámetro `?` y devuelve `lastInsertRowId`; y `contarPersonas()`, que cuenta las filas con `getFirstAsync` y `COUNT(*)`.
4. Creé `GuardarPersonasScreen`. Al entrar, un `useEffect` prepara la tabla y guarda el número de personas en el estado `total`, que vale `null` mientras la base no está lista. Mientras tanto, el botón «Guardar» no aparece.
5. El formulario tiene un `TextInput` para el nombre. Al pulsar «Guardar» (o «Hecho» en el teclado), `guardar()` comprueba que el nombre no esté vacío, lo inserta, vuelve a contar las filas en la base y muestra el `id` que ha asignado SQLite. Todo está dentro de un `try/catch`.
6. Creé la ruta `src/app/practica32.tsx` y añadí la entrada en `PRACTICAS`.
7. Comprobé el código con `npm run lint` y `npx tsc --noEmit` y lo probé en Android (Pixel 9 Pro) y en iOS (iPhone 16e).

**Resultado:** cada persona guardada recibe un `id` uno mayor que la anterior y el contador sube. Al salir y volver a entrar en la pantalla, o al cerrar la app, el contador sigue igual: los datos están en la base y `CREATE TABLE IF NOT EXISTS` no crea la tabla otra vez ni borra lo guardado. Con el inspector de las DevTools de Expo (`Shift + M` en la terminal → «Open expo-sqlite») se ve la tabla `personas` con sus filas.

**Captura:** ![P32](capturas/p32.png)

**Problemas encontrados:**
Ninguno.

**Estado:** ✅ Terminada

## Práctica 33 – Recuperar personas

**Procedimiento:**

1. En `src/db/personas.ts` añadí el tipo `Persona` (`id` y `nombre`, las columnas de la tabla) y la función `obtenerPersonas()`, que lee todas las filas con `getAllAsync<Persona>("SELECT id, nombre FROM personas ORDER BY id")`. Las funciones de la práctica 32 no cambian.
2. Creé una pantalla nueva, `RecuperarPersonasScreen`, en lugar de modificar `GuardarPersonasScreen`, para que las dos prácticas sigan en el índice. Tiene el mismo formulario de la práctica 32.
3. El estado `personas` guarda el array leído de la base y vale `null` hasta la primera lectura. Al entrar, un `useEffect` prepara la tabla y carga las personas que ya había.
4. Escribí la función de actualización `cargarPersonas()`, que vuelve a pedir todas las filas a la base y las guarda en el estado. `guardar()` la llama justo después de `insertarPersona()`, así que la lista muestra siempre lo que hay en la tabla.
5. Mostré las personas en una `FlatList` con `flex: 1`, `keyExtractor` con el `id` de la base, una cabecera con el número de personas y un `ListEmptyComponent` para cuando la tabla está vacía. Cada fila enseña el `id` y el nombre.
6. Creé la ruta `src/app/practica33.tsx` y añadí la entrada en `PRACTICAS`.
7. Comprobé el código con `npm run lint` y `npx tsc --noEmit` y lo probé en Android (Pixel 9 Pro) y en iOS (iPhone 16e).

**Resultado:** al entrar aparecen las personas guardadas en la práctica 32, porque las dos pantallas usan la misma tabla de `dossier.db`. Al guardar una persona nueva, aparece al final de la lista con el siguiente `id`, y el contador de la cabecera sube.

**Captura:** ![P33](capturas/p33.png)

**Problemas encontrados:**
Ninguno.

**Estado:** ✅ Terminada

## Práctica 34 – Tienda de productos

**Procedimiento:**

1. Creé la carpeta `src/app/tabs/p34/` con un `_layout.tsx` de pestañas (`<Tabs>` de `expo-router`) y dos rutas: `nuevo.tsx` y `lista.tsx`. A diferencia de la práctica 27, no hay un Stack dentro de cada pestaña, porque ninguna abre otra pantalla, así que dejé la cabecera del propio `Tabs`. Cada `Tabs.Screen` tiene un `title` para la cabecera («Nuevo producto», «Productos»), un `tabBarLabel` más corto y un `tabBarIcon` de Ionicons que sale relleno cuando la pestaña está activa (`focused`).
2. Creé `src/db/productos.ts`. `prepararTablaProductos()` crea la tabla `productos` del dossier con `CREATE TABLE IF NOT EXISTS`: `precio REAL`, `stock INTEGER` y `descontinuado INTEGER` con `0` o `1`, porque SQLite no tiene booleanos. Usa la misma conexión `obtenerBase()` de la práctica 32.
3. En el mismo archivo escribí `insertarProducto()`, que guarda un `NuevoProducto` con `runAsync("INSERT INTO productos (nombre, precio, stock, descontinuado) VALUES (?, ?, ?, ?)", ...)` y convierte `descontinuado` de `true`/`false` a `1`/`0`.
4. Creé `NuevoProductoScreen`, con el formulario en un único estado `datos` y la función `cambiarCampo`, como en la práctica 15: tres `TextInput` (el precio con `keyboardType="decimal-pad"` y el stock con `"number-pad"`) y un `Switch` para «descontinuado». Al entrar, un `useEffect` prepara la tabla; hasta entonces no aparece el botón «Guardar».
5. `guardar()` valida antes de insertar: el nombre no puede estar vacío, el precio tiene que ser mayor que 0 y el stock un entero de 0 o más. Antes de convertir el precio con `Number` cambio la coma por un punto, porque en un teclado en español se escribe `1,25`. Al guardar, muestro el `id` que devuelve `lastInsertRowId` y vacío el formulario.
6. Escribí `buscarProductos(filtros)`, que monta el `SELECT` solo con los filtros que se usan. Por cada filtro añade su condición a `condiciones` y su valor a `parametros`, en el mismo orden: `nombre LIKE ?` con el valor `%texto%`, `precio >= ?` y `precio <= ?`. Las condiciones se unen con `AND` y los valores se pasan a `getAllAsync` en un array.
7. El orden no puede ir en un `?`, porque un parámetro solo sustituye valores, no nombres de columna. Por eso el programa elige entre dos textos fijos: `ORDER BY nombre COLLATE NOCASE ASC` si el `Switch` está activado y `ORDER BY id` (orden de alta) si no. Puse `COLLATE NOCASE` para que «aceite» no quede detrás de «Yogur»: sin él, las minúsculas van después de todas las mayúsculas.
8. Creé `BuscarProductosScreen`, con un panel de filtros (nombre, precio mínimo y máximo, y el `Switch`) encima de una `FlatList`. Los precios se convierten con `aNumero()`: un campo vacío no filtra, y un texto que no es un número tampoco, pero aparece un aviso.
9. La lista se carga con `useFocusEffect` y una función `cargarProductos` envuelta en `useCallback` con `[filtros]` como dependencia. Las pestañas no se desmontan al cambiar de una a otra, así que un `useEffect` solo habría leído la tabla la primera vez. `useFocusEffect` la vuelve a leer cada vez que se entra en «Lista» y, mientras está visible, cada vez que cambia un filtro.
10. Cada fila muestra el nombre, el precio con dos decimales y coma (`toFixed(2)`), y el stock. Los productos descontinuados se ven al 50 % de opacidad y con una etiqueta roja. La `FlatList` tiene un contador como `ListHeaderComponent` y un `ListEmptyComponent` que distingue entre «no hay productos» y «ningún producto cumple los filtros».
11. Añadí la entrada `/tabs/p34/nuevo` en `PRACTICAS`. Apunta a «Nuevo» porque la carpeta no tiene `index`.
12. Comprobé el código con `npm run lint` y `npx tsc --noEmit` y lo probé en Android (Pixel 9 Pro) y en iOS (iPhone 16e).

**Resultado:** los productos guardados en «Nuevo» aparecen en «Lista» nada más cambiar de pestaña. Al escribir en los filtros, la lista se actualiza mientras escribo. Por ejemplo, con un mínimo de `0,85` y un máximo de `2` solo quedan los productos entre esos dos precios, incluidos los dos extremos. Si el mínimo es mayor que el máximo, no sale ninguno. Con el `Switch` activado, la lista pasa a orden alfabético. `LIKE` no distingue mayúsculas de minúsculas en las letras sin acento: buscar «LE» encuentra «Leche». Con la «ñ» y las vocales acentuadas sí las distingue: «ñ» no encuentra «Ñoquis», y los nombres que empiezan por «Ñ» o por una vocal acentuada mayúscula van al final al ordenar. Es el comportamiento de SQLite sin extensiones.

**Captura:** ![P34](capturas/p34.png)

**Problemas encontrados:**
Ninguno.

**Estado:** ✅ Terminada

## Práctica 35 – Crear categorías

**Procedimiento:**

1. El dossier pide ampliar la tienda con una pestaña nueva. Para no cambiar la práctica 34, creé otro navegador de pestañas en `src/app/tabs/p35/` con tres rutas. `nuevo.tsx` y `lista.tsx` reutilizan `NuevoProductoScreen` y `BuscarProductosScreen` de la práctica 34, que siguen trabajando con la misma tabla `productos`. `categorias.tsx` es la pestaña nueva.
2. En `_layout.tsx` copié las dos pestañas de la práctica 34 y añadí una tercera, `Tabs.Screen name="categorias"`, con el título «Categorías» y el icono `pricetags` de Ionicons.
3. Creé `src/db/categorias.ts`. `prepararTablaCategorias()` crea la tabla del dossier con `CREATE TABLE IF NOT EXISTS categorias (id INTEGER PRIMARY KEY AUTOINCREMENT, nombre TEXT NOT NULL UNIQUE)`. La tabla será el lado «1» de la relación 1:N con los productos. Todavía no toqué la tabla `productos`: la columna `categoria_id` se añadirá en la práctica 36 con una migración (`ALTER TABLE`), como recomienda el dossier, sin borrar los productos guardados.
4. En el mismo archivo escribí `insertarCategoria()`, que guarda el nombre con `runAsync` y un parámetro `?` y devuelve `lastInsertRowId`, y `obtenerCategorias()`, que lee todas las filas con `getAllAsync<Categoria>` ordenadas con `ORDER BY nombre COLLATE NOCASE`.
5. Creé `CategoriasScreen`, que sigue el patrón de la práctica 33: un `useEffect` prepara la tabla y carga las categorías al entrar, y `guardar()` inserta y después llama a `cargarCategorias()`, que vuelve a leer la tabla. Así, lo que aparece en la lista sale de la base, y se comprueba que las categorías se recuperan.
6. Como el nombre es `UNIQUE`, SQLite rechaza una categoría repetida y `runAsync` lanza un error con el mensaje `Error code 19: UNIQUE constraint failed: categorias.nombre`. En el `catch` compruebo si el mensaje contiene `UNIQUE` para mostrar «Ya existe la categoría…» en lugar de un error genérico.
7. Añadí la entrada `/tabs/p35/categorias` en `PRACTICAS`, para que la práctica se abra directamente en la pestaña nueva.
8. Comprobé el código con `npm run lint` y `npx tsc --noEmit` y lo probé en Android (Pixel 9 Pro) y en iOS (iPhone 16e).

**Resultado:** cada categoría guardada aparece en la lista en orden alfabético, con el `id` que le ha dado SQLite. Si repito un nombre exacto, sale el aviso y no se guarda. `UNIQUE` sí distingue mayúsculas, así que «Lácteos» y «lácteos» se aceptan como dos categorías distintas. Las pestañas «Nuevo» y «Lista» muestran los mismos productos que en la práctica 34, porque usan la misma tabla.

**Captura:** ![P35](capturas/p35.png)

**Problemas encontrados:**
Ninguno.

**Estado:** ✅ Terminada

## Práctica 36 – Asignar categorías a productos

**Procedimiento:**

1. Creé el navegador `src/app/tabs/p36/` con las mismas tres pestañas de la práctica 35, para mantener las pestañas y funciones de la práctica 34 como pide el enunciado. Las prácticas 34 y 35 siguen intactas.
2. La tabla `productos` ya existía desde la práctica 34, así que no la borré: añadí la columna con una migración. En `src/db/productos.ts`, `prepararCategoriaEnProductos()` prepara las tablas `productos` y `categorias`, lee las columnas con `PRAGMA table_info(productos)` y, solo si falta `categoria_id`, ejecuta `ALTER TABLE productos ADD COLUMN categoria_id INTEGER REFERENCES categorias(id)`. Sin esa comprobación, la segunda vez fallaría con `duplicate column name`. Los productos que ya había se quedan con `categoria_id` a `NULL` (sin categoría).
3. Guardo la promesa de la migración, igual que en `obtenerBase()`. Así, si dos pestañas la piden a la vez, solo una ejecuta el `ALTER TABLE`.
4. Añadí `insertarProductoConCategoria()`, con un `INSERT` de cinco parámetros que guarda el `id` de la categoría, no su nombre. `insertarProducto()` de la práctica 34 no cambia, porque en una instalación donde nunca se ha abierto la 36 la columna `categoria_id` no existe. Con `PRAGMA foreign_keys = ON`, SQLite rechaza un `categoria_id` que no esté en `categorias` (`FOREIGN KEY constraint failed`).
5. Añadí a `NuevoProductoScreen` la prop opcional `conCategoria` (`false` por defecto). Sin ella, el formulario es el de la práctica 34. Con ella:
   - al entrar se hace la migración;
   - las categorías se cargan con `useFocusEffect`, porque se crean en otra pestaña que sigue montada;
   - debajo de «Descontinuado» aparece un `BotonControl` por categoría, y el elegido se resalta con la prop `activo` de la práctica 9.
6. El `id` elegido se guarda en el campo `categoriaId` del estado del formulario. La categoría es obligatoria: sin ella, el formulario avisa «Elige una categoría.». Si no hay ninguna, indica que hay que crearla en la pestaña «Categorías». Al guardar, el mensaje dice en qué categoría ha quedado el producto.
7. Para comprobar la asociación, añadí a `buscarProductos()` un segundo parámetro, `conCategoria`, que une las tablas con `FROM productos AS p LEFT JOIN categorias AS c ON c.id = p.categoria_id` y trae `c.nombre AS categoria`. Usé `LEFT JOIN` y no `JOIN` porque `JOIN` oculta los productos sin categoría. Todas las columnas llevan el prefijo `p.`, porque las dos tablas tienen `nombre` y SQLite daría `ambiguous column name`.
8. Añadí a `BuscarProductosScreen` la misma prop `conCategoria`: cada fila muestra el nombre de su categoría en verde, o «Sin categoría» en gris para los productos antiguos. Los filtros y el orden de la práctica 34 siguen funcionando.
9. Añadí la entrada `/tabs/p36/nuevo` en `PRACTICAS`.
10. Comprobé el código con `npm run lint` y `npx tsc --noEmit` y lo probé en Android (Pixel 9 Pro) y en iOS (iPhone 16e).

**Resultado:** al abrir la práctica 36, la tabla `productos` pasa de 5 a 6 columnas y conserva los productos guardados. Un producto creado con una categoría aparece en «Lista» con el nombre de esa categoría, que se obtiene con el `JOIN` a partir del `id` guardado. Los productos de las prácticas 34 y 35 aparecen como «Sin categoría». Las prácticas 34 y 35 funcionan igual que antes.

**Captura:** ![P36](capturas/p36.png)

**Problemas encontrados:**
Ninguno.

**Estado:** ✅ Terminada

## Práctica 37 – Mostrar las categorías

**Procedimiento:**

1. Creé el navegador `src/app/tabs/p37/` con las tres pestañas de la práctica 36, que montan los mismos formularios sin cambiar su diseño, y una cuarta, «Por categoría» (`por-categoria.tsx`), con el icono `albums` de Ionicons. La entrada de `PRACTICAS` abre directamente esta pestaña.
2. En `src/db/categorias.ts` escribí `obtenerCategoriasConProductos()`. Parte de la consulta del dossier, pero con las tablas al revés: `FROM categorias AS c LEFT JOIN productos AS p ON p.categoria_id = c.id`. Con el `JOIN` del dossier (`FROM productos JOIN categorias`), una categoría sin productos desaparecía, y el enunciado pide todas. Con el `LEFT JOIN`, una categoría vacía llega como una fila con las columnas del producto a `NULL`.
3. El `JOIN` devuelve filas planas, una por cada pareja categoría-producto, con la categoría repetida. Las convierto en un array de `CategoriaConProductos` (`id`, `nombre` y `productos`). Como el `ORDER BY c.nombre COLLATE NOCASE, c.id, p.nombre COLLATE NOCASE` deja juntas las filas de cada categoría, el bucle solo mira la última categoría del array (`categorias.at(-1)`): si la fila es de otra, empieza un grupo nuevo, y si la fila tiene producto (`id` distinto de `null`), lo añade. Puse `c.id` en el orden para que dos categorías que empatan sin mirar mayúsculas no se mezclen.
4. Creé `CategoriasConProductosScreen`, con una `FlatList` de categorías que se carga con `useFocusEffect`, porque las categorías y los productos se crean en otras pestañas. Antes de leer llama a `prepararCategoriaEnProductos()` de la práctica 36, que asegura que existe la columna `categoria_id`.
5. Primero mostré los productos de cada categoría con `JSON.stringify(item.productos, null, 2)`, como sugiere el dossier, para comprobar que la agrupación era correcta. Después lo cambié por el diseño final.
6. Cada categoría es una tarjeta con su nombre, el número de productos y, debajo, sus productos dibujados con `.map()` (son pocos y ya están dentro de la `FlatList`): nombre, stock y precio, y apagados si están descontinuados. Las categorías vacías muestran «Sin productos». Encima de la lista, un contador de categorías.
7. Comprobé el código con `npm run lint` y `npx tsc --noEmit` y lo probé en Android (Pixel 9 Pro) y en iOS (iPhone 16e).

**Resultado:** aparecen todas las categorías en orden alfabético, también las que no tienen productos. Debajo de cada una están los productos que se le asignaron en la práctica 36, en orden alfabético. Al crear una categoría o un producto en las otras pestañas y volver, la lista se actualiza. Los productos sin categoría (los de las prácticas 34 y 35) no aparecen aquí, porque no pertenecen a ninguna.

**Captura:** ![P37](capturas/p37.png)

**Problemas encontrados:**
Ninguno.

**Estado:** ✅ Terminada
