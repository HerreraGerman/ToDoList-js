import * as dates from 'date-fns';

export function isNewEmptyCheck(newTask) {
    if(newTask.titulo == "sin nombre" || newTask.titulo == "" || newTask.titulo == undefined || newTask.titulo == null)
        {
            return 'titulo';
        }
        return false;
}

export function dateCheck(dateString) {
    let result = dates.parse(dateString, 'yyyy-MM-dd', new Date());
    return dates.isValid(result);
}

export function rangeCheck(number, max) {
    if(!isNaN(number)) {
        number = Math.floor(number);
        return (number >= 1 && number <= max)
    }
    return false;
}