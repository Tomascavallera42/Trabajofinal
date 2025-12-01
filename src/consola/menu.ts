import * as readline from "readline";
import { Store } from "../store/Store";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const store = new Store();

function preguntar(texto: string): Promise<string> {
    return new Promise(resolve => rl.question(texto, resolve));
}

async function menuPrincipal() {
    console.log("\n=== MENU DE TAREAS ===");
    console.log("1) Ver tareas");
    console.log("2) Crear tarea");
    console.log("3) Editar tarea");
    console.log("4) Eliminar tarea");
    console.log("0) Salir");

    const opcion = await preguntar("Opcion: ");

    switch (opcion) {
        case "1":
            console.table(store.obtenerTareas());
            break;

        case "2":
            const titulo = await preguntar("Titulo: ");
            const desc = await preguntar("Descripcion: ");
            const fecha = await preguntar("Fecha (YYYY-MM-DD): ");
            const dif = await preguntar("Dificultad (baja | media | alta): ");

            store.agregarTarea(titulo, desc, new Date(fecha), dif as any);
            console.log("Tarea creada!");
            break;

        case "3":
            const idEdit = await preguntar("ID de la tarea: ");
            const nuevaDesc = await preguntar("Nueva descripcion: ");
            const nuevaFecha = await preguntar("Nueva fecha (YYYY-MM-DD): ");

       
            break;

        case "4":
            const idDel = await preguntar("ID a eliminar: ");
            const elim = store.eliminarTarea(idDel);
            console.log(elim ? "Eliminada" : "No existe");
            break;

        case "0":
            console.log("Saliendo...");
            rl.close();
            return;

        default:
            console.log("Opcion invalida");
    }

    menuPrincipal();
}

export function iniciarConsola() {
    menuPrincipal();
}
