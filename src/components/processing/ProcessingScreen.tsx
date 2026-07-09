"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import {useEffect} from "react";

interface Props {
    onComplete:()=>void;
}

export default function ProcessingScreen({ onComplete }: Props) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="min-h-screen flex items-center justify-center px-6">
      <section className="w-full max-w-xl text-center space-y-8">

        {/* Icono animado */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ 
            opacity: 1, 
            scale: 1 
          }}
          transition={{ duration: 0.5 }}
          className="flex justify-center"
        >
          <div className="
            flex 
            h-16 
            w-16 
            items-center 
            justify-center
            rounded-full
            bg-muted
          ">
            <Sparkles 
              size={28}
              strokeWidth={1.5}
            />
          </div>
        </motion.div>


        {/* Texto principal */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ 
            opacity: 1,
            y: 0
          }}
          transition={{
            delay: 0.2,
            duration: 0.5
          }}
          className="space-y-3"
        >

          <h1 className="
            text-3xl
            md:text-4xl
            font-semibold
            tracking-tight
          ">
            Entendiendo tu día...
          </h1>


          <p className="
            text-muted-foreground
          ">
            Organizamos tus pendientes
            en algo que puedas cumplir.
          </p>

        </motion.div>


        {/* Indicador de pensamiento */}
        <motion.div
          className="flex justify-center gap-2"
        >
          {[0, 1, 2].map((item) => (
            <motion.span
              key={item}
              className="
                h-2
                w-2
                rounded-full
                bg-foreground/30
              "
              animate={{
                y: [0, -6, 0]
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
                delay: item * 0.15
              }}
            />
          ))}
        </motion.div>

      </section>
    </main>
  );
}