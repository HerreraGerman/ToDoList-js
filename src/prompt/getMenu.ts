import { warningText } from '../text/warning.ts';
import { chooseEdit } from '../menus/search.ts';
import type { Task } from '../text/taskType.ts';
import promptSync from 'prompt-sync';

export function viewTask(taskList: Task[]): void | ReturnType<typeof chooseEdit> {
    const prompt = promptSync();
    let foundList: Task[] = [];
    let filter: number = Number(prompt("> "));
    let filterType: string = "";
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
            warningText(filterType);
            return;
    }
    console.log("Estas son todas tus tareas " + filterType + ": ");

    for (const task of taskList) {
        if (task.status == filter - 1 || filter == 1) {
            console.log(`[${foundList.length + 1}] ${task.titulo}`);
            foundList.push(task);
        }
    }
    return chooseEdit(foundList);
}