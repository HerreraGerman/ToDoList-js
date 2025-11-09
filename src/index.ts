"use strict";
import type { Task } from './text/taskType.ts';
import { warningText } from './text/warning.ts';
import { mainMenu, viewMenu } from './text/menus.ts';
import { taskMake } from './menus/taskMake.ts';
import { searchTask } from './menus/search.ts';
import { loadTasks, saveTasks } from './fileHandler.ts';
import promptSync from 'prompt-sync';

const prompt = promptSync();

// El bucle principal ahora es una función recursiva que toma el estado actual (la lista de tareas)
// y devuelve el nuevo estado para la siguiente iteración.
async function mainLoop(taskList: Task[], username: string): Promise<void> {
    console.log("Hola " + username + "!\n");
    mainMenu();
    const menu = Number(prompt("> "));
    let newTaskList = taskList; // Por defecto, el estado no cambia

    switch (menu) {
        case 0: // Salir
            console.clear();
            console.log("Terminando Programa - See you next time!");
            return; // Caso base de la recursión

        case 1: // Ver/Editar tareas
            console.clear();
            const selectionToView = viewMenu(taskList);
            if (selectionToView) {
                const editedTask = taskMake(selectionToView.task);
                if (editedTask) {
                    const index = selectionToView.index;
                    // INMUTABILIDAD: Creamos un nuevo array reemplazando el elemento en el índice correcto
                    newTaskList = [
                        ...taskList.slice(0, index),
                        editedTask,
                        ...taskList.slice(index + 1)
                    ];
                    await saveTasks(newTaskList);
                }
            }
            break;

        case 2: // Buscar/Editar Tareas
            console.clear();
            if (taskList.length > 0) {
                console.log("Ingrese el titulo de la tarea a buscar: ");
                const busqueda = prompt("> ") || "";
                const selectionToEdit = searchTask(taskList, busqueda);
                if (selectionToEdit) {
                    const editedTask = taskMake(selectionToEdit.task);
                    if (editedTask) {
                        const index = selectionToEdit.index;
                        // INMUTABILIDAD: Misma técnica que en el caso 1
                        newTaskList = [
                            ...taskList.slice(0, index),
                            editedTask,
                            ...taskList.slice(index + 1)
                        ];
                        await saveTasks(newTaskList);
                    }
                }
            } else {
                console.log("Tu lista de tareas se encuentra vacia!");
            }
            break;

        case 3: // Agregar Tarea
            console.clear();
            const newTask = taskMake();
            if (newTask) {
                // INMUTABILIDAD: Creamos un nuevo array añadiendo la nueva tarea
                newTaskList = [...taskList, newTask];
                await saveTasks(newTaskList);
            } else {
                console.log("Se ha cancelado la tarea");
            }
            break;

        default: // Opcion invalida
            console.clear();
            warningText(menu);
            break;
    }
    
    // Llamada recursiva con el nuevo estado
    return mainLoop(newTaskList, username);
}

async function main() {
    console.clear();
    const loadedTasks = await loadTasks();
    const initialTaskList: Task[] = loadedTasks.filter((task): task is Task => task !== null);

    console.log("¿Cual es tu nombre?\n")
    let username = prompt("> ") || "Usuario";
    username = username.slice(0, 30);
    console.clear();

    // Inicia el bucle recursivo con el estado inicial.
    await mainLoop(initialTaskList, username);
}

main();