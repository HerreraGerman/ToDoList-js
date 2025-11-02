"use strict";
import { mainMenu, viewMenu } from './text/menus.js';
import { taskMake } from './menus/taskMake.js';
import { searchTask } from './menus/search.js';
import { loadTasks, saveTasks } from './fileHandler.js';
import promptSync from 'prompt-sync';

async function main() {
    const prompt = promptSync();
    console.clear();
    let menu = 0;
    let loop = true;
    let newTask = null;

    // Ahora se cargan las tareas desde el JSON al iniciar
    // 'await' pausa la ejecucion hasta que loadTasks() termine
    const taskList = await loadTasks();

    // Preguntar nombre de usuario
    console.log("¿Cual es tu nombre?\n")
    let username = prompt("> ");
    username.slice(0, 30);
    console.clear();
    do {
        console.log("Hola " + username + "!\n");
        mainMenu();
        menu = Number(prompt("> "));
        switch (menu) {
            case 0: // Fin del programa
                loop = false;
                console.clear();
                console.log("Terminando Programa - See you next time!");
                break;
            case 1: // Ver/Editar tareas
                console.clear();
                newTask = viewMenu(taskList);
                if (newTask) {
                    taskMake(newTask); // taskMake modifica 'newTask' por referencia
                    newTask = null;

                    // Guarda la lista despues de editar
                    await saveTasks(taskList);
                }
                break;
            case 2: // Buscar/Editar Tareas
                console.clear();
                if (taskList.length == 0) {
                    console.log("Tu lista de tareas se encuentra vacia!");
                }
                else {
                    console.log("Ingrese el titulo de la tarea a buscar: ");
                    newTask = searchTask(taskList, prompt("> "))
                    if (newTask) {
                        taskMake(newTask); // taskMake modifica 'newTask' por referencia
                        newTask = null;

                        // Guarda la lista despues de editar
                        await saveTasks(taskList);
                    }
                }
                break;
            case 3: // Agregar Tarea
                console.clear();
                newTask = taskMake(false);
                if (newTask) {
                    taskList.push(newTask);

                    // Guarda la lista despues de agregar una nueva tarea
                    await saveTasks(taskList);
                    newTask = null;
                } else {
                    console.log("Se ha cancelado la tarea");
                }
                break;
            default: // Seleccion invalida
                console.clear();
                console.log("Ha ingresado el valor " + menu + ", por favor ingrese un valor correcto!");
                break;
        }
        menu = 0;
    } while (loop);
}

main();