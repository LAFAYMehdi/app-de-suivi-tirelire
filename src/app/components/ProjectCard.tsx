import { motion } from 'motion/react';
import { Plus, TrendingUp } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ProjectCardProps {
  id: string;
  title: string;
  goal: number;
  current: number;
  image: string;
  color: string;
  icon: string;
}

export function ProjectCard({ title, goal, current, image, color, icon }: ProjectCardProps) {
  const percentage = Math.min((current / goal) * 100, 100);
  const remaining = Math.max(goal - current, 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white/80 backdrop-blur-xl rounded-[20px] overflow-hidden border border-gray-200/50 shadow-sm active:scale-[0.98] transition-transform"
    >
      {/* Image Header with Icon */}
      <div className="relative h-40 overflow-hidden">
        <ImageWithFallback
          src={image}
          alt={title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="absolute top-3 right-3">
          <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-2xl border border-white/30">
            {icon}
          </div>
        </div>
        <div className="absolute bottom-3 left-3 right-3">
          <h3 className="text-white text-xl font-semibold tracking-tight">{title}</h3>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Amounts */}
        <div className="flex justify-between items-baseline mb-3">
          <div>
            <p className="text-[13px] text-gray-500 mb-0.5">Économisé</p>
            <p className="text-[24px] sm:text-[28px] font-semibold text-gray-900 tracking-tight">
              {current.toLocaleString('fr-FR')} €
            </p>
          </div>
          <div className="text-right">
            <p className="text-[13px] text-gray-500 mb-0.5">sur</p>
            <p className="text-[15px] sm:text-[17px] font-medium text-gray-600">
              {goal.toLocaleString('fr-FR')} €
            </p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-3">
          <div className="h-1.5 bg-gray-200/80 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${percentage}%` }}
              transition={{ duration: 1, ease: [0.4, 0.0, 0.2, 1] }}
              className="h-full rounded-full"
              style={{ backgroundColor: color }}
            />
          </div>
          <div className="flex justify-between items-center mt-1.5">
            <span className="text-[13px] text-gray-500">
              {percentage.toFixed(0)}% complété
            </span>
            <span className="text-[13px] font-medium" style={{ color }}>
              {remaining.toLocaleString('fr-FR')} € restants
            </span>
          </div>
        </div>

        {/* Add Money Button */}
        <motion.button
          whileTap={{ scale: 0.96 }}
          className="w-full py-3 rounded-[14px] font-semibold text-white flex items-center justify-center gap-2 text-[17px] shadow-sm active:shadow-none transition-shadow"
          style={{ backgroundColor: color }}
        >
          <Plus className="w-5 h-5" strokeWidth={2.5} />
          Ajouter
        </motion.button>
      </div>
    </motion.div>
  );
}