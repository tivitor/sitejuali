"use client"

import { MessageCircle, Flame } from "lucide-react"
import { motion } from "framer-motion"
import { bestSellers, whatsappUrl } from "@/lib/data"

export function BestSellersSection() {
  return (
    <section id="mais-pedidos" className="bg-secondary py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <p className="mb-3 text-sm uppercase tracking-[0.25em] text-accent">
            As favoritas
          </p>
          <h2 className="font-serif text-3xl text-foreground md:text-4xl">
            Mais Pedidos
          </h2>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-3">
          {bestSellers.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="group overflow-hidden rounded-xl border border-border bg-card"
            >
              <div
                className="relative aspect-[3/4] w-full"
                style={{ backgroundColor: item.color }}
              >
                <div className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full bg-background/90 px-3 py-1.5 text-xs font-medium text-foreground backdrop-blur-sm">
                  <Flame className="h-3.5 w-3.5 text-accent" />
                  {item.badge}
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-foreground/20 to-transparent p-6 pt-16">
                  <p className="font-serif text-2xl text-background">{item.name}</p>
                </div>
              </div>
              <div className="p-6">
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
                <p className="mt-3 text-base font-medium text-foreground">
                  {item.priceRange}
                </p>
                <a
                  href={whatsappUrl(
                    `Oi! Me mostra opções parecidas com ${item.name}. Tem disponível?`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
                >
                  <MessageCircle className="h-4 w-4" />
                  Me mostra opções parecidas
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
