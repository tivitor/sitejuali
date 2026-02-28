"use client"

import { MapPin, Navigation } from "lucide-react"
import { motion } from "framer-motion"

export function LocationSection() {
  return (
    <section id="localizacao" className="bg-secondary py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <p className="mb-3 text-sm uppercase tracking-[0.25em] text-accent">
            Onde estamos
          </p>
          <h2 className="font-serif text-3xl text-foreground md:text-4xl">
            Localização
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-lg"
        >
          <div className="overflow-hidden rounded-xl border border-border bg-card">
            {/* Map placeholder */}
            <div className="flex aspect-[16/9] items-center justify-center bg-muted">
              <div className="flex flex-col items-center gap-3 text-muted-foreground">
                <MapPin className="h-10 w-10 text-accent/50" />
                <span className="text-sm">Bocaiúva - MG</span>
              </div>
            </div>

            <div className="p-6 text-center">
              <h3 className="font-serif text-xl text-foreground">Bocaiúva - MG</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Norte de Minas Gerais. Atendemos presencialmente e enviamos pra todo o Brasil.
              </p>
              <a
                href="https://maps.google.com/?q=Bocaiúva+MG"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 rounded-full border border-border bg-background px-6 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
              >
                <Navigation className="h-4 w-4" />
                Ver rota no Google Maps
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
