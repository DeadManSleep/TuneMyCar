'use client';

import { motion } from 'framer-motion';
import { Home, Camera, Users, User } from 'lucide-react';

export type TabId = 'garage' | 'camera' | 'community' | 'profile';

type NavItem = {
  id: TabId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
};

const items: NavItem[] = [
  { id: 'garage', label: 'Garage', icon: Home },
  { id: 'camera', label: 'Kamera', icon: Camera },
  { id: 'community', label: 'Community', icon: Users },
  { id: 'profile', label: 'Profil', icon: User },
];

type Props = {
  active: TabId;
  onChange: (id: TabId) => void;
};

export function BottomNav({ active, onChange }: Props) {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 flex justify-center px-4 pb-4 safe-bottom">
      <motion.div
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="glass-strong flex w-full max-w-md items-center justify-around rounded-2xl px-2 py-2 shadow-2xl shadow-black/40"
      >
        {items.map((item) => {
          const isActive = active === item.id;
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => onChange(item.id)}
              className="relative flex flex-1 flex-col items-center gap-1 rounded-xl py-2 transition-colors"
            >
              {isActive && (
                <motion.span
                  layoutId="nav-active"
                  className="absolute inset-0 rounded-xl bg-primary/15"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              <div className="relative z-10 flex flex-col items-center gap-1">
                <Icon
                  className={`h-5 w-5 transition-colors ${
                    isActive ? 'text-primary' : 'text-muted-foreground'
                  }`}
                />
                <span
                  className={`text-[10px] font-medium transition-colors ${
                    isActive ? 'text-primary' : 'text-muted-foreground'
                  }`}
                >
                  {item.label}
                </span>
              </div>
            </button>
          );
        })}
      </motion.div>
    </nav>
  );
}
