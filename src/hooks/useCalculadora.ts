/**
 * Hook useCalculadora (prácticas 10 y 11).
 * Guarda el estado de la calculadora y decide qué hacer con cada tecla pulsada.
 * Devuelve el número que se muestra (`numero`) y `pulsar`, que recibe el texto de la tecla.
 */
import { useState } from "react";
import { formatearNumero } from "../utils/calculadora";

export default function useCalculadora() {
    const [numero, setNumero] = useState("0"); // número en pantalla, guardado como texto

    function escribirDigito(digito: string) {
        setNumero((actual) => {
            if (actual === "0") return digito; // el 0 inicial se sustituye: nunca «07»
            if (actual === "-0") return "-" + digito; // 3b: tras ±, «-0» + 5 = «-5»
            return actual + digito;
        });
    }

    function escribirPunto() {
        setNumero((actual) => (actual.includes(".") ? actual : actual + ".")); // un solo punto por número
    }

    function limpiar() {
        setNumero("0");
    }

    // 3b: quita o pone el «-» delante del texto, sin convertirlo a número
    function cambiarSigno() {
        setNumero((actual) =>
            actual.startsWith("-") ? actual.slice(1) : "-" + actual,
        );
    }

    // 3b: divide entre 100 y formatea para evitar decimales raros
    function porcentaje() {
        setNumero((actual) => formatearNumero(Number(actual) / 100));
    }

    // Punto de entrada único: la pantalla solo dice qué tecla se pulsó
    function pulsar(tecla: string) {
        if (/^\d$/.test(tecla)) {
            escribirDigito(tecla); // un único dígito del 0 al 9
        } else if (tecla === ".") {
            escribirPunto();
        } else if (tecla === "AC") {
            limpiar();
        } else if (tecla === "±") {
            cambiarSigno();
        } else if (tecla === "%") {
            porcentaje();
        }
        // operadores e = se añaden en el paso siguiente
    }

    return { numero, pulsar };
}
