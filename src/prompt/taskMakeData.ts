import { warningText } from '../text/warning.ts';
import { format, parse } from 'date-fns';
import { dateCheck } from '../menus/check.ts';
import promptSync from 'prompt-sync';

const prompt = promptSync();

export function taskMakeNumber(dataName: string, extraData: string) {
    console.clear();
    console.log("Ingrese " + dataName + " de la tarea " + extraData);
    let taskData: number = Number(prompt("> "));
    if (isNaN(taskData)) {
        warningText(taskData);
        return;
    }
    return taskData;
}

export function taskMakeString(dataName: string, extraData: string, limit: number) {
    console.clear();
    console.log("Ingrese " + dataName + " de la tarea " + extraData);
    let taskData: string = prompt("> ");
    return taskData.trimEnd();
}

export function taskSetDate(dataName: string, extraData: string, fechaCreacion: string) {
    console.clear();
    console.log("Ingrese " + dataName + " de la tarea " + extraData);
    let taskDataString = prompt("> ");
    if (taskDataString && dateCheck(taskDataString)) {
        const vencimientoDate = parse(taskDataString, 'yyyy-MM-dd', new Date());

        // Se parsea la fecha ingresada en formato 'yyyy-MM-dd'
        const internalFormat = 'yyyy/MM/dd - hh:mm a \' Hora Estandar Argentina\'';
        const creacionDate = parse(fechaCreacion, internalFormat, new Date());
        if (vencimientoDate > creacionDate) {
            return format(vencimientoDate, 'yyyy/MM/dd');
        }
        else {
            console.log("La fecha no puede ser mas antigua que la creacion de la tarea!");
            return null;
        }
    }
    else {
        console.log("Fecha Invalida!");
        return null;
    }
}

export function lastEditDate() {
    let editDate = format(new Date, 'yyyy/MM/dd - hh:mm a') + ' Hora Estandar Argentina';
    return editDate;
}