import { taskDetail } from './taskDetail.ts';
import { viewTask } from '../prompt/getMenu.ts';
import type { Task } from './taskType.ts';
import { searchTask } from '../menus/search.ts';
import promptSync from 'prompt-sync';

const prompt = promptSync();

export function mainMenu() {
    console.log("¿Que desea hacer?");
    console.log("[1] Ver mis tareas");
    console.log("[2] Buscar una tarea");
    console.log("[3] Agregar una tarea");
    console.log("[0] Salir");
}

export function makeMenu(task: Task, estados: Map<number, string>, dificultades: Map<number, string>, nueva: boolean) {
    if (nueva == true) {
        console.log("Estas creando una nueva tarea!");
    }
    else {
        console.log("Estas editando una tarea!");
    }
    console.log("Fecha de creacion: " + task.fechaCreacion);
    console.log("Ultima edicion: " + task.ultimaEdicion);
    console.log("[1] Titulo: " + task.titulo);
    console.log("[2] Descripcion: "  + task.descripcion);
    console.log("[3] Estado: " + estados.get(task.status));
    console.log("[4] Dificultad: " + dificultades.get(task.dificultad));
    console.log("[5] Vencimiento: " + task.vencimiento);
    console.log("[0] Guardar tarea");
    console.log("[-1] Cancelar Tarea");
}

export function searchMenu(taskList: Task[]) {
    console.clear();
    let busqueda: string = '';
    console.log("Introduce el titulo de una tarea para buscarla:\n");
    busqueda = prompt("> ") || '';
    taskDetail(searchTask(taskList, busqueda));
}

// Devuelve la tarea seleccionada Y su índice en el array original
export function viewMenu(taskList: Task[]): { task: Task, index: number } | null {
    if (taskList.length === 0) {
        console.log("Tu lista de tareas se encuentra vacia!");
        prompt("Presione Enter para continuar...");
        return null;
    }

    taskList.forEach((task, index) => {
        console.log(`[${index + 1}] ${task.titulo}`);
    });

    console.log("\nElige una tarea para ver sus detalles, o 0 para volver.");
    const choice = Number(prompt("> "));

    if (isNaN(choice) || choice <= 0 || choice > taskList.length) {
        return null;
    }

    const index = choice - 1;
    const selectedTask = taskList[index];

    // Type guard: Se asegura de que la tarea seleccionada no es undefined.
    if (!selectedTask) {
        // Improbable, satisface a TypeScrip.
        return null;
    }

    return { task: selectedTask, index: index };
}
