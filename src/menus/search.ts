import type { Task } from '../text/taskType.ts';
import promptSync from 'prompt-sync';

const prompt = promptSync();

export function searchTask(taskList: Task[], busqueda: string): Task | null {
    const termino = busqueda.toLowerCase();

    const foundList = taskList.filter(task => {
        const titulo = task.titulo.toLowerCase();
        const descripcion = (task.descripcion || '').toLowerCase();
        return titulo.includes(termino) || descripcion.includes(termino);
    });

    // Mostramos los resultados (efecto secundario aislado)
    foundList.forEach((task, index) => {
        console.log(`[${index + 1}] ${task.titulo} - ${task.descripcion || 'Sin descripción'}`);
    });

    const selection = chooseEdit(foundList, taskList);

    // Si chooseEdit devolvio un objeto, extraemos y devolvemos solo la tarea.
    // Si devolvio null, pasamos ese null.
    return selection ? selection.task : null;
}

export function chooseEdit(foundList: Task[], originalList: Task[]): { task: Task, index: number } | null {
    if (foundList.length === 0) {
        console.log("No se encontraron tareas con ese termino.");
        prompt("Presione Enter para continuar...");
        return null;
    }

    console.log("\nDeseas ver los detalles de alguna tarea?");
    console.log("Introduce el numero o 0 para volver.\n");

    const input = prompt("> ");
    const i: number = Number(input);
    if (isNaN(i) || i === 0 || i > foundList.length) {
        return null;
    }

    const selectedTask = foundList[i - 1];
    // Guardian para asegurar que selectedTask no es undefined
    if (!selectedTask) {
        return null;
    }

    // Encontramos el índice de la tarea seleccionada en la lista ORIGINAL
    const originalIndex = originalList.indexOf(selectedTask);

    if (originalIndex === -1) return null; // Seguridad, aunque no debería pasar

    return { task: selectedTask, index: originalIndex };
}