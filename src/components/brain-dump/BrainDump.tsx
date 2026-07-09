"use client";

import { useState } from "react";

import InputScreen from "@/components/input";
import ProcessingScreen from "@/components/processing";
import TimelineScreen from "@/components/timeline";
import { DayTask } from "@/types/task";
import { parseInput } from "@/lib/parser";
import { scheduleTasks } from "@/lib/scheduler";
import FinishScreen from "@/components/finish";

type Step = "input" | "processing" | "timeline" | "finish";

export default function BrainDump() {
  const [step, setStep] = useState<Step>("input");
  const [dayTasks, setDayTasks] = useState<DayTask[]>([]);
  const completedTasks = dayTasks.length;

  switch (step) {
    case "input":
      return (
        <InputScreen 
            onSubmit={(content) => {
              const parsedTasks = parseInput(content);
              const scheduledTasks = scheduleTasks(parsedTasks);
              setDayTasks(scheduledTasks);
              setStep("processing");
            }}
        />
      );

    case "processing":
      return (
        <ProcessingScreen
            onComplete={() => setStep("timeline")}
        />
      );

    case "timeline":
      return (
        <TimelineScreen
            tasks={dayTasks}
            onFinish={() => setStep("finish")}
        />
      );

    case "finish":
      return (
        <FinishScreen
          completedTasks={completedTasks}
          onRestart={() => {
              setDayTasks([]);
              setStep("input");
          }}
        />
      );

    default:
      return null;
  }
}