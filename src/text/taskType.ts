export interface Task {
    titulo: string;
    descripcion: string | null;
    status: number;
    dificultad: number;
    vencimiento: string | null;
    fechaCreacion: string | null;
    ultimaEdicion: string | null;
}