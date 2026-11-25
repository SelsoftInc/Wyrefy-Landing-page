"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { AiPromptHeroInput } from "./AiPromptHeroInput";
import { AiWorkflowVisualizer } from "./AiWorkflowVisualizer";

export function HeroSection({
  onAction,
  startTyping = true,
}: {
  onAction: () => void;
  startTyping?: boolean;
}) {
  const [isWorkflowOpen, setIsWorkflowOpen] = useState(false);

  return (
    <section className="relative w-full min-h-[78vh] flex flex-col bg-[#FFFFFF] text-slate-900 select-none overflow-hidden">
      {/* Main Hero Container */}
      <div className="relative z-20 flex-1 max-w-7xl mx-auto w-full px-4 sm:px-8 lg:px-12 flex flex-col items-center justify-start pt-4 sm:pt-6 pb-8 lg:pt-8 lg:pb-10">
        
        {/* Center Main Hero Content */}
        <div className="flex flex-col items-center text-center max-w-5xl mx-auto w-full relative z-20">
          
          {/* Wyrefy Logo */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 -mb-1 sm:-mb-2 flex items-center justify-center select-none"
          >
            <Image
              src="/black_wyrefy_logo.png"
              alt="Wyrefy Logo"
              width={100}
              height={100}
              className="w-full h-full object-contain"
              priority
              unoptimized
            />
          </motion.div>

          {/* Main Headline: Wyrefy */}
          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-[72px] font-bold tracking-tight text-[#111827] leading-none mb-3 sm:mb-4"
          >
            Wyrefy
          </motion.h1>

          {/* Subtitle / Catchphrase */}
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold tracking-tight text-slate-800 mb-3 sm:mb-4"
          >
            Plan, Develop, Test, and Deploy All in One Place
          </motion.p>

          {/* Short Note About Project */}
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-sm sm:text-base md:text-lg text-slate-600 max-w-4xl mx-auto leading-relaxed mb-4 sm:mb-5 font-normal sm:whitespace-nowrap"
          >
            An autonomous AI engineering workspace for the entire software lifecycle.
          </motion.p>

          {/* Interactive Morphing Section: Prompt Input <---> Node Workflow Structure */}
          <div className="w-full">
            <AnimatePresence mode="wait">
              {!isWorkflowOpen ? (
                <motion.div
                  key="input"
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.96 }}
                  transition={{ duration: 0.35, ease: "easeInOut" }}
                  className="w-full"
                >
                  <AiPromptHeroInput
                    startTyping={startTyping}
                    onAutoSubmit={() => setIsWorkflowOpen(true)}
                    onSubmit={onAction}
                  />
                </motion.div>
              ) : (
                <motion.div
                  key="workflow"
                  initial={{ opacity: 0, y: 15, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.96 }}
                  transition={{ duration: 0.45, ease: "easeOut" }}
                  className="w-full"
                >
                  <AiWorkflowVisualizer
                    onReset={() => setIsWorkflowOpen(false)}
                    onAction={onAction}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
