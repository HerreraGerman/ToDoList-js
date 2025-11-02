import { viewTask } from '../prompt/getMenu.js';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);

const prompt = require('prompt-sync')();

export function searchTask(taskList, busqueda) {
    let foundCount = 0;
    let foundList = [];
    for (let i = 0; i < taskList.length; i++) {
        if (taskList[i].titulo.toLowerCase().includes(busqueda.toLowerCase())) {
            foundCount++;
            foundList[foundCount] = taskList[i];
            console.log("[" + foundCount + "]" + taskList[i].titulo);
        }
    }
    return chooseEdit(foundList, foundCount);
}

export function chooseEdit(foundList, foundCount) {
    if (foundCount != 0) {
        console.log("Deseas ver los detalles de alguna tarea?");
        console.log("Introduce el numero o 0 para volver.");
        let i = prompt();
        let index = Math.floor(i);
        if (isNaN(index) || index == 0 || !foundList[index]) {
            console.clear();
            return false;
        }
        else {
            return foundList[index];
        }
    }
}