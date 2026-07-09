"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

interface InputScreenProps {
  onSubmit: (content: string) => void;
}

export default function InputScreen({ onSubmit }: InputScreenProps) {
  const [content, setContent] = useState("");

  function handleSubmit() {
    if (!content.trim()) return;

    onSubmit(content);
  }

  return (
    <main className="min-h-screen flex items-center justify-center px-6">
      <section className="w-full max-w-2xl space-y-10 text-center">

        {/* Saludo */}
        <div className="space-y-4">
          <p className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <Sparkles size={16} strokeWidth={1.8}/>
            Buenos días
          </p>

          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight">
            ¿Qué tienes en mente hoy?
          </h1>

          <p className="text-muted-foreground text-lg">
            Lo que necesites hacer, yo me encargo de ordenarlo.
          </p>
        </div>


        {/* Entrada */}
        <div className="space-y-5">

          <Textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Tengo una reunión a las 3, quiero entrenar, estudiar para el examen..."
            className="
              min-h-52
              rounded-[2rem]
              border-muted
              bg-background
              p-7
              text-lg
              shadow-sm
              placeholder:text-muted-foreground/60
              focus-visible:ring-1
            "
          />


          <Button
            size="lg"
            className="
              rounded-full
              px-8
              gap-2
              transition-all
            "
            disabled={!content.trim()}
            onClick={()=> onSubmit(content)}
          >
            Organizar mi día
            <ArrowRight size={18}/>
          </Button>

        </div>

      </section>
    </main>
  );
}