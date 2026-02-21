import { motion } from "framer-motion";

export function LiquidBackground() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
      <motion.div 
        animate={{ 
          scale: [1, 1.1, 1],
          rotate: [0, 5, -5, 0],
          x: [0, 50, -30, 0]
        }}
        transition={{ duration: 20, repeat: Infinity, repeatType: "mirror" }}
        className="absolute -top-[10%] -left-[10%] w-[50vw] h-[50vw] bg-primary/20 rounded-full blur-[100px]"
      />
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          x: [0, -50, 20, 0]
        }}
        transition={{ duration: 25, repeat: Infinity, repeatType: "mirror" }}
        className="absolute top-[20%] right-[0%] w-[60vw] h-[60vw] bg-accent/15 rounded-full blur-[120px]"
      />
      <motion.div 
        animate={{ 
          scale: [1, 1.3, 1],
          y: [0, -100, 0]
        }}
        transition={{ duration: 30, repeat: Infinity, repeatType: "mirror" }}
        className="absolute -bottom-[20%] left-[20%] w-[70vw] h-[70vw] bg-purple-400/15 rounded-full blur-[150px]"
      />
    </div>
  );
}
