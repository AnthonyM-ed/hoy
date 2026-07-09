"use client";

import { CheckCircle2, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

interface FinishScreenProps {
    completedTasks: number;
    onRestart: () => void;
}

export default function FinishScreen({
    completedTasks,
    onRestart
}: FinishScreenProps) {

    return (
        <main className="min-h-screen flex items-center justify-center px-6">

            <motion.section
                initial={{
                    opacity: 0,
                    y: 30
                }}
                animate={{
                    opacity: 1,
                    y: 0
                }}
                transition={{
                    duration: 0.5
                }}
                className="
                    w-full
                    max-w-md
                    rounded-3xl
                    border
                    bg-card
                    p-10
                    text-center
                    shadow-sm
                "
            >

                <div
                    className="
                        mx-auto
                        mb-6
                        flex
                        h-16
                        w-16
                        items-center
                        justify-center
                        rounded-full
                        bg-primary/10
                    "
                >
                    <CheckCircle2
                        size={34}
                        className="text-primary"
                    />
                </div>

                <h1
                    className="
                        text-3xl
                        font-semibold
                        tracking-tight
                    "
                >
                    ¡Buen trabajo!
                </h1>

                <p
                    className="
                        mt-4
                        text-muted-foreground
                    "
                >
                    Terminaste
                    <span className="font-medium text-foreground">
                        {" "}
                        {completedTasks}{" "}
                    </span>
                    {completedTasks === 1
                        ? "actividad"
                        : "actividades"}
                    .
                </p>

                <p
                    className="
                        mt-2
                        text-sm
                        text-muted-foreground
                    "
                >
                    Espero que hayas tenido un día productivo.
                </p>

                <Button
                    size="lg"
                    onClick={() => {
                        setTimeout(onRestart, 250);
                    }}
                    className="
                        mt-8
                        w-full
                        gap-2
                        rounded-full
                    "
                >
                    <RotateCcw size={18} />
                    Organizar otro día
                </Button>

            </motion.section>

        </main>
    );
}