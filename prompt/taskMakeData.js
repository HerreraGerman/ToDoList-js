import { format, parse, getMilliseconds} from 'date-fns';
import { dateCheck } from '../menus/check.js';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);

const prompt = require('prompt-sync')();

export function taskMakeNumber(dataName, extraData) {
    console.clear();
    console.log("Ingrese " + dataName + " de la tarea " + extraData);
    let taskData = Number(prompt());
    if (isNaN(taskData)) {
        console.log("Ha ingresado el valor " + taskData + ", por favor ingrese un valor correcto!");
        return;
    }
    return taskData;
}

export function taskMakeString(dataName, extraData, limit) {
    console.clear();
    console.log("Ingrese " + dataName + " de la tarea " + extraData);
    let taskData = prompt();
    return taskData.trimEnd();
}

export function taskSetDate(dataName, extraData, fechaCreacion) {
    console.clear();
    console.log("Ingrese " + dataName + " de la tarea " + extraData);
    let taskData = prompt();
    if (dateCheck(taskData)) {
        taskData = parse(taskData, 'yyyy-MM-dd', new Date());
        taskData = format(taskData, 'yyyy/MM/dd');
    }
    else {
        console.log("Fecha Invalida!");
        return null;
    }
    if (taskData > fechaCreacion) {
        return taskData;
    }
    else {
        console.log("La fecha no puede ser mas antigua que la creacion de la tarea!");
    }
}

export function lastEditDate() {
    let editDate = format(new Date, 'yyyy/MM/dd - hh:mm a') + ' Hora Estandar Argentina';
    return editDate;
}