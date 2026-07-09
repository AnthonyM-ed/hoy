"use client";

import TimelineBlock from "./TimelineBlock";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { DndContext, closestCenter, DragOverlay } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy, arrayMove } from "@dnd-kit/sortable";
import { useState } from "react";
import { DayTask } from "@/types/task";
import { Button } from "../ui/button";

interface TimelineScreenProps{
    tasks: DayTask[];
    onFinish: () => void;
}

export default function TimelineScreen({ tasks: initialTasks, onFinish }: TimelineScreenProps){
    const [activeTask, setActiveTask] = useState <DayTask | null>(null);
    const [tasks,setTasks] = useState(initialTasks);

    return (
        <main className="min-h-screen px-6 py-12">
            <section className="mx-auto max-w-xl space-y-10">
                <header className="space-y-2">
                    <h1 className="
                        flex
                        items-center
                        gap-2
                        text-3xl
                        font-semibold
                        tracking-tight
                    ">
                        Tu día está listo <Sparkles size={20}/>
                    </h1>


                    <p className="
                        text-muted-foreground
                    ">
                        Puedes mover cualquier bloque si quieres ajustarlo.
                    </p>

                </header>

                <div className="relative">

                    {/* Línea central */}
                    <div
                        className="
                            absolute
                            left-0
                            top-0
                            bottom-0
                            w-px
                            bg-border
                        "
                    />

                    <motion.div
                        className="space-y-6 pl-6"
                        initial="hidden"
                        animate="visible"
                        variants={{
                            hidden: {},
                            visible: {
                                transition: {
                                    staggerChildren: 0.15,
                                },
                            },
                        }}
                    >
                        <DndContext
                            collisionDetection={closestCenter}
                            onDragStart={(event)=>{

                                const task = tasks.find(
                                    item => item.id === String(event.active.id)
                                );

                                setActiveTask(task ?? null);

                            }}
                            onDragEnd={(event)=>{
                                setActiveTask(null);
                                const {
                                    active,
                                    over
                                } = event;

                                if(!over) return;

                                if(active.id !== over.id){
                                    setTasks((items)=>{

                                        const oldIndex =
                                        items.findIndex(
                                            item=>item.id === active.id
                                        );

                                        const newIndex =
                                        items.findIndex(
                                            item=>item.id === over.id
                                        );

                                        return arrayMove(
                                            items,
                                            oldIndex,
                                            newIndex
                                        );
                                    });
                                }
                            }}
                        >
                            <SortableContext
                                items={tasks}
                                strategy={verticalListSortingStrategy}
                            >
                                {
                                    tasks.map(task=>(
                                        <TimelineBlock
                                            key={task.id}
                                            {...task}
                                            isDragging={activeTask?.id === task.id}
                                        />
                                    ))
                                }
                            </SortableContext>

                            <DragOverlay>
                                {
                                    activeTask && (
                                        <motion.div
                                            initial={{
                                                opacity:0,
                                                scale:0.9,
                                                y:10
                                            }}
                                            animate={{
                                                opacity:1,
                                                scale:1.05,
                                                y:0
                                            }}
                                            transition={{
                                                duration:0.2
                                            }}
                                            className="
                                                font-semibold
                                                flex
                                                items-center
                                                gap-3
                                                rounded-3xl
                                                text-lg
                                                border
                                                bg-card
                                                p-6
                                                shadow-xl
                                            "
                                        >
                                            <span className="text-xl">
                                                {activeTask.icon}
                                            </span>

                                            <span>
                                                {activeTask.title}
                                            </span>
                                        </motion.div>
                                    )
                                }
                            </DragOverlay>
                        </DndContext>

                    </motion.div>
                </div>

                <Button
                    onClick={() => onFinish()}
                >
                    Finalizar día
                </Button>
            </section>
            
        </main>
    )
}