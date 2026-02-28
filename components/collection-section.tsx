"use client"

import { MessageCircle } from "lucide-react"
import { motion } from "framer-motion"
import { products, whatsappUrl } from "@/lib/data"

const tagStyles: Record<string, string> = {
  novo: "bg-accent/15 text-accent",
  atemporal: "bg-foreground/10 text-foreground",
  "best-seller": "bg-accent/15 text-accent",
}

const tagLabels: Record<string, string> = {
  novo: "Novo",
  atemporal: "Atemporal",
  "best-seller": "Best-seller",
}

export function CollectionSection() {
  return (
    <section id="colecao" className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <p className="mb-3 text-sm uppercase tracking-[0.25em] text-accent">
            Seleção especial
          </p>
          <h2 className="font-serif text-3xl text-foreground md:text-4xl">
            Coleção da Semana
          </h2>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group overflow-hidden rounded-xl border border-border bg-card transition-shadow hover:shadow-lg"
            >
              <div
                className="aspect-[4/5] w-full"
                style={{ backgroundColor: product.color }}
              >
                <div className="flex h-full flex-col justify-between p-5">
                  <span
                    className={`w-fit rounded-full px-3 py-1 text-xs font-medium ${tagStyles[product.tag]}`}
                  >
                    {tagLabels[product.tag]}
                  </span>
                  <div className="rounded-lg bg-background/80 p-4 backdrop-blur-sm">
                    <p className="font-serif text-lg text-foreground">{product.name}</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {product.description}
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between p-5">
                <span className="text-sm font-medium text-foreground">
                  {product.priceRange}
                </span>
                <a
                  href={whatsappUrl(
                    `Oi! Quero esse item: ${product.name}. Meu tamanho é ___. Tem disponível?`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-xs font-medium text-accent-foreground transition-opacity hover:opacity-90"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  Pedir no WhatsApp
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
