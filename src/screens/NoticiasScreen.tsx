/**
 * Práctica 31 · Contenido web y noticias
 * Arriba, un botón que abre la web de React Native en un WebView.
 * Debajo, las noticias del RSS de BBC Mundo: se descarga el XML, se convierte en objetos
 * con fast-xml-parser y se muestra el título y el enlace de cada una. Al pulsar una, se abre en el WebView.
 */
import { XMLParser } from "fast-xml-parser";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import BotonControl from "../components/BotonControl";

const WEB_REACT_NATIVE = "https://reactnative.dev/"; // la del ejemplo del dossier
const URL_RSS = "https://feeds.bbci.co.uk/mundo/rss.xml"; // fuente RSS pública elegida (el dossier no fija ninguna)

type Noticia = {
    titulo: string;
    enlace: string;
    fecha: string;
};

// Lo que sale del parser por cada <item> del XML (solo las etiquetas que usamos)
type ItemRss = {
    title: string;
    link: string;
    pubDate?: string;
};

// isArray: <item> siempre como array, aunque el feed traiga una sola noticia
const parser = new XMLParser({ isArray: (etiqueta) => etiqueta === "item" });

// 1. descarga el XML como texto  2. lo convierte en objetos  3. se queda con lo que necesita la lista
async function obtenerNoticias(): Promise<Noticia[]> {
    const respuesta = await fetch(URL_RSS);
    if (!respuesta.ok) {
        throw new Error(`HTTP ${respuesta.status}`); // fetch no falla solo con un 404 o un 500
    }
    const xml = await respuesta.text(); // .text(), no .json(): un RSS es XML
    const datos = parser.parse(xml); // <rss><channel><item>… → { rss: { channel: { item: [...] } } }
    const items: ItemRss[] = datos.rss?.channel?.item ?? []; // ?. por si la fuente no tiene la forma esperada

    return items.map((item) => ({
        titulo: String(item.title), // String(): si un título fuera solo números, el parser lo daría como number
        enlace: item.link,
        fecha: item.pubDate ? new Date(item.pubDate).toLocaleString("es-ES") : "",
    }));
}

export default function NoticiasScreen() {
    const [noticias, setNoticias] = useState<Noticia[]>([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(false);
    const [intento, setIntento] = useState(0); // como en la p28: subirlo repite la petición

    useEffect(() => {
        obtenerNoticias()
            .then((lista) => setNoticias(lista))
            .catch(() => setError(true)) // sin conexión, la fuente no responde o el XML no se puede leer
            .finally(() => setCargando(false));
    }, [intento]);

    function reintentar() {
        setCargando(true);
        setError(false);
        setIntento((n) => n + 1);
    }

    // Abre la pantalla del WebView pasándole la dirección y el título por parámetros
    function abrirWeb(url: string, titulo: string) {
        router.push({ pathname: "/stack/p31/web", params: { url, titulo } });
    }

    // Lo que se ve en lugar de la lista mientras no hay noticias que enseñar
    let sinNoticias;
    if (cargando) {
        sinNoticias = <ActivityIndicator size="large" style={styles.estado} />;
    } else if (error) {
        sinNoticias = (
            <View style={styles.estado}>
                <Text style={styles.textoEstado}>No se han podido cargar las noticias.</Text>
                <BotonControl titulo="Reintentar" onPress={reintentar} />
            </View>
        );
    } else {
        sinNoticias = <Text style={[styles.estado, styles.textoEstado]}>La fuente no tiene noticias.</Text>;
    }

    return (
        <SafeAreaView style={styles.pantalla} edges={["bottom", "left", "right"]}>
            <FlatList
                data={noticias}
                contentInsetAdjustmentBehavior="automatic" // iOS 26: deja el hueco de la cabecera de cristal
                keyExtractor={(item) => item.enlace} // cada noticia tiene su propia dirección
                // La cabecera de la lista hace scroll con ella: el botón de la web y el título de la sección
                ListHeaderComponent={
                    <View style={styles.cabecera}>
                        <Text style={styles.texto}>Página web dentro de la app:</Text>
                        <BotonControl
                            titulo="Abrir reactnative.dev"
                            onPress={() => abrirWeb(WEB_REACT_NATIVE, "React Native")}
                        />
                        <Text style={styles.seccion}>Noticias de BBC Mundo</Text>
                    </View>
                }
                ListEmptyComponent={sinNoticias} // solo se ve cuando `noticias` está vacío
                renderItem={({ item }) => (
                    <TouchableOpacity style={styles.fila} onPress={() => abrirWeb(item.enlace, "BBC Mundo")}>
                        <Text style={styles.titulo}>{item.titulo}</Text>
                        <Text style={styles.fecha}>{item.fecha}</Text>
                        <Text style={styles.enlace} numberOfLines={1}>
                            {item.enlace}
                        </Text>
                    </TouchableOpacity>
                )}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    pantalla: {
        flex: 1,
    },
    cabecera: {
        alignItems: "center",
        gap: 12,
        padding: 20,
    },
    texto: {
        fontSize: 16,
    },
    seccion: {
        alignSelf: "stretch", // a todo el ancho, alineado a la izquierda
        fontSize: 20,
        fontWeight: "bold",
        marginTop: 12,
    },
    estado: {
        alignItems: "center",
        gap: 12,
        marginTop: 40,
    },
    textoEstado: {
        fontSize: 16,
        textAlign: "center",
    },
    fila: {
        paddingVertical: 12,
        paddingHorizontal: 20,
        gap: 4,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: "#ccc",
    },
    titulo: {
        fontSize: 16,
        fontWeight: "600",
    },
    fecha: {
        fontSize: 13,
        color: "#555",
    },
    enlace: {
        fontSize: 13,
        color: "#1e6fd9", // azul de enlace
    },
});
