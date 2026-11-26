"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Paperclip, Mic, ArrowUp } from "lucide-react";
import { motion } from "motion/react";

interface AiPromptHeroInputProps {
  onSubmit?: (prompt: string) => void;
  onAutoSubmit?: () => void;
  startTyping?: boolean;
}

const PROMPTS = [
  "Build a modern SaaS dashboard with user authentication, team workspaces, and real-time analytics.",
  "Create a cross-platform mobile banking app with biometric login, instant transfers, and spending insights.",
  "Design an AI customer support workspace with document RAG search, ticket routing, and live streaming.",
  "Build a full-stack e-commerce platform with Stripe checkout, inventory management, and order tracking.",
  "Launch an analytics web application with custom report builders, role-based access, and dark mode.",
] as const;

export function AiPromptHeroInput({
  onSubmit,
  onAutoSubmit,
  startTyping = true,
}: AiPromptHeroInputProps) {
  const [promptIndex, setPromptIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [isUserTyping, setIsUserTyping] = useState(false);
  const [isButtonPressed, setIsButtonPressed] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-typing & cycling animation across multiple prompts
  useEffect(() => {
    if (!startTyping || isUserTyping) return;

    const currentPrompt = PROMPTS[promptIndex];

    if (!isDeleting && displayText.length === currentPrompt.length) {
      const pressTimer = setTimeout(() => setIsButtonPressed(true), 600);
      const deleteTimer = setTimeout(() => {
        setIsButtonPressed(false);
        setIsDeleting(true);
        if (onAutoSubmit) onAutoSubmit();
      }, 1500);
      return () => {
        clearTimeout(pressTimer);
        clearTimeout(deleteTimer);
      };
    }

    if (isDeleting && displayText.length === 0) {
      const nextTimer = setTimeout(() => {
        setIsDeleting(false);
        setPromptIndex((prev) => (prev + 1) % PROMPTS.length);
      }, 250);
      return () => clearTimeout(nextTimer);
    }

    const delay = isDeleting
      ? 14
      : displayText.length === 0
      ? 350
      : 28;

    const timer = setTimeout(() => {
      const nextLen = displayText.length + (isDeleting ? -1 : 1);
      setDisplayText(currentPrompt.slice(0, nextLen));
    }, delay);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, isUserTyping, promptIndex, startTyping, onAutoSubmit]);

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setIsButtonPressed(true);
    setTimeout(() => {
      if (onAutoSubmit) {
        onAutoSubmit();
      } else if (onSubmit) {
        onSubmit(displayText || PROMPTS[promptIndex]);
      }
    }, 200);
  };

  return (
    <div className="w-full max-w-xl sm:max-w-2xl mx-auto text-left">
      {/* Refined, compact outer enclosure */}
      <div className="bg-[#EDEDF0] rounded-[22px] sm:rounded-[24px] p-2 sm:p-2.5 shadow-xs border border-slate-200/50 transition-all hover:border-slate-300/70">
        
        {/* Inner white input card */}
        <div className="bg-white rounded-[16px] sm:rounded-[18px] p-3.5 sm:p-4 shadow-[0_1px_4px_rgba(0,0,0,0.02)] border border-slate-100/90 flex flex-col justify-between gap-3">
          
          {/* Typing area */}
          <div className="relative w-full min-h-[44px] sm:min-h-[48px] flex items-start">
            <textarea
              ref={textareaRef}
              rows={2}
              value={displayText}
              onChange={(e) => {
                setIsUserTyping(true);
                setDisplayText(e.target.value);
              }}
              onFocus={() => setIsUserTyping(true)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSubmit();
                }
              }}
              placeholder="Describe what you want to build..."
              className="w-full resize-none bg-transparent text-slate-800 text-sm sm:text-base font-normal leading-relaxed outline-hidden border-none placeholder:text-slate-400 select-text"
            />
            {/* Subtle animated blinking cursor */}
            {!isUserTyping && (
              <span className="inline-block w-[1.5px] h-4 sm:h-[18px] bg-slate-900 align-middle ml-0.5 animate-pulse pointer-events-none" />
            )}
          </div>

          {/* Bottom toolbar */}
          <div className="flex items-center justify-between pt-1 border-t border-slate-50">
            {/* Left label with Wyrefy logo */}
            <div className="flex items-center gap-1.5 text-xs text-slate-500">
              <div className="w-4 h-4 relative flex items-center justify-center shrink-0">
                <Image
                  src="/black_wyrefy_logo.png"
                  alt="Wyrefy"
                  width={20}
                  height={20}
                  className="w-full h-full object-contain"
                  unoptimized
                />
              </div>
              <span className="text-[11px] font-medium text-slate-600">Ask Wyrefy AI</span>
            </div>

            {/* Right action icons */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                title="Attach design or context"
              >
                <Paperclip className="w-4 h-4" />
              </button>

              <button
                type="button"
                className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                title="Voice input"
              >
                <Mic className="w-4 h-4" />
              </button>

              {/* Theme Blue Send Arrow Button with animated press effect */}
              <motion.button
                type="button"
                onClick={() => handleSubmit()}
                animate={{
                  scale: isButtonPressed ? 0.9 : 1,
                  backgroundColor: isButtonPressed ? "#1557b0" : "#1a73e8",
                }}
                transition={{ duration: 0.15 }}
                className="w-8 h-8 sm:w-8.5 sm:h-8.5 rounded-xl text-white flex items-center justify-center shadow-[0_2px_8px_rgba(26,115,232,0.35)] cursor-pointer ml-1"
                title="Generate with Wyrefy AI"
              >
                <ArrowUp className="w-4 h-4 sm:w-[18px] sm:h-[18px] stroke-[2.2]" />
              </motion.button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
