import { estados, dificultades } from '../task/maps.ts';
import type { Task } from './taskType.ts';
import { taskMake } from '../menus/taskMake.ts';
import promptSync from 'prompt-sync';

export function taskDetail(task: Task | null) {
    const prompt = promptSync();
    let editar: string = '0';
    if(task) {
        const taskEstado = estados.get(task.status);
        const taskDificultad = dificultades.get(task.dificultad);
        console.log("Esta es la tarea que elegiste\n");
        console.log(task.titulo);
        console.log(task.descripcion);
        console.log("Estado: " + taskEstado);
        console.log("Dificultad: " + taskDificultad);
        console.log("Vencimiento: " + task.vencimiento);
        console.log("Fecha de Creacion: " + task.fechaCreacion);

        console.log("\nSi deseas editarla, presiona E.");
        console.log("Presiona cualquier otra tecla para continuar.");
        editar = prompt("> ");
        if (editar.toLowerCase() == 'e') {
            taskMake(task);
        }
    }
}