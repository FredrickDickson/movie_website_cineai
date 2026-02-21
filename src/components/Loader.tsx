import { motion } from "motion/react";

export function Loader() {
  return (
    <div className="flex h-full w-full items-center justify-center p-12">
      <div className="flex flex-col items-center gap-4">
        <div className="relative h-12 w-12">
          <motion.span
            className="absolute inset-0 rounded-full border-4 border-indigo-500/30"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          />
          <motion.span
            className="absolute inset-0 rounded-full border-4 border-t-indigo-500 border-r-transparent border-b-transparent border-l-transparent"
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          />
        </div>
        <p className="animate-pulse text-sm font-medium text-indigo-400">
          Consulting AI...
        </p>
      </div>
    </div>
  );
}
