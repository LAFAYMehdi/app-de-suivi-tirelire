import { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, ChevronRight } from 'lucide-react';
import { ProjectCard } from './components/ProjectCard';
import { StatsCard } from './components/StatsCard';
import { AddProjectCard } from './components/AddProjectCard';
import { BottomNavigation } from './components/BottomNavigation';

interface Project {
  id: string;
  title: string;
  goal: number;
  current: number;
  image: string;
  color: string;
  icon: string;
}

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [projects] = useState<Project[]>([
    {
      id: '1',
      title: 'Vacances à Bali',
      goal: 3500,
      current: 2100,
      image: 'https://images.unsplash.com/photo-1705672323412-e971e3e6a9a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmF2ZWwlMjB2YWNhdGlvbiUyMGJlYWNofGVufDF8fHx8MTc3Mjc4NDYzN3ww&ixlib=rb-4.1.0&q=80&w=1080',
      color: '#007AFF',
      icon: '✈️',
    },
    {
      id: '2',
      title: 'Nouvel Ordinateur',
      goal: 1500,
      current: 890,
      image: 'https://images.unsplash.com/photo-1759668358660-0d06064f0f84?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBsYXB0b3AlMjBjb21wdXRlcnxlbnwxfHx8fDE3NzI4MDEzNzJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      color: '#5856D6',
      icon: '💻',
    },
    {
      id: '3',
      title: 'Voiture',
      goal: 15000,
      current: 6200,
      image: 'https://images.unsplash.com/photo-1654816022104-ed536258d9c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXclMjBjYXIlMjBhdXRvbW9iaWxlfGVufDF8fHx8MTc3MjgwMzE4OXww&ixlib=rb-4.1.0&q=80&w=1080',
      color: '#34C759',
      icon: '🚗',
    },
    {
      id: '4',
      title: 'Apport Maison',
      goal: 30000,
      current: 12500,
      image: 'https://images.unsplash.com/photo-1671104695360-2f3f68066748?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3VzZSUyMGhvbWUlMjBleHRlcmlvcnxlbnwxfHx8fDE3NzI4MDMxODl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      color: '#FF9500',
      icon: '🏠',
    },
  ]);

  const totalSaved = projects.reduce((sum, project) => sum + project.current, 0);
  const totalGoals = projects.reduce((sum, project) => sum + project.goal, 0);
  const activeProjects = projects.length;

  return (
    <div className="min-h-screen bg-gray-50 pb-20 sm:pb-24">
      {/* iOS Status Bar Spacer */}
      <div className="h-[env(safe-area-inset-top)] bg-gradient-to-b from-blue-500 to-blue-600" />
      
      {/* Header */}
      <header className="bg-gradient-to-b from-blue-500 to-blue-600 px-4 sm:px-5 pt-3 pb-6">
        <div className="max-w-2xl mx-auto">
          {/* Top Bar */}
          <div className="flex items-center justify-between mb-6 sm:mb-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30">
                <span className="text-2xl">👋</span>
              </div>
              <div>
                <p className="text-white/80 text-[13px]">Bonjour</p>
                <p className="text-white font-semibold text-[17px]">Marie</p>
              </div>
            </div>
            <motion.button
              whileTap={{ scale: 0.9 }}
              className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30"
            >
              <Sparkles className="w-5 h-5 text-white" strokeWidth={2} />
            </motion.button>
          </div>

          {/* Total Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/20 backdrop-blur-xl rounded-[20px] sm:rounded-[24px] p-4 sm:p-5 border border-white/30"
          >
            <div className="flex items-center justify-between mb-2 sm:mb-3">
              <p className="text-white/80 text-[15px]">Total épargné</p>
              <ChevronRight className="w-5 h-5 text-white/60" />
            </div>
            <p className="text-white text-[30px] sm:text-[34px] font-bold tracking-tight mb-3 sm:mb-4">
              {totalSaved.toLocaleString('fr-FR')} €
            </p>
            <div className="h-2 bg-white/20 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(totalSaved / totalGoals) * 100}%` }}
                transition={{ duration: 1.5, ease: [0.4, 0.0, 0.2, 1] }}
                className="h-full bg-white rounded-full"
              />
            </div>
            <div className="flex justify-between mt-2">
              <span className="text-white/70 text-[13px]">
                {((totalSaved / totalGoals) * 100).toFixed(0)}% de {totalGoals.toLocaleString('fr-FR')} €
              </span>
              <span className="text-white/70 text-[13px]">
                {activeProjects} {activeProjects > 1 ? 'projets' : 'projet'}
              </span>
            </div>
          </motion.div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-2xl mx-auto px-4 sm:px-5 -mt-3">
        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-6">
          <StatsCard
            icon="wallet"
            label="Économisé"
            value={`${(totalSaved / 1000).toFixed(0)}k €`}
            color="#007AFF"
          />
          <StatsCard
            icon="target"
            label="Objectif"
            value={`${(totalGoals / 1000).toFixed(0)}k €`}
            color="#5856D6"
          />
          <StatsCard
            icon="piggybank"
            label="Projets"
            value={`${activeProjects}`}
            color="#FF9500"
          />
        </div>

        {/* Section Header */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-[28px] font-bold text-gray-900 tracking-tight">Mes Projets</h2>
          <motion.button
            whileTap={{ scale: 0.9 }}
            className="text-blue-500 text-[17px] font-medium"
          >
            Tout voir
          </motion.button>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 gap-4 pb-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <ProjectCard {...project} />
            </motion.div>
          ))}
          <AddProjectCard />
        </div>
      </main>

      {/* Bottom Navigation */}
      <BottomNavigation activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}