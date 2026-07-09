import { ParsedTask } from "@/types/task";

interface ActivityDefinition {
    title: string;
    icon: string;
    keywords: string[];
    defaultDuration: number;
}

const ACTIVITY_DEFINITIONS: ActivityDefinition[] = [
    {
        title: "Estudiar",
        icon: "📚",
        keywords: [
            "estudiar",
            "estudio",
            "repasar",
            "curso",
            "clase",
            "universidad",
            "parcial",
            "examen"
        ],
        defaultDuration: 120
    },
    {
        title: "Entrenar",
        icon: "🏋️",
        keywords: [
            "gym",
            "gimnasio",
            "entrenar",
            "ejercicio",
            "correr",
            "caminar"
        ],
        defaultDuration: 60
    },
    {
        title: "Reunión",
        icon: "📞",
        keywords: [
            "reunión",
            "meeting",
            "llamada",
            "videollamada"
        ],
        defaultDuration: 30
    },
    {
        title: "Comprar",
        icon: "🛒",
        keywords: [
            "comprar",
            "mercado",
            "super",
            "supermercado"
        ],
        defaultDuration: 45
    },
    {
        title: "Leer",
        icon: "📖",
        keywords: [
            "leer",
            "lectura",
            "libro"
        ],
        defaultDuration: 60
    },
    {
        title: "Tarea",
        icon: "📖",
        keywords: [
            "tarea",
            "deber",
            "trabajo",
            "asignación",
            "proyecto",
            "ensayo",
            "informe"
        ],
        defaultDuration: 120
    }
];

function splitIntoSegments(text: string): string[] {
    return text
        .toLowerCase()
        .split(/,| y | luego | después | despues |\n/i)
        .map(segment => segment.trim())
        .filter(Boolean);
}

function matchesActivity(
    segment: string,
    keywords: string[]
): boolean {

    return keywords.some(keyword =>
        segment.includes(keyword)
    );
}

function extractDuration(
    segment: string,
    defaultDuration: number
): number {

    const hoursMatch =
        segment.match(/(\d+)\s*(hora|horas|h)/i);

    if (hoursMatch) {
        return Number(hoursMatch[1]) * 60;
    }

    const minutesMatch =
        segment.match(/(\d+)\s*(min|minuto|minutos)/i);

    if (minutesMatch) {
        return Number(minutesMatch[1]);
    }

    return defaultDuration;
}

function extractTime(
    segment: string
): string | undefined {

    const match =
        segment.match(/(\d{1,2})(?::(\d{2}))?\s*(am|pm)?/i);

    if (!match) return undefined;

    let hour = Number(match[1]);
    const minute = Number(match[2] ?? "0");

    const meridiem = match[3]?.toLowerCase();

    if (meridiem === "pm" && hour < 12) {
        hour += 12;
    }

    if (meridiem === "am" && hour === 12) {
        hour = 0;
    }

    return `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
}

export function parseInput(text: string): ParsedTask[] {

    const tasks: ParsedTask[] = [];

    const segments = splitIntoSegments(text);

    for (const segment of segments) {

        const activity = ACTIVITY_DEFINITIONS.find(activity =>
            matchesActivity(segment, activity.keywords)
        );

        if (activity) {

            tasks.push({
                id: crypto.randomUUID(),
                title: activity.title,
                icon: activity.icon,
                duration: extractDuration(
                    segment,
                    activity.defaultDuration
                ),
                fixedTime: extractTime(segment)
            });

            continue;
        }

        tasks.push({
            id: crypto.randomUUID(),
            title:
                segment.charAt(0).toUpperCase() +
                segment.slice(1),
            icon: "📝",
            duration: extractDuration(segment, 60),
            fixedTime: extractTime(segment)
        });

    }

    return tasks;
}