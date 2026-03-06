import { motion } from 'motion/react';
import { PiggyBank, Wallet, Target } from 'lucide-react';

interface StatsCardProps {
  icon: 'piggybank' | 'wallet' | 'target';
  label: string;
  value: string;
  color: string;
}

export function StatsCard({ icon, label, value, color }: StatsCardProps) {
  const icons = {
    piggybank: PiggyBank,
    wallet: Wallet,
    target: Target,
  };

  const Icon = icons[icon];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white/80 backdrop-blur-xl rounded-[20px] p-4 sm:p-5 border border-gray-200/50 shadow-sm"
    >
      <div className="flex flex-col items-center gap-2 sm:flex-row sm:items-center sm:gap-3.5">
        <div
          className="w-10 h-10 sm:w-12 sm:h-12 rounded-[14px] flex items-center justify-center flex-shrink-0"
          style={{ backgroundColor: `${color}15` }}
        >
          <Icon className="w-5 h-5 sm:w-6 sm:h-6" style={{ color }} strokeWidth={2} />
        </div>
        <div className="min-w-0 flex-1 text-center sm:text-left">
          <p className="text-[11px] sm:text-[13px] text-gray-500 mb-0.5">{label}</p>
          <p className="text-[17px] sm:text-[22px] font-semibold text-gray-900 tracking-tight truncate">{value}</p>
        </div>
      </div>
    </motion.div>
  );
}