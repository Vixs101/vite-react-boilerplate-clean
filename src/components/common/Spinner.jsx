import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export default function Spinner({ className, size = "md" }) {
  const sizes = { sm: "h-4 w-4", md: "h-8 w-8", lg: "h-12 w-12" };
  return (
    <motion.div
      className={cn("rounded-full border-2 border-muted border-t-primary", sizes[size], className)}
      animate={{ rotate: 360 }}
      transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
    />
  );
}
