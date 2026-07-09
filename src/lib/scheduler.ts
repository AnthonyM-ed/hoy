import { ParsedTask, DayTask } from "@/types/task";

const START_OF_DAY = 8 * 60; // 08:00

function minutesToTime(totalMinutes: number): string {
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;

    return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
}

function generateReason(task: ParsedTask): string | undefined {
    if (task.fixedTime) {
        return "Respeté este horario porque indicaste una hora específica.";
    }

    if (task.duration >= 120) {
        return "La programé temprano porque requiere un bloque largo de concentración.";
    }

    if (task.title === "Entrenar") {
        return "La ubiqué después de las tareas principales para mantener un flujo equilibrado.";
    }

    return undefined;
}

export function scheduleTasks(tasks: ParsedTask[]): DayTask[] {

    let currentTime = START_OF_DAY;

    return tasks.map(task => {

        const startTime = task.fixedTime ?? minutesToTime(currentTime);

        if (!task.fixedTime) {
            currentTime += task.duration;
        }

        return {
            id: task.id,
            title: task.title,
            icon: task.icon,

            startTime,

            duration: task.duration,

            fixed: !!task.fixedTime,

            reason: generateReason(task)
        };
    });

}