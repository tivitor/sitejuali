"use client"

import { Truck, CreditCard, MessageCircle } from "lucide-react"
import { motion } from "framer-motion"

export function TopBar() {
  return (
    <motion.div
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-primary text-primary-foreground"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-4 px-4 py-2 text-xs md:gap-8 md:text-sm">
        <span className="flex items-center gap-1.5">
          <Truck className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Enviamos para todo o Brasil</span>
          <span className="sm:hidden">Envio Brasil</span>
        </span>
        <span className="text-primary-foreground/40">|</span>
        <span className="flex items-center gap-1.5">
          <CreditCard className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Aceitamos cartão</span>
          <span className="sm:hidden">Cartão</span>
        </span>
        <span className="text-primary-foreground/40">|</span>
        <span className="flex items-center gap-1.5">
          <MessageCircle className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Atendimento no WhatsApp</span>
          <span className="sm:hidden">WhatsApp</span>
        </span>
      </div>
    </motion.div>
  )
}
