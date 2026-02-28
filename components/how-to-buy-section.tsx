"use client"

import { ShoppingBag, Ruler, CreditCard } from "lucide-react"
import { motion } from "framer-motion"

const steps = [
  {
    icon: ShoppingBag,
    step: "01",
    title: "Escolha as peças",
    description: "Navegue pelo site ou peça sugestões direto no WhatsApp. A gente monta o look com você.",
  },
  {
    icon: Ruler,
    step: "02",
    title: "Atendimento + medidas",
    description: "Tire dúvidas sobre tamanho, tecido e caimento. A gente te ajuda a acertar no tamanho.",
  },
  {
    icon: CreditCard,
    step: "03",
    title: "Pagamento e envio",
    description: "Pague no cartão de forma segura. Enviamos pra todo o Brasil com rastreio.",
  },
]

export function HowToBuySection() {
  return (
    <section id="como-comprar" className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <p className="mb-3 text-sm uppercase tracking-[0.25em] text-accent">
            Simples e rápido
          </p>
          <h2 className="font-serif text-3xl text-foreground md:text-4xl">
            Como Comprar
          </h2>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-3">
          {steps.map((item, i) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="relative rounded-xl border border-border bg-card p-8 text-center"
            >
              <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-accent/10">
                <item.icon className="h-6 w-6 text-accent" />
              </div>
              <span className="mb-3 block text-xs font-medium uppercase tracking-[0.2em] text-accent">
                Passo {item.step}
              </span>
              <h3 className="mb-3 font-serif text-xl text-foreground">{item.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-10 text-center text-sm text-muted-foreground"
        >
          A gente te ajuda a acertar no tamanho. Atendimento humano, sem robô.
        </motion.p>
      </div>
    </section>
  )
}
