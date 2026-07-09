import { Clock, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

interface TimelineBlockProps {
    id: string;
    title: string;
    icon: string;
    startTime: string;
    duration: number;
    reason?: string;
    fixed?: boolean;
    isDragging?: boolean;
}

function formatDuration(minutes: number) {

    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;

    if (hours > 0 && remainingMinutes > 0) {
        return `${hours} h ${remainingMinutes} min`;
    }

    if (hours > 0) {
        return `${hours} hora${hours > 1 ? "s" : ""}`;
    }

    return `${minutes} min`;
}

export default function TimelineBlock({
    id,
    title,
    icon,
    startTime,
    duration,
    reason,
    fixed
}: TimelineBlockProps) {

    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging
    } = useSortable({
        id
    });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition: transition ?? undefined
    };

    return (
        <motion.div
            ref={setNodeRef}
            style={style}
            {...attributes}
            {...listeners}

            initial={{
                opacity: 0,
                y: 20
            }}
            animate={{
                opacity: isDragging ? 0.25 : 1,
                scale: isDragging ? 0.98 : 1,
                y: 0
            }}
            transition={{
                type: "spring",
                stiffness: 320,
                damping: 28
            }}
            className={`
                relative
                rounded-3xl
                border
                p-6
                shadow-sm
                transition-shadow
                ${
                    isDragging
                    ? "opacity-100 bg-muted-foreground/40"
                    : "bg-card hover:shadow-md"
                }
                cursor-grab
                active:cursor-grabbing
            `}
        >
            <div className="
                    absolute
                    -left-[31px]
                    top-6
                    h-3
                    w-3
                    rounded-full
                    bg-background
                    border-2
                    border-primary
                "
            />

            <div className="
                flex
                items-start
                justify-between
            ">

                <div className="flex items-start gap-3">

                    <span className="
                        flex
                        h-10
                        w-10
                        items-center
                        justify-center
                        rounded-xl
                        bg-muted
                        text-xl
                    ">
                        {icon}
                    </span>

                    <div>
                        <h3 className="
                            font-semibold
                            text-lg
                        ">
                            {title}
                        </h3>

                        <p className="
                            flex
                            items-center
                            gap-1
                            text-sm
                            text-muted-foreground
                        ">
                            <Clock size={14} className="shrink-0"/>
                            {startTime} · {formatDuration(duration)}
                        </p>

                    </div>

                </div>

                {
                    fixed && (
                        <span className="
                            rounded-full
                            bg-muted
                            px-3
                            py-1
                            text-xs
                        ">
                            Hora fija
                        </span>
                    )
                }

            </div>

            {
                reason && (
                <p className=" mt-3
                flex
                items-start
                gap-2
                border-t
                pt-3
                text-sm
                text-muted-foreground">
                    <Sparkles size={14} className="mt-0.5 shrink-0"/>
                    <span>{reason}</span>
                </p>
                )
            }

        </motion.div>
    )
}