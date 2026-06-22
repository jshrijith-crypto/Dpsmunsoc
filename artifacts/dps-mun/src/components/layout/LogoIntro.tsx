import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import logo from "@assets/logo_(3)_1781348283059.png";

export default function LogoIntro() {
  const [visible, setVisible] = useState(() => {
    if (!sessionStorage.getItem("intro_shown")) {
      sessionStorage.setItem("intro_shown", "1");
      return true;
    }
    return false;
  });

  useEffect(() => {
    if (!visible) return;
    const timer = setTimeout(() => setVisible(false), 2400);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: "easeInOut" }}
          className="fixed inset-0 z-[9999] bg-black flex items-center justify-center"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.04 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center"
          >
            <motion.div
              animate={{
                filter: [
                  "drop-shadow(0 0 0px hsl(43,74%,49%))",
                  "drop-shadow(0 0 18px hsl(43,74%,49%))",
                  "drop-shadow(0 0 8px hsl(43,74%,49%))",
                ],
              }}
              transition={{ duration: 1.6, ease: "easeInOut" }}
            >
              <img
                src={logo}
                alt="DPS MUN Society"
                className="w-48 h-48 md:w-64 md:h-64 object-contain select-none"
                draggable={false}
              />
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
