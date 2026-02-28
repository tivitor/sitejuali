"use client"

import { useEffect, useState } from "react"
import { MessageCircle, X } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { whatsappUrl } from "@/lib/data"

export function WhatsAppFab() {
  const [showToast, setShowToast] = useState(false)
  const [dismissed, setDismissed] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowToast(true)
    }, 3000)
    return () => clearTimeout(timer)
  }, [])

  function dismissToast() {
    setDismissed(true)
    setShowToast(false)
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {showToast && !dismissed && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="flex items-start gap-3 rounded-xl border border-border bg-card p-4 shadow-lg"
          >
            <p className="text-sm text-foreground">
              Quer ajuda pra escolher?
              <br />
              <a
                href={whatsappUrl("Oi! Vim pelo site da Juáli. Quero ajuda pra escolher um look 🙂")}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-accent underline underline-offset-2"
              >
                Clique no WhatsApp
              </a>
            </p>
            <button
              onClick={dismissToast}
              className="flex-shrink-0 rounded-md p-1 text-muted-foreground transition-colors hover:text-foreground"
              aria-label="Fechar sugestão"
            >
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.a
        href={whatsappUrl("Oi! Vim pelo site da Juáli. Quero ajuda pra escolher um look 🙂")}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.5 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-lg"
        aria-label="Abrir WhatsApp"
      >
        <MessageCircle className="h-6 w-6" />
      </motion.a>
    </div>
  )
}
