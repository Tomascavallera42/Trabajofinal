import { Tarea } from "../models/Tarea";

export const totalTareas = (lista: Tarea[]) => lista.length;

export const tareasPorEstado = (lista: Tarea[]) =>
    lista.reduce((acc, tarea) => {
        acc[tarea.estado] = (acc[tarea.estado] || 0) + 1;
        return acc;
    }, {} as Record<string, number>);

export const tareasPorDificultad = (lista: Tarea[]) =>
    lista.reduce((acc, tarea) => {
        acc[tarea.dificultad] = (acc[tarea.dificultad] || 0) + 1;
        return acc;
    }, {} as Record<string, number>);
