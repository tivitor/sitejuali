"use client"

import { MessageCircle, Instagram } from "lucide-react"
import { motion } from "framer-motion"
import { whatsappUrl, INSTAGRAM_LINK } from "@/lib/data"

export function SiteFooter() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center gap-8 text-center"
        >
          <span className="font-serif text-2xl tracking-[0.3em] text-primary-foreground md:text-3xl">
            J U A L I
          </span>

          <p className="max-w-md text-sm leading-relaxed text-primary-foreground/70">
            Curadoria com amor. Peças escolhidas pra quem valoriza estilo, conforto e
            atendimento de verdade.
          </p>

          <div className="flex items-center gap-4">
            <a
              href={INSTAGRAM_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-primary-foreground/20 text-primary-foreground transition-colors hover:bg-primary-foreground/10"
              aria-label="Instagram da Juáli Store"
            >
              <Instagram className="h-5 w-5" />
            </a>
            <a
              href={whatsappUrl("Oi! Vim pelo site da Juáli. Quero ajuda pra escolher um look 🙂")}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-primary-foreground/20 text-primary-foreground transition-colors hover:bg-primary-foreground/10"
              aria-label="WhatsApp da Juáli Store"
            >
              <MessageCircle className="h-5 w-5" />
            </a>
          </div>

          <a
            href={whatsappUrl("Oi! Vim pelo site da Juáli. Quero ajuda pra escolher um look 🙂")}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 rounded-full bg-accent px-8 py-4 text-base font-medium text-accent-foreground transition-opacity hover:opacity-90"
          >
            <MessageCircle className="h-5 w-5" />
            Chamar no WhatsApp agora
          </a>
        </motion.div>

        <div className="mt-12 border-t border-primary-foreground/10 pt-8 text-center">
          <p className="text-xs text-primary-foreground/50">
            &copy; {new Date().getFullYear()} J U A L I Store. Todos os direitos reservados.
          </p>
          <p className="mt-2 text-xs text-primary-foreground/40">
            Preços e disponibilidade podem variar.
          </p>
        </div>
      </div>
    </footer>
  )
}
