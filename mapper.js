import { format, parse, parseISO, isValid } from 'date-fns';
import { task } from './task/task.js';

// ---- Mapas de Traduccion ----
// JSON (String) -> Interno (Number)
const estadoToStatus = new Map ([
    ["PENDING", 1],
    ["IN-PROGRESS", 2],
    ["FINISHED", 3],
    ["CANCELED", 4]
]);

// Interno (Number) -> JSON (String)
const statusToEstado = new Map ([
    [1, "PENDING"],
    [2, "IN-PROGRESS"],
    [3, "FINISHED"],
    [4, "CANCELED"]
]);

/**
 * Transforma un objeto JSON en una instancia de la clase 'task'.
 * Incluye validacion de campos.
 * @param {object} jsonTask - Objeto JSON
 * @returns {task | null} Devuelve una instancia de 'task' o null si el JSON es invalido
 */
export function transformJsonToTask(jsonTask){
    // ---- VALIDACION DE CAMPOS OBLIGATORIOS ----
    // Validacion del titulo
    if (!jsonTask.titulo || typeof jsonTask.titulo !== 'string' || jsonTask.titulo.trim() === "") {
        console.warn("Se ignoro una tarea del JSON por no tener un titulo valido.");
        return null;
    }

    // Validacion de estado
    if (!jsonTask.estado || !estadoToStatus.has(jsonTask.estado)) {
        console.warn(`Se ignoro la tarea "${jsonTask.titulo}" por tener un estado invalido.`)
        return null;
    }

    // Validacion de la fecha de creacion
    if(!jsonTask.creacion || typeof jsonTask.creacion !== 'string') {
        console.warn(`Se ignoro la tarea "${jsonTask.titulo}" por no tener una fecha de creacion.`);
        return null;
    }
    const creacionDate = parseISO(jsonTask.creacion);
    if (!isValid(creacionDate)) {
        console.warn(`Se ignoro la tarea "${jsonTask.titulo}" por tener una fecha de creacion invalida.`)
        return null;
    }

    // ---- Mapeo de Datos ----
    const newTask = new task();
    
    newTask.titulo = jsonTask.titulo;
    newTask.descripcion = jsonTask.descripcion || "sin descripcion";
    newTask.status = estadoToStatus.get(jsonTask.estado);
    
    // Se valida la dificultad, caso contrario es 1 por defecto
    newTask.dificultad = [1, 2, 3].includes(jsonTask.dificultad) ? jsonTask.dificultad : 1;

    // ---- Mapeo de Fechas ----
    // Si hay fecha de ultima edicion, se parsea. Caso contrario se usa la de la creacion.
    const ultimaEdicionDate = (jsonTask.ultimaEdicion && typeof jsonTask.ultimaEdicion === 'string')
    ? parseISO(jsonTask.ultimaEdicion)
    : creacionDate;

    const vencimientoDate = (jsonTask.vencimiento && typeof jsonTask.vencimiento === 'string')
    ? parseISO(jsonTask.vencimiento)
    : null;

    // Se convierte las fechas (Date) a un formato de string interno
    newTask.fechaCreacion = format(creacionDate, 'yyyy/MM/dd - hh:mm a') + ' Hora estandar Argentina';
    newTask.ultimaEdicion = format(isValid(ultimaEdicionDate) ? ultimaEdicionDate : creacionDate, 'yyyy/MM/dd - hh:mm a') + ' Hora Estandar Argentina';
    newTask.vencimiento = isValid(vencimientoDate) ? format(vencimientoDate, 'yyyy/MM/dd'): null;

    return newTask;
}

/**
 * Transforma una instancia de la clase 'task' en un objeto JSON para guardar.
 * @param {task} taskInstance - Instancia de la clase 'task'.
 * @returns {object} Un objeto listo para ser pasado a JSON.
 */
export function transformTaskToJson(taskInstance) {
    // ---- Mapeo de Fechas ----

    // Se define el formato exacto de la variable
    const internalFormat = 'yyyy/MM/dd - hh:mm a \' Hora Estandar Argentina\'';

    // Se parsean los strings de fecha internos para convertirlos a objetos Date
    const creacionDate = parse(taskInstance.fechaCreacion, internalFormat, new Date());
    const ultimaEdicionDate = parse(taskInstance.ultimaEdicion, internalFormat, new Date());

    // El vencimiento tiene un formato diferente o es null
    const vencimientoDate = taskInstance.vencimiento
        ? parse(taskInstance.vencimiento, 'yyyy/MM/dd', new Date())
        : null;

    // Creamos un ISO seguo para la creacion
    const safeCreacionISO = isValid(creacionDate) ? creacionDate.toISOString() : new Date().toISOString();

    // ---- Mapeo de Datos ----
    return {
        titulo: taskInstance.titulo,
        descripcion: taskInstance.descripcion === "sin descripcion" ? null : taskInstance.descripcion,
        estado: statusToEstado.get(taskInstance.status) || "PENDING",
        creacion: safeCreacionISO,
        ultimaEdicion: isValid(ultimaEdicionDate) ? ultimaEdicionDate.toISOString() : safeCreacionISO,
        vencimiento: isValid(vencimientoDate) ? vencimientoDate.toISOString() : null,
        dificultad: taskInstance.dificultad
    };
}