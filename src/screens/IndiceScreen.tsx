/**
 * Índice de prácticas.
 * Muestra una tarjeta por cada práctica de PRACTICAS; al pulsarla, Expo Router abre su ruta.
 */
import { Link } from "expo-router";
import { ScrollView, StyleSheet, Text, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { PRACTICAS } from "../constants/practicas";

export default function IndiceScreen() {
    return (
        <SafeAreaView style={styles.pantalla}>
            <ScrollView contentContainerStyle={styles.lista}>
                <Text style={styles.titulo}>Prácticas de React Native con Expo</Text>
                <Text style={styles.subtitulo}>Carlos Marrero Martín · 2.º DAM</Text>

                {PRACTICAS.map((practica) => (
                    <Link key={practica.numero} href={practica.ruta} asChild>
                        <TouchableOpacity style={styles.tarjeta} activeOpacity={0.6}>
                            <Text style={styles.numero}>Práctica {practica.numero}</Text>
                            <Text style={styles.texto}>{practica.titulo}</Text>
                        </TouchableOpacity>
                    </Link>
                ))}
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    pantalla: {
        flex: 1,
        backgroundColor: "#f2f2f7",
    },
    lista: {
        padding: 20,
        gap: 12, // separación entre tarjetas
    },
    titulo: {
        fontSize: 24,
        fontWeight: "bold",
        color: "#000000",
    },
    subtitulo: {
        fontSize: 14,
        color: "#6e6e73",
        marginBottom: 8,
    },
    tarjeta: {
        backgroundColor: "#ffffff",
        borderRadius: 12,
        padding: 16,
        borderWidth: 1,
        borderColor: "#ff9f0a"
        //borderLeftWidth: 5,
        //borderLeftColor: "#ff9f0a", // el naranja de la calculadora 
    },
    numero: {
        fontSize: 13,
        fontWeight: "bold",
        color: "#ff9f0a",
        marginBottom: 2,
    },
    texto: {
        fontSize: 17,
        color: "#000000",
    },
});