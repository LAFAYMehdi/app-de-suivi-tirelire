import { motion } from 'motion/react';
import { Plus } from 'lucide-react';

export function AddProjectCard() {
  return (
    <motion.button
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileTap={{ scale: 0.96 }}
      className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-[20px] overflow-hidden shadow-sm active:shadow-none transition-shadow h-full min-h-[320px] flex flex-col items-center justify-center gap-3 text-white border border-blue-400/30"
    >
      <motion.div
        whileTap={{ rotate: 90 }}
        transition={{ duration: 0.2 }}
        className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30"
      >
        <Plus className="w-8 h-8" strokeWidth={2.5} />
      </motion.div>
      <div>
        <h3 className="text-[20px] font-semibold mb-1 tracking-tight">Nouveau Projet</h3>
        <p className="text-[15px] text-white/80">Commencer à épargner</p>
      </div>
    </motion.button>
  );
}