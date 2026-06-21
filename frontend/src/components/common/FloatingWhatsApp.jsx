import React from "react";
import { MessageCircle, Phone } from "lucide-react";
import { motion } from "framer-motion";
import {
  whatsappLink,
  DEALER_WHATSAPP_NUMBER,
  DEFAULT_WHATSAPP_MESSAGE,
} from "../../utils/whatsappLink";

export default function FloatingWhatsApp() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      {/* WhatsApp Floating Button */}
      <motion.a
        href={whatsappLink(DEALER_WHATSAPP_NUMBER, DEFAULT_WHATSAPP_MESSAGE)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Hubungi kami melalui WhatsApp"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.5 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] shadow-lg hover:shadow-xl relative"
      >
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-25" />
        <MessageCircle className="relative h-6 w-6 text-white" />
      </motion.a>

      {/* Phone Call Floating Button */}
      <motion.a
        href="tel:085710475890"
        aria-label="Telepon Kami Sekarang"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#3B82F6] shadow-lg hover:shadow-xl"
      >
        <Phone className="h-5 w-5 text-white" />
      </motion.a>
    </div>
  );
}
