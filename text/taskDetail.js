import { estados, dificultades } from '../task/maps.js';
import { taskMake } from '../menus/taskMake.js';
import promptSync from 'prompt-sync';

export function taskDetail(task) {
    const prompt = promptSync();
    let editar = '0';
    if(task) {
        const taskEstado = estados.get(task.status);
        const taskDificultad = dificultades.get(task.dificultad);
        console.log("Esta es la tarea que elegiste");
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