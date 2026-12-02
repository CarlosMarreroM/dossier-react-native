/**
 * Hook useCalculadora (prácticas 10 y 11).
 * Guarda el estado de la calculadora y decide qué hacer con cada tecla pulsada.
 * Devuelve el número que se muestra (`numero`) y `pulsar`, que recibe el texto de la tecla.
 */
import { useState } from "react";
import type { Operacion } from "../constants/calculadora";
import { esOperacion, formatearNumero, operar } from "../utils/calculadora";

export default function useCalculadora() {
    const [numero, setNumero] = useState("0"); // número en pantalla, como texto
    const [anterior, setAnterior] = useState<number | null>(null); // 3c: primer número de la operación
    const [operacion, setOperacion] = useState<Operacion | null>(null); // 3c: operador pendiente
    const [empezarNuevo, setEmpezarNuevo] = useState(false); // 3c: el próximo dígito empieza número

    function escribirDigito(digito: string) {
        if (empezarNuevo) {
            setNumero(digito); // 3c: sustituye lo que hay (un resultado o el primer número)
            setEmpezarNuevo(false);
            return;
        }
        setNumero((actual) => {
            if (actual === "0") return digito; // el 0 inicial se sustituye: nunca «07»
            if (actual === "-0") return "-" + digito; // tras ±, «-0» + 5 = «-5»
            return actual + digito;
        });
    }

    function escribirPunto() {
        if (empezarNuevo) {
            setNumero("0."); // 3c: un punto al empezar número equivale a «0.»
            setEmpezarNuevo(false);
            return;
        }
        setNumero((actual) => (actual.includes(".") ? actual : actual + ".")); // un solo punto por número
    }

    function limpiar() {
        setNumero("0");
        setAnterior(null); // 3c: AC olvida también la operación pendiente
        setOperacion(null);
        setEmpezarNuevo(false);
    }

    // Quita o pone el «-» delante del texto, sin convertirlo a número
    function cambiarSigno() {
        setNumero((actual) =>
            actual.startsWith("-") ? actual.slice(1) : "-" + actual,
        );
    }

    // Divide entre 100 y formatea para evitar decimales raros
    function porcentaje() {
        setNumero((actual) => formatearNumero(Number(actual) / 100));
        setEmpezarNuevo(true); // 3c: el resultado no se amplía con más dígitos (arregla el fallo del 3b)
    }

    // 3c: guarda el número en pantalla y el operador, y espera el segundo número
    function elegirOperacion(nueva: Operacion) {
        setAnterior(Number(numero));
        setOperacion(nueva);
        setEmpezarNuevo(true);
    }

    // 3c: hace la cuenta pendiente con el número en pantalla
    function calcularResultado() {
        if (anterior === null || operacion === null) return; // no hay nada que calcular
        const resultado = operar(anterior, Number(numero), operacion);
        setNumero(formatearNumero(resultado));
        setAnterior(null);
        setOperacion(null);
        setEmpezarNuevo(true);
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
        } else if (esOperacion(tecla)) {
            elegirOperacion(tecla); // 3c: aquí TypeScript ya sabe que tecla es una Operacion
        } else if (tecla === "=") {
            calcularResultado(); // 3c
        }
    }

    return { numero, pulsar };
}
