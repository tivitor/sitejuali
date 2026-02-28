"use client"

import { ArrowRight, MessageCircle } from "lucide-react"
import { motion } from "framer-motion"
import { whatsappUrl } from "@/lib/data"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-background">
      <div className="mx-auto flex max-w-7xl flex-col items-center px-4 pb-20 pt-16 text-center md:pb-28 md:pt-24 lg:px-8">
        {/* Decorative element */}
        <div className="absolute right-0 top-0 h-[500px] w-[500px] -translate-y-1/2 translate-x-1/2 rounded-full bg-accent/5" />
        <div className="absolute bottom-0 left-0 h-[400px] w-[400px] -translate-x-1/3 translate-y-1/3 rounded-full bg-accent/5" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative z-10"
        >
          <p className="mb-6 text-sm uppercase tracking-[0.25em] text-accent">
            Curadoria com amor
          </p>

          <h1 className="mx-auto max-w-3xl text-balance font-serif text-4xl leading-tight text-foreground md:text-5xl lg:text-6xl">
            Curadoria com amor, pra você se sentir bem em cada escolha.
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
            Peças escolhidas a dedo. Atendimento rápido no WhatsApp. Envio para todo o Brasil.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="relative z-10 mt-10 flex flex-col items-center gap-4 sm:flex-row"
        >
          <a
            href={whatsappUrl("Oi! Vim pelo site da Juáli. Quero ajuda pra escolher um look 🙂")}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 rounded-full bg-accent px-8 py-4 text-base font-medium text-accent-foreground transition-all hover:scale-[1.02] hover:opacity-90"
          >
            <MessageCircle className="h-5 w-5" />
            Quero ajuda pra escolher
          </a>
          <a
            href="#mais-pedidos"
            className="flex items-center gap-2 rounded-full border border-border bg-background px-8 py-4 text-base font-medium text-foreground transition-all hover:bg-secondary"
          >
            Ver mais pedidos
            <ArrowRight className="h-4 w-4" />
          </a>
        </motion.div>

        {/* Hero visual placeholder */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="relative z-10 mt-16 w-full max-w-4xl"
        >
          <div className="aspect-[16/7] w-full overflow-hidden rounded-2xl border border-border bg-secondary">
            <div className="flex h-full w-full items-end justify-between p-8 md:p-12">
              <div className="flex flex-col gap-2">
                <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  Nova Coleção
                </span>
                <span className="font-serif text-lg text-foreground md:text-2xl">
                  Primavera 2026
                </span>
              </div>
              <div className="flex gap-3">
                {["#D4C5B0", "#B8C5B2", "#A8A8A0", "#C4B098"].map((color) => (
                  <div
                    key={color}
                    className="h-8 w-8 rounded-full border border-border md:h-12 md:w-12"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
