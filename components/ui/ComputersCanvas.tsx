"use client";

import React from "react";
import { motion } from "framer-motion";

const ComputersCanvas = () => {
  return (
    <div className="flex items-center justify-center absolute left-0 top-0 w-full h-full overflow-hidden pointer-events-none">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
          animate={{ 
            opacity: [0.3, 0.5, 0.3], 
            scale: [0.98, 1.02, 0.98], 
            y: [0, -15, 0],
            rotate: [0, 1, 0, -1, 0]
          }}
          transition={{ 
            opacity: { duration: 4, repeat: Infinity, ease: "linear" },
            scale: { duration: 8, repeat: Infinity, ease: "easeInOut" },
            y: {
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut"
            },
            rotate: {
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut"
            }
          }}
        className="relative w-[95%] h-[95%] flex items-center justify-center"
      >
        {/* Futuristic Grid/Glow effect */}
        <div className="absolute inset-0 bg-purple-500/10 blur-[120px] rounded-full" />
        
        <img 
          src="/monitor-replacement.svg" 
          alt="Monitor Illustration" 
          className="w-full h-full object-contain filter drop-shadow-[0_0_15px_rgba(203,172,255,0.4)]"
        />
      </motion.div>
    </div>
  );
};

export default ComputersCanvas;
