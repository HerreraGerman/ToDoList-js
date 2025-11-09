import { warningText } from '../text/warning.ts';
import { task } from '../task/task.ts';
import { makeMenu } from '../text/menus.ts';
import * as taskMakeData from '../prompt/taskMakeData.ts';
import * as mapas from '../task/maps.ts';
import { isNewEmptyCheck, rangeCheck } from './check.ts';
import type { Task } from '../text/taskType.ts';
import promptSync from 'prompt-sync';

export function taskMake(initialState?: Task): Task | null {
    const prompt = promptSync();

    let workingTask: Task = initialState 
        ? { ...initialState } 
        : new task();

    const isNewTask = !initialState;

    while (true) {
        console.clear();
        makeMenu(workingTask, mapas.estados, mapas.dificultades, isNewTask);
        const menu = Number(prompt("> "));

        switch (menu) {
            case 1: // Nombre
                console.clear();
                workingTask = {
                    ...workingTask,
                    titulo: taskMakeData.taskMakeString('el nombre', '(100 caracteres maximo)', 100),
                    ultimaEdicion: taskMakeData.lastEditDate()
                };
                break;
            case 2: // Descripcion
                console.clear();
                workingTask = {
                    ...workingTask,
                    descripcion: taskMakeData.taskMakeString('una descripcion', '(500 caracteres maximo)', 500),
                    ultimaEdicion: taskMakeData.lastEditDate()
                };
                break;
            case 3: // Estado
                console.clear();
                const newStatus = taskMakeData.taskMakeNumber('el estado', workingTask.titulo +
                    '\n[1] Pendiente\n[2] En curso\n[3] Terminada\n[4] Cancelada');
                if (newStatus !== undefined && rangeCheck(newStatus, 4)) {
                    workingTask = { ...workingTask, status: newStatus, ultimaEdicion: taskMakeData.lastEditDate() };
                }
                break;
            case 4: // Dificultad
                console.clear();
                const newDificultad = taskMakeData.taskMakeNumber('la dificultad', workingTask.titulo +
                    '\n[1] Facil\n[2] Normal\n[3] Dificil');
                if (newDificultad !== undefined && rangeCheck(newDificultad, 3)) {
                    workingTask = { ...workingTask, dificultad: newDificultad, ultimaEdicion: taskMakeData.lastEditDate() };
                }
                break;
            case 5: // Vencimiento
                if (workingTask.fechaCreacion) {
                    const newVencimiento = taskMakeData.taskSetDate('vencimiento', ' (yyyy-mm-dd)', workingTask.fechaCreacion);
                    workingTask = { ...workingTask, vencimiento: newVencimiento, ultimaEdicion: taskMakeData.lastEditDate() };
                } else {
                    console.log("Error: La tarea debe ser guardada primero para tener fecha de creación.");
                    prompt("Presione Enter para continuar...");
                }
                break;
            case 0: // Guardar Tarea
                console.clear();
                return workingTask;
            case -1: // Salir sin guardar
                console.clear();
                return null;
            default: // Opcion invalida
                console.clear();
                warningText(menu);
                break;
        }
    }
}