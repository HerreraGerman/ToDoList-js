"use strict";
import { mainMenu, viewMenu } from './text/menus.js';
import { taskMake } from './menus/taskMake.js';
import { searchTask } from './menus/search.js';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);

const prompt = require('prompt-sync')();

async function main() {
    let menu = 0;
    let loop = true;
    let newTask = null;
    const taskList = [];
    // Preguntar nombre de usuario
    console.clear();
    console.log("¿Cual es tu nombre?")
    let username = prompt();
    username.slice(0, 30);
    console.clear();
    do {
        console.log("Hola " + username + "!");
        mainMenu();
        menu = Number(prompt());
        switch (menu) {
            case 0:
                loop = false;
                console.clear();
                console.log("Terminando Programa - See you next time!");
                break;
            case 1:
                console.clear();
                newTask = viewMenu(taskList);
                if (newTask) {
                    taskMake(newTask);
                    newTask = null;
                }
                break;
            case 2:
                console.clear();
                if (taskList.length == 0) {
                    console.log("Tu lista de tareas se encuentra vacia!");
                }
                else {
                    console.log("Ingrese el titulo de la tarea a buscar:");
                    newTask = searchTask(taskList, prompt())
                    if (newTask) {
                        taskMake(newTask);
                        newTask = null;
                    }
                }
                break;
            case 3:
                console.clear();
                newTask = taskMake(false);
                if (newTask) {
                    taskList.push(newTask);
                    newTask = null;
                } else {
                    console.log("Se ha cancelado la tarea");
                }
                break;
            default:
                console.clear();
                console.log("Ha ingresado el valor " + menu + ", por favor ingrese un valor correcto!");
                break;
        }
        menu = 0;
    } while (loop);
}

main();