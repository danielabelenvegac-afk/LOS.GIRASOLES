import React from 'react';
import { motion } from 'motion/react';
import { Sun } from 'lucide-react';

interface LoaderProps {
  onComplete?: () => void;
}

export const Loader: React.FC<LoaderProps> = () => {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.6 } }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#FFFFFF]"
    >
      <div className="relative flex flex-col items-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
          className="text-[#F4C542] mb-4"
        >
          <Sun className="w-16 h-16 stroke-[1.5]" />
        </motion.div>
        
        <motion.h1 
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="font-heading text-2xl md:text-3xl font-bold tracking-tight text-[#556B2F]"
        >
          Los Girasoles
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-xs uppercase tracking-widest text-[#6B8E23] mt-1 font-medium"
        >
          Moda Americana Accesible
        </motion.p>

        <div className="w-48 h-1 bg-gray-100 rounded-full mt-6 overflow-hidden">
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut" }}
            className="w-full h-full bg-[#556B2F]"
          />
        </div>
      </div>
    </motion.div>
  );
};
