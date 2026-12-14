import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export function Loader() {
  const [show, setShow] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setShow(false), 900);
    return () => clearTimeout(t);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 z-[100] grid place-items-center bg-aurora"
        >
          <div className="flex flex-col items-center gap-4">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1.4, ease: "linear" }}
              className="grid h-14 w-14 place-items-center rounded-full border-2 border-transparent"
              style={{ borderTopColor: "oklch(0.72 0.22 285)", borderRightColor: "oklch(0.72 0.2 200)" }}
            >
              <span className="font-display text-sm font-bold text-gradient">J3</span>
            </motion.div>
            <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Booting interface…</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
