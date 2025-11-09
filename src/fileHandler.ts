// Se importa 'fs/promises' para metodos asincronos
// Se importan los "traductores" de mapper
import fs from 'fs/promises';
import { transformJsonToTask, transformTaskToJson } from './mapper.ts';
import type { Task } from './text/taskType.ts';
import { json } from 'stream/consumers';

// Se define una constante para el nombre del archivo
const FILE_PATH = './tasks.json';

/**
 * Se cargan las tareas desde el archivo tasks.json
 * @returns {Promise<Array<Task | null>>} Un array de instancias de la clase 'task'
 */
// <>
export async function loadTasks(): Promise<(Task | null)[]> {
    try {
        // Primero, se intenta leer el archivo
        const data = await fs.readFile(FILE_PATH, 'utf-8');

        // Segundo, se intenta parsear el texto como JSON
        const jsonTasks = JSON.parse(data);

        // Tercero, se valida que sea uun array
        if (!Array.isArray(jsonTasks)) {
            console.warn("Advertencia: El archivo task.json no contenia un array. Se iniciara con una lista vacia.")
            return [];
        }

        // Cuarto, se transforma cada objeto JSON en una instancia de la clase 'task'
        // Se usa filter(Boolean) o filter(t => t !== null) para descaratar tareas invalidas
        const taskList = jsonTasks.map(transformJsonToTask).filter(Boolean);

        console.log(`Se cargaron ${taskList.length} tareas desde ${FILE_PATH}`);
        return taskList;

    } catch (error: any) {
        // Manejo de errores

        // Caso 1: El archivo no existe (ENONET = Error NO ENtity)
        // En este caso se nos dio el archivo, pero si fuera un programa nuevo esto seria normal la primera vez que se ejecuta
        if (error.code === 'ENOENT') {
            console.log("Error: No se encontro tasks.json. Se iniciara con una lista vacia.")
            return []; // Devuelve la lista vacia
        }
        // Caso 2: JSON esta mal formateado (SyntaxError), no deberia pasar
        else if (error instanceof SyntaxError) {
            console.error("Error: El archivo tasks.json esta mal formateado o corrupto.");
            return [];
        }
        // Caso 3: Otros errores
        else {
            console.error("Error: Ocurrio algo inesperado al leer el archivo:", error)
            throw error; // Lanzar error detiene la ejecucion
        }
    }
}

/**
 * Guarda la lista de tareas actual en el archivo tasks.json
 * @param{Task[]} taskList - El array de instancias de 'task' a guardar.
 */
export async function saveTasks(taskList: Task[]): Promise<void> {
    try {
        // Primero, se transforma la lista de clases 'task' a objetos JSON puros
        const jsonTasks = taskList.map(transformTaskToJson);

        // Segundo, se convierte el array de objetos a un string JSON
        const jsonData = JSON.stringify(jsonTasks, null, 2);

        // Tercero, se escribe el string al archivo
        await fs.writeFile(FILE_PATH, jsonData, 'utf-8');

        console.log(`Se guardaron ${taskList.length} tareas en ${FILE_PATH}`);
    } catch (error) {
        // Manejo de errores
        console.error("Error: No se pudo guardar las tareas:", error);
    }
}