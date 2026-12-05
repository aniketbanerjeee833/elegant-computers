"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import WhatsAppButton from "../common/WhatsAppButton";

export default function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-6 right-6 z-[60]"
          data-testid="floating-whatsapp"
        >
          <span className="absolute inset-0 rounded-full bg-[#1FBF66]/50 animate-pulse-ring" aria-hidden="true" />
          <WhatsAppButton variant="floating" label="" testId="floating-whatsapp-button" className="relative" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
