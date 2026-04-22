import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

export function PageWrapper({ children, className }) {
  return (
    <motion.div variants={container} initial="hidden" animate="show" className={cn("container py-10", className)}>
      {children}
    </motion.div>
  );
}

export function FadeItem({ children, className }) {
  return (
    <motion.div variants={item} className={className}>
      {children}
    </motion.div>
  );
}
