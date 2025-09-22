import { chooseEdit } from '../menus/search.js';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);

const prompt = require('prompt-sync')();

export function viewTask(taskList) {
    let foundCount = 0;
    let foundList = [];
    let filter = Number(prompt());
    let filterType = null;
    console.clear();
    switch (filter) {
        case 1:
            filterType = "";
            break;
        case 2:
            filterType = "pendientes";
            break;
        case 3:
            filterType = "en curso";
            break;
        case 4:
            filterType = "terminadas";
            break;
        case 0:
            return;
        default:
            console.log("Ha ingresado el valor " + filter + ", por favor ingrese un valor correcto!");
            return;
    }
    console.log("Estas son todas tus tareas " + filterType + ": ");
    for (let i = 0; i < taskList.length; i++) {
        if (taskList[i].status == filter - 1 || filter == 1) {
            console.log("[" + (i + 1) + "] " + taskList[i].titulo);
            foundCount++;
            foundList[foundCount] = taskList[i];
        }
    }
    return chooseEdit(foundList, foundCount);
}