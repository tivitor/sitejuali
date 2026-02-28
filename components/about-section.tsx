"use client"

import { Heart, MessageCircle, Truck, CreditCard } from "lucide-react"
import { motion } from "framer-motion"

const features = [
  { icon: Heart, text: "Curadoria feita com carinho e critério" },
  { icon: MessageCircle, text: "Atendimento humano, sem robô" },
  { icon: Truck, text: "Envio para todo o Brasil com rastreio" },
  { icon: CreditCard, text: "Pagamento seguro no cartão" },
]

export function AboutSection() {
  return (
    <section className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <p className="mb-3 text-sm uppercase tracking-[0.25em] text-accent">
              Nossa história
            </p>
            <h2 className="mb-6 font-serif text-3xl text-foreground md:text-4xl">
              Sobre a Juáli
            </h2>
            <p className="text-base leading-relaxed text-muted-foreground">
              A Juáli nasceu do amor por moda com propósito. Cada peça é escolhida a dedo,
              pensando em mulheres que valorizam qualidade, conforto e estilo. Não somos um
              e-commerce comum: somos uma curadoria, um olhar atento ao que faz sentido pro
              seu guarda-roupa.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Aqui, o atendimento é pessoal. A gente conversa, entende seu estilo e ajuda a
              montar looks que fazem você se sentir bem de verdade.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            {features.map((item, i) => (
              <div
                key={i}
                className="flex flex-col items-center gap-3 rounded-xl border border-border bg-card p-6 text-center"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/10">
                  <item.icon className="h-5 w-5 text-accent" />
                </div>
                <p className="text-sm leading-snug text-foreground">{item.text}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
