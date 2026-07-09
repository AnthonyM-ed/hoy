export interface DayTask {
    id: string;
    title: string;
    icon: string;

    startTime: string;

    duration: number;

    fixed: boolean;

    reason?: string;
}

export interface ParsedTask {
    id: string;
    title: string;
    icon: string;

    duration: number;

    fixedTime?: string;
}