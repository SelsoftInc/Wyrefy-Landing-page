"use client";

import React, { useEffect, useState, useRef, useCallback } from "react";
import {
  Boxes,
  Sparkles,
  Check,
  Play,
  Pause,
  RotateCcw,
  CheckCircle2,
  Server,
  Layers,
  Database,
  Wrench,
  ArrowRight,
  ShieldCheck,
  Cpu,
  Workflow,
  Radio,
} from "lucide-react";

interface TechnologyFreedomWorkflowProps {
  isActive?: boolean;
  onUrlChange?: (url: string) => void;
  onComplete?: () => void;
}

// Tech Stack SVG Brand Icons with exact brand colors
export function ReactIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="12" cy="12" rx="10" ry="4.2" stroke="#00D8FF" strokeWidth="1.5" />
      <ellipse cx="12" cy="12" rx="10" ry="4.2" stroke="#00D8FF" strokeWidth="1.5" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="4.2" stroke="#00D8FF" strokeWidth="1.5" transform="rotate(120 12 12)" />
      <circle cx="12" cy="12" r="1.8" fill="#00D8FF" />
    </svg>
  );
}

export function NextjsIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="10" fill="#09090B" />
      <path d="M9.5 8v8l6.8-8h1.2v8h-1.4v-5.6l-5.6 6.6H9.5V8z" fill="#FFFFFF" />
    </svg>
  );
}

export function VueIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M2.5 4h3.8L12 14 17.7 4h3.8L12 20.5 2.5 4z" fill="#42B883" />
      <path d="M6.3 4h3.5L12 8 14.2 4h3.5L12 13.5 6.3 4z" fill="#35495E" />
    </svg>
  );
}

export function AngularIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2.5L3.5 5.5 4.8 17 12 21.5 19.2 17l1.3-11.5L12 2.5z" fill="#DD0031" />
      <path d="M12 4.5l5.5 10.5h-2l-1.1-2.8H9.6L8.5 15H6.5L12 4.5zm1.3 6.2L12 7.2l-1.3 3.5h2.6z" fill="#FFFFFF" />
    </svg>
  );
}

export function SvelteIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <path
        d="M19.2 6.5c-.8-1.4-2.1-2.4-3.6-2.9-2.4-.8-5.1-.2-6.9 1.4L5.8 7.6c-1.3 1.1-2 2.8-1.8 4.5.2 1.7 1.3 3.2 2.9 3.8l-.7.6c-1.6 1.4-2.1 3.7-1.1 5.6 1 1.9 3 2.9 5.1 2.6 1.5-.2 2.9-1 3.9-2.3l2.9-3.7c1.1-1.4 1.5-3.3.9-5.1-.4-1.1-1.2-2.1-2.3-2.6l.8-.8c1.3-1.1 1.9-2.8 1.6-4.3z"
        fill="#FF3E00"
      />
    </svg>
  );
}

export function NodeIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2.5l8.5 4.9v9.8L12 22.1l-8.5-4.9V7.4L12 2.5z" fill="#5FA04E" />
      <path d="M12 4.6L5.2 8.5v7l6.8 3.9 6.8-3.9v-7L12 4.6z" fill="#43853D" />
      <path d="M11 9.5h2v5h-2z" fill="#FFFFFF" />
    </svg>
  );
}

export function ExpressIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="10" fill="#1E293B" />
      <text x="12" y="15" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="800" fontFamily="sans-serif">
        ex
      </text>
    </svg>
  );
}

export function PythonIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M11.9 2.5c-3 0-2.8 1.3-2.8 1.3v2.7h5.6v.8H6.7S2.5 6.7 2.5 11.8c0 5.1 3.7 5 3.7 5h1.1v-2.4c0-1.6 1.3-3 3-3h4.6c1.3 0 2.4-1.1 2.4-2.4V3.7S17.6 2.5 11.9 2.5zm-1.5 1.7a.8.8 0 110 1.6.8.8 0 010-1.6z" fill="#3776AB" />
      <path d="M12.1 21.5c3 0 2.8-1.3 2.8-1.3v-2.7H9.3v-.8h8s4.2.6 4.2-4.5c0-5.1-3.7-5-3.7-5h-1.1v2.4c0 1.6-1.3 3-3 3H9.1c-1.3 0-2.4 1.1-2.4 2.4v3.8s-.3 1.2 5.4 1.2zm1.5-1.7a.8.8 0 110-1.6.8.8 0 010 1.6z" fill="#FFD43B" />
    </svg>
  );
}

export function DjangoIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <rect width="20" height="20" x="2" y="2" rx="4" fill="#092E20" />
      <text x="12" y="15" textAnchor="middle" fill="#44B78B" fontSize="10" fontWeight="900" fontFamily="serif">
        dj
      </text>
    </svg>
  );
}

export function FastApiIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="10" fill="#059669" />
      <path d="M13 4L6 13.5h5L10 20l7-9.5h-5l1-6.5z" fill="#FFFFFF" />
    </svg>
  );
}

export function PostgresIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="10" fill="#336791" />
      <path d="M12 5.5c-3.6 0-6.5 2.9-6.5 6.5s2.9 6.5 6.5 6.5 6.5-2.9 6.5-6.5-2.9-6.5-6.5-6.5zm1 10.5c-1.8 0-3.2-1.1-3.6-2.5h1.5c.3.7 1.1 1.2 2.1 1.2 1.3 0 2.2-.7 2.2-1.8 0-.9-.6-1.4-1.6-1.6l-1.1-.2c-1.7-.4-2.8-1.4-2.8-2.9 0-1.7 1.4-2.9 3.4-2.9 1.6 0 2.9.9 3.3 2.2h-1.5c-.3-.6-.9-1-1.8-1-1.1 0-1.8.7-1.8 1.5 0 .7.5 1.2 1.5 1.4l1.1.2c1.9.4 3 1.4 3 3 0 1.9-1.6 3.1-3.9 3.1z" fill="#FFFFFF" />
    </svg>
  );
}

export function MongoIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="10" fill="#F0FDF4" />
      <path d="M12 4s-5 5.5-5 10.5c0 3.5 2.6 6.3 5 6.3s5-2.8 5-6.3C17 9.5 12 4 12 4zm0 15.5c-.2 0-.4-.2-.4-.4v-6c0-.2.2-.4.4-.4s.4.2.4.4v6c0 .2-.2.4-.4.4z" fill="#10AA50" />
    </svg>
  );
}

export function MySqlIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="10" fill="#00758F" />
      <text x="12" y="15" textAnchor="middle" fill="#F29111" fontSize="8" fontWeight="bold" fontFamily="sans-serif">
        SQL
      </text>
    </svg>
  );
}

export function RedisIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M12 3l7.5 4.3v8.6L12 20.2l-7.5-4.3V7.3L12 3z" fill="#DC382D" />
      <path d="M12 5.5L6.5 8.7l5.5 3.1 5.5-3.1L12 5.5z" fill="#FFFFFF" opacity="0.8" />
    </svg>
  );
}

export function SqliteIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="10" fill="#003B57" />
      <text x="12" y="15" textAnchor="middle" fill="#3CA5E0" fontSize="8" fontWeight="bold" fontFamily="sans-serif">
        lite
      </text>
    </svg>
  );
}

export function DockerIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M13 9h2v2h-2zm-3 0h2v2h-2zm-3 0h2v2H7zm6-3h2v2h-2zm-3 0h2v2h-2zm9 6.8c-.5 0-1.4.3-1.8.8-.7-.4-1.5-.5-2.3-.3-1.1.2-2.1 1-2.4 2H3c-.6 0-1 .4-1 1 0 4.1 3.4 7.5 7.5 7.5 5 0 9.2-3.7 9.4-8.7.6-.4 1-.9 1-1.4 0-.5-.4-.9-1-.9z" fill="#2496ED" />
    </svg>
  );
}

export function GitIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M20.6 11.2L12.8 3.4a1.8 1.8 0 00-2.5 0l-2 2 2.5 2.5c.5-.2 1.1-.1 1.5.3.4.4.5 1 .3 1.5l2.4 2.4c.5-.2 1.1-.1 1.5.3.6.6.6 1.6 0 2.2-.6.6-1.6.6-2.2 0-.4-.4-.5-1-.3-1.5l-2.3-2.3v5.1c.2.1.4.3.5.5.6.6.6 1.6 0 2.2-.6.6-1.6.6-2.2 0-.6-.6-.6-1.6 0-2.2.2-.2.4-.4.6-.5V9.9c-.2-.1-.4-.3-.6-.5-.4-.4-.5-1-.3-1.5L6.9 5.4 3.4 8.9c-.7.7-.7 1.8 0 2.5l7.8 7.8c.7.7 1.8.7 2.5 0l6.9-6.9a1.8 1.8 0 000-2.5v1.4z" fill="#F05032" />
    </svg>
  );
}

export function PostmanIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="10" fill="#FF6C37" />
      <path d="M12 6.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zm2.3 8.3l-3.3-1.9v-3.7h1.4v2.9l2.6 1.5-.7 1.2z" fill="#FFFFFF" />
    </svg>
  );
}

type CategoryType = "frontend" | "backend" | "database" | "tools";

export function TechnologyFreedomWorkflow({
  isActive = true,
  onUrlChange,
  onComplete,
}: TechnologyFreedomWorkflowProps) {
  // Step: 0 to 11
  const [step, setStep] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isUserHovering, setIsUserHovering] = useState(false);

  // Selections state
  const [activeMenu, setActiveMenu] = useState<CategoryType | null>(null);
  const [selectedFrontend, setSelectedFrontend] = useState<string | null>(null);
  const [selectedBackend, setSelectedBackend] = useState<string[]>([]);
  const [selectedDatabase, setSelectedDatabase] = useState<string | null>(null);
  const [selectedTools, setSelectedTools] = useState<string[]>([]);
  const [isConfigured, setIsConfigured] = useState(false);

  // Realistic cursor state
  const [cursorPos, setCursorPos] = useState({ x: 50, y: 76 });
  const [isClicking, setIsClicking] = useState(false);

  // DOM Refs for dynamic cursor tracking
  const containerRef = useRef<HTMLDivElement>(null);
  const frontendPillRef = useRef<HTMLButtonElement>(null);
  const backendPillRef = useRef<HTMLButtonElement>(null);
  const databasePillRef = useRef<HTMLButtonElement>(null);
  const toolsPillRef = useRef<HTMLButtonElement>(null);

  // Dropdown option refs
  const reactOptionRef = useRef<HTMLDivElement>(null);
  const nodeOptionRef = useRef<HTMLDivElement>(null);
  const expressOptionRef = useRef<HTMLDivElement>(null);
  const postgresOptionRef = useRef<HTMLDivElement>(null);
  const dockerOptionRef = useRef<HTMLDivElement>(null);
  const gitOptionRef = useRef<HTMLDivElement>(null);

  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const clearTimer = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  // Dynamically calculate element center coordinates in percentage
  const moveToElement = useCallback(
    (targetEl: HTMLElement | null, fallback: { x: number; y: number }) => {
      if (!targetEl || !containerRef.current) {
        setCursorPos(fallback);
        return;
      }
      const targetRect = targetEl.getBoundingClientRect();
      const contRect = containerRef.current.getBoundingClientRect();
      if (contRect.width === 0 || contRect.height === 0) {
        setCursorPos(fallback);
        return;
      }
      const x = ((targetRect.left + targetRect.width / 2 - contRect.left) / contRect.width) * 100;
      const y = ((targetRect.top + targetRect.height / 2 - contRect.top) / contRect.height) * 100;
      setCursorPos({
        x: Math.min(94, Math.max(6, Math.round(x * 10) / 10)),
        y: Math.min(92, Math.max(6, Math.round(y * 10) / 10)),
      });
    },
    []
  );

  // Sync browser URL bar
  useEffect(() => {
    if (step === 0) {
      onUrlChange?.("wyrefy.app/technology-freedom");
    } else if (step >= 1 && step <= 2) {
      onUrlChange?.("wyrefy.app/technology-freedom/frontend");
    } else if (step >= 3 && step <= 5) {
      onUrlChange?.("wyrefy.app/technology-freedom/backend");
    } else if (step >= 6 && step <= 7) {
      onUrlChange?.("wyrefy.app/technology-freedom/database");
    } else if (step >= 8 && step <= 10) {
      onUrlChange?.("wyrefy.app/technology-freedom/tools");
    } else if (step === 11) {
      onUrlChange?.("wyrefy.app/technology-freedom/configured");
    }
  }, [step, onUrlChange]);

  // Restart the whole animation loop
  const restartWorkflow = useCallback(() => {
    clearTimer();
    setStep(0);
    setActiveMenu(null);
    setSelectedFrontend(null);
    setSelectedBackend([]);
    setSelectedDatabase(null);
    setSelectedTools([]);
    setIsConfigured(false);
    setCursorPos({ x: 50, y: 76 });
    setIsClicking(false);
  }, [clearTimer]);

  // State Machine Timeline
  useEffect(() => {
    if (!isActive) {
      const resetId = setTimeout(() => {
        restartWorkflow();
      }, 0);
      return () => clearTimeout(resetId);
    }
    if (isPaused) return;

    clearTimer();

    // ── SCENE 1: Initial Workspace (Central Card + Prompt Bar) ──
    if (step === 0) {
      setActiveMenu(null);
      setSelectedFrontend(null);
      setSelectedBackend([]);
      setSelectedDatabase(null);
      setSelectedTools([]);
      setIsConfigured(false);
      setCursorPos({ x: 50, y: 76 });

      timeoutRef.current = setTimeout(() => {
        setStep(1); // Move to Frontend option
      }, 1400);
    }

    // ── SCENE 2: Select Frontend ──
    // Step 1: Cursor moves to "Frontend" pill and clicks
    else if (step === 1) {
      moveToElement(frontendPillRef.current, { x: 26, y: 44 });

      timeoutRef.current = setTimeout(() => {
        setIsClicking(true);
        setTimeout(() => {
          setIsClicking(false);
          setActiveMenu("frontend");
          setStep(2); // Move to React option in panel
        }, 220);
      }, 700);
    }

    // Step 2: Cursor hovers and clicks "React"
    else if (step === 2) {
      // Allow panel DOM to mount before moving
      const moveTimer = setTimeout(() => {
        moveToElement(reactOptionRef.current, { x: 26, y: 32 });
      }, 80);

      timeoutRef.current = setTimeout(() => {
        setIsClicking(true);
        setTimeout(() => {
          setIsClicking(false);
          setSelectedFrontend("React");
          setActiveMenu(null);
          setStep(3); // Move to Backend
        }, 240);
      }, 780);

      return () => clearTimeout(moveTimer);
    }

    // ── SCENE 3: Select Backend ──
    // Step 3: Cursor moves to "Backend" pill and clicks
    else if (step === 3) {
      moveToElement(backendPillRef.current, { x: 42, y: 44 });

      timeoutRef.current = setTimeout(() => {
        setIsClicking(true);
        setTimeout(() => {
          setIsClicking(false);
          setActiveMenu("backend");
          setStep(4); // Move to Node.js option
        }, 220);
      }, 700);
    }

    // Step 4: Hover and click "Node.js"
    else if (step === 4) {
      const moveTimer = setTimeout(() => {
        moveToElement(nodeOptionRef.current, { x: 42, y: 32 });
      }, 80);

      timeoutRef.current = setTimeout(() => {
        setIsClicking(true);
        setTimeout(() => {
          setIsClicking(false);
          setSelectedBackend(["Node.js"]);
          setStep(5); // Move to Express
        }, 220);
      }, 700);

      return () => clearTimeout(moveTimer);
    }

    // Step 5: Hover and click "Express"
    else if (step === 5) {
      moveToElement(expressOptionRef.current, { x: 42, y: 40 });

      timeoutRef.current = setTimeout(() => {
        setIsClicking(true);
        setTimeout(() => {
          setIsClicking(false);
          setSelectedBackend(["Node.js", "Express"]);
          setActiveMenu(null);
          setStep(6); // Move to Database
        }, 240);
      }, 650);
    }

    // ── SCENE 4: Select Database ──
    // Step 6: Cursor moves to "Database" pill and clicks
    else if (step === 6) {
      moveToElement(databasePillRef.current, { x: 58, y: 44 });

      timeoutRef.current = setTimeout(() => {
        setIsClicking(true);
        setTimeout(() => {
          setIsClicking(false);
          setActiveMenu("database");
          setStep(7); // Move to PostgreSQL option
        }, 220);
      }, 700);
    }

    // Step 7: Hover and click "PostgreSQL"
    else if (step === 7) {
      const moveTimer = setTimeout(() => {
        moveToElement(postgresOptionRef.current, { x: 58, y: 32 });
      }, 80);

      timeoutRef.current = setTimeout(() => {
        setIsClicking(true);
        setTimeout(() => {
          setIsClicking(false);
          setSelectedDatabase("PostgreSQL");
          setActiveMenu(null);
          setStep(8); // Move to Tools
        }, 240);
      }, 750);

      return () => clearTimeout(moveTimer);
    }

    // ── SCENE 5: Select Tools ──
    // Step 8: Cursor moves to "Tools" pill and clicks
    else if (step === 8) {
      moveToElement(toolsPillRef.current, { x: 74, y: 44 });

      timeoutRef.current = setTimeout(() => {
        setIsClicking(true);
        setTimeout(() => {
          setIsClicking(false);
          setActiveMenu("tools");
          setStep(9); // Move to Docker
        }, 220);
      }, 700);
    }

    // Step 9: Hover and click "Docker"
    else if (step === 9) {
      const moveTimer = setTimeout(() => {
        moveToElement(dockerOptionRef.current, { x: 74, y: 32 });
      }, 80);

      timeoutRef.current = setTimeout(() => {
        setIsClicking(true);
        setTimeout(() => {
          setIsClicking(false);
          setSelectedTools(["Docker"]);
          setStep(10); // Move to Git
        }, 220);
      }, 700);

      return () => clearTimeout(moveTimer);
    }

    // Step 10: Hover and click "Git"
    else if (step === 10) {
      moveToElement(gitOptionRef.current, { x: 74, y: 40 });

      timeoutRef.current = setTimeout(() => {
        setIsClicking(true);
        setTimeout(() => {
          setIsClicking(false);
          setSelectedTools(["Docker", "Git"]);
          setActiveMenu(null);
          setIsConfigured(true);
          setStep(11); // Custom Stack Configured Showcase
        }, 240);
      }, 650);
    }

    // ── SCENE 6: Connected Stack & Final Confirmation ──
    else if (step === 11) {
      setIsConfigured(true);
      setCursorPos({ x: 84, y: 78 });

      timeoutRef.current = setTimeout(() => {
        if (onComplete) {
          onComplete();
        } else {
          restartWorkflow();
        }
      }, 3400);
    }

    return () => clearTimer();
  }, [step, isActive, isPaused, clearTimer, restartWorkflow, moveToElement, onComplete]);

  // Jump to specific step from scrubber
  const handleJumpToStep = (targetStep: number) => {
    clearTimer();
    if (targetStep === 0) {
      restartWorkflow();
    } else if (targetStep === 1) {
      setSelectedFrontend(null);
      setSelectedBackend([]);
      setSelectedDatabase(null);
      setSelectedTools([]);
      setIsConfigured(false);
      setActiveMenu("frontend");
      setStep(2);
    } else if (targetStep === 3) {
      setSelectedFrontend("React");
      setSelectedBackend([]);
      setSelectedDatabase(null);
      setSelectedTools([]);
      setIsConfigured(false);
      setActiveMenu("backend");
      setStep(4);
    } else if (targetStep === 6) {
      setSelectedFrontend("React");
      setSelectedBackend(["Node.js", "Express"]);
      setSelectedDatabase(null);
      setSelectedTools([]);
      setIsConfigured(false);
      setActiveMenu("database");
      setStep(7);
    } else if (targetStep === 8) {
      setSelectedFrontend("React");
      setSelectedBackend(["Node.js", "Express"]);
      setSelectedDatabase("PostgreSQL");
      setSelectedTools([]);
      setIsConfigured(false);
      setActiveMenu("tools");
      setStep(9);
    } else if (targetStep === 11) {
      setSelectedFrontend("React");
      setSelectedBackend(["Node.js", "Express"]);
      setSelectedDatabase("PostgreSQL");
      setSelectedTools(["Docker", "Git"]);
      setActiveMenu(null);
      setIsConfigured(true);
      setStep(11);
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full flex min-h-0 overflow-hidden font-sans select-none bg-slate-50/50"
      onMouseEnter={() => setIsUserHovering(true)}
      onMouseLeave={() => setIsUserHovering(false)}
    >
      {/* ── Realistic Desktop Mouse Cursor ── */}
      <div
        className="absolute pointer-events-none z-50 transition-all duration-500 ease-out"
        style={{
          left: `${cursorPos.x}%`,
          top: `${cursorPos.y}%`,
        }}
      >
        {/* Click ripple animation ring */}
        {isClicking && (
          <span className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-blue-500/30 animate-ping pointer-events-none" />
        )}
        {/* Authentic Desktop Arrow SVG */}
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.35)] transition-transform duration-100 ${
            isClicking ? "scale-85 translate-y-0.5" : "scale-100"
          }`}
        >
          <path
            d="M4.5 3.5V19.8C4.5 20.25 5.04 20.47 5.35 20.15L9.95 15.55C10.05 15.45 10.18 15.4 10.32 15.4H16.85C17.3 15.4 17.52 14.86 17.2 14.55L4.85 2.2C4.54 1.88 4.5 2.11 4.5 3.5Z"
            fill="#0F172A"
            stroke="#FFFFFF"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* ══════════════════════════════════════════════════════
          CENTRAL DOTTED-GRID CANVAS
         ══════════════════════════════════════════════════════ */}
      <div className="flex-1 relative flex flex-col items-center justify-between p-1.5 sm:p-2.5 overflow-hidden bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] bg-[size:16px_16px] min-h-0">
        {/* Subtle Ambient Radial Glow */}
        <div className="absolute inset-0 bg-radial from-blue-500/5 via-transparent to-transparent pointer-events-none" />

        {/* Top subtle confirmation banner (Scene 6) */}
        <div
          className={`relative z-20 transition-all duration-500 transform ${
            isConfigured
              ? "opacity-100 translate-y-0 scale-100"
              : "opacity-0 -translate-y-2 pointer-events-none scale-95"
          }`}
        >
          <div className="inline-flex items-center gap-1 sm:gap-1.5 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full border border-emerald-200/90 bg-emerald-50/90 text-[9px] sm:text-[10px] font-bold text-emerald-700 shadow-xs backdrop-blur-xs">
            <CheckCircle2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-emerald-600 shrink-0" />
            <span>Custom Stack Configured</span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse ml-0.5 sm:ml-1" />
          </div>
        </div>

        {/* ── Main Canvas Content: Interactive Central Card OR Connected Stack ── */}
        <div className="relative z-10 w-full flex-1 flex flex-col items-center justify-center my-0.5 sm:my-1 max-w-[430px]">
          {!isConfigured ? (
            /* SCENE 1-5: The Central Technology Freedom Card */
            <div className="w-full rounded-xl border border-slate-200/90 bg-white/95 p-2.5 sm:p-3.5 shadow-sm backdrop-blur-xs flex flex-col items-center text-center transition-all duration-300 relative">
              {/* Feature Mode Badge */}
              <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full border border-purple-200 bg-purple-50/80 text-[8.5px] sm:text-[9.5px] font-bold uppercase tracking-wider text-purple-700 mb-1 shadow-2xs">
                <Boxes className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-purple-600 shrink-0" />
                <span>Tech Freedom</span>
              </div>

              {/* Title & Subtitle */}
              <h4 className="text-[11px] sm:text-xs md:text-sm font-bold text-slate-900 tracking-tight mb-0.5">
                Technology Freedom
              </h4>
              <p className="text-[9px] sm:text-[10px] text-slate-500 leading-tight max-w-[280px] sm:max-w-[320px] mb-1.5 sm:mb-2">
                Choose your frontend, backend, database, and dev tools.
              </p>

              {/* ── Interactive Category Pills Selector Bar ── */}
              <div className="w-full grid grid-cols-4 gap-1 p-0.5 sm:p-1 bg-slate-100/80 border border-slate-200/70 rounded-lg text-[8.5px] sm:text-[9.5px] font-medium relative mb-1.5 sm:mb-2">
                {/* 1. FRONTEND PILL */}
                <button
                  ref={frontendPillRef}
                  type="button"
                  className={`flex items-center justify-center gap-0.5 sm:gap-1 py-1 sm:py-1.5 px-0.5 rounded-md transition-all duration-200 text-center truncate ${
                    activeMenu === "frontend" || (step >= 1 && step <= 2)
                      ? "bg-white text-blue-600 shadow-xs font-bold ring-1.5 ring-blue-500/40"
                      : selectedFrontend
                      ? "bg-blue-50 text-blue-700 border border-blue-200 font-semibold"
                      : "text-slate-600 hover:text-slate-900 hover:bg-white/60"
                  }`}
                >
                  <Layers className="w-2.5 h-2.5 sm:w-3 sm:h-3 shrink-0" />
                  <span className="truncate">{selectedFrontend || "Frontend"}</span>
                  {selectedFrontend && <Check className="w-2 h-2 sm:w-2.5 sm:h-2.5 text-blue-600 shrink-0" />}
                </button>

                {/* 2. BACKEND PILL */}
                <button
                  ref={backendPillRef}
                  type="button"
                  className={`flex items-center justify-center gap-0.5 sm:gap-1 py-1 sm:py-1.5 px-0.5 rounded-md transition-all duration-200 text-center truncate ${
                    activeMenu === "backend" || (step >= 3 && step <= 5)
                      ? "bg-white text-emerald-600 shadow-xs font-bold ring-1.5 ring-emerald-500/40"
                      : selectedBackend.length > 0
                      ? "bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold"
                      : "text-slate-600 hover:text-slate-900 hover:bg-white/60"
                  }`}
                >
                  <Server className="w-2.5 h-2.5 sm:w-3 sm:h-3 shrink-0" />
                  <span className="truncate">
                    {selectedBackend.length > 0
                      ? selectedBackend.length === 1
                        ? selectedBackend[0]
                        : "Node+Exp"
                      : "Backend"}
                  </span>
                  {selectedBackend.length > 0 && <Check className="w-2 h-2 sm:w-2.5 sm:h-2.5 text-emerald-600 shrink-0" />}
                </button>

                {/* 3. DATABASE PILL */}
                <button
                  ref={databasePillRef}
                  type="button"
                  className={`flex items-center justify-center gap-0.5 sm:gap-1 py-1 sm:py-1.5 px-0.5 rounded-md transition-all duration-200 text-center truncate ${
                    activeMenu === "database" || (step >= 6 && step <= 7)
                      ? "bg-white text-indigo-600 shadow-xs font-bold ring-1.5 ring-indigo-500/40"
                      : selectedDatabase
                      ? "bg-indigo-50 text-indigo-700 border border-indigo-200 font-semibold"
                      : "text-slate-600 hover:text-slate-900 hover:bg-white/60"
                  }`}
                >
                  <Database className="w-2.5 h-2.5 sm:w-3 sm:h-3 shrink-0" />
                  <span className="truncate">
                    {selectedDatabase ? (selectedDatabase === "PostgreSQL" ? "Postgres" : selectedDatabase) : "Database"}
                  </span>
                  {selectedDatabase && <Check className="w-2 h-2 sm:w-2.5 sm:h-2.5 text-indigo-600 shrink-0" />}
                </button>

                {/* 4. TOOLS PILL */}
                <button
                  ref={toolsPillRef}
                  type="button"
                  className={`flex items-center justify-center gap-0.5 sm:gap-1 py-1 sm:py-1.5 px-0.5 rounded-md transition-all duration-200 text-center truncate ${
                    activeMenu === "tools" || (step >= 8 && step <= 10)
                      ? "bg-white text-cyan-600 shadow-xs font-bold ring-1.5 ring-cyan-500/40"
                      : selectedTools.length > 0
                      ? "bg-cyan-50 text-cyan-700 border border-cyan-200 font-semibold"
                      : "text-slate-600 hover:text-slate-900 hover:bg-white/60"
                  }`}
                >
                  <Wrench className="w-2.5 h-2.5 sm:w-3 sm:h-3 shrink-0" />
                  <span className="truncate">
                    {selectedTools.length > 0
                      ? selectedTools.length === 1
                        ? selectedTools[0]
                        : "Docker+Git"
                      : "Tools"}
                  </span>
                  {selectedTools.length > 0 && <Check className="w-2 h-2 sm:w-2.5 sm:h-2.5 text-cyan-600 shrink-0" />}
                </button>
              </div>

              {/* Live Selected Tags Preview strip inside card */}
              <div className="w-full flex items-center justify-center gap-1 sm:gap-1.5 min-h-[20px] flex-wrap">
                {selectedFrontend ? (
                  <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-blue-50 border border-blue-200 text-[8px] sm:text-[9px] font-semibold text-blue-700 animate-in fade-in zoom-in-95 duration-200">
                    <ReactIcon className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                    React
                  </span>
                ) : (
                  <span className="text-[8px] sm:text-[9px] text-slate-400 italic">Select frontend</span>
                )}

                <ArrowRight className="w-2 h-2 text-slate-300" />

                {selectedBackend.length > 0 ? (
                  <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-emerald-50 border border-emerald-200 text-[8px] sm:text-[9px] font-semibold text-emerald-700 animate-in fade-in zoom-in-95 duration-200">
                    <NodeIcon className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                    {selectedBackend.join(" + ")}
                  </span>
                ) : (
                  <span className="text-[8px] sm:text-[9px] text-slate-400 italic">Select backend</span>
                )}

                <ArrowRight className="w-2 h-2 text-slate-300" />

                {selectedDatabase ? (
                  <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-indigo-50 border border-indigo-200 text-[8px] sm:text-[9px] font-semibold text-indigo-700 animate-in fade-in zoom-in-95 duration-200">
                    <PostgresIcon className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                    PostgreSQL
                  </span>
                ) : (
                  <span className="text-[8px] sm:text-[9px] text-slate-400 italic">Select DB</span>
                )}

                <ArrowRight className="w-2 h-2 text-slate-300" />

                {selectedTools.length > 0 ? (
                  <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-cyan-50 border border-cyan-200 text-[8px] sm:text-[9px] font-semibold text-cyan-700 animate-in fade-in zoom-in-95 duration-200">
                    <DockerIcon className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                    {selectedTools.join(" + ")}
                  </span>
                ) : (
                  <span className="text-[8px] sm:text-[9px] text-slate-400 italic">Select tools</span>
                )}
              </div>

              {/* ══════════════════════════════════════════════════
                  DYNAMIC FLOATING SELECTION PANELS (COMPACT & RESPONSIVE)
                 ══════════════════════════════════════════════════ */}

              {/* 1. FRONTEND SELECTION PANEL */}
              {activeMenu === "frontend" && (
                <div className="absolute top-[68px] sm:top-[74px] left-2 right-2 sm:left-3 sm:right-3 z-30 bg-white/98 rounded-xl border border-slate-200 shadow-xl backdrop-blur-md p-1.5 sm:p-2 animate-in fade-in slide-in-from-top-1 duration-150 text-left">
                  <div className="text-[8px] sm:text-[9px] font-bold uppercase tracking-wider text-slate-400 px-1.5 py-0.5 mb-1 flex items-center justify-between">
                    <span>Frontend Technologies</span>
                    <span className="text-[8px] font-mono text-blue-500">Pick 1</span>
                  </div>
                  <div className="grid grid-cols-2 gap-1">
                    {/* React Option */}
                    <div
                      ref={reactOptionRef}
                      className={`flex items-center justify-between px-2 py-1 sm:py-1.5 rounded-md text-[10px] sm:text-[11px] font-medium transition-colors ${
                        step === 2
                          ? "bg-blue-50 text-blue-900 border border-blue-200 scale-101 shadow-2xs font-bold"
                          : "text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      <div className="flex items-center gap-1.5 min-w-0">
                        <ReactIcon className="w-3.5 h-3.5 shrink-0" />
                        <div className="min-w-0">
                          <span className="font-semibold block leading-tight truncate">React</span>
                          <span className="text-[8px] text-slate-400 block truncate">v19.0 · UI</span>
                        </div>
                      </div>
                      <span className="text-[7.5px] sm:text-[8px] text-blue-600 bg-blue-100/70 px-1 py-0.2 rounded font-mono shrink-0 ml-1">
                        {step === 2 ? "✓" : "Pop"}
                      </span>
                    </div>

                    {/* Next.js Option */}
                    <div className="flex items-center justify-between px-2 py-1 sm:py-1.5 rounded-md text-[10px] sm:text-[11px] font-medium text-slate-600 hover:bg-slate-50">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <NextjsIcon className="w-3.5 h-3.5 shrink-0" />
                        <div className="min-w-0">
                          <span className="font-semibold block leading-tight truncate">Next.js</span>
                          <span className="text-[8px] text-slate-400 block truncate">v15 · SSR</span>
                        </div>
                      </div>
                      <span className="text-[7.5px] sm:text-[8px] text-slate-400 shrink-0">Edge</span>
                    </div>

                    {/* Vue Option */}
                    <div className="flex items-center justify-between px-2 py-1 sm:py-1.5 rounded-md text-[10px] sm:text-[11px] font-medium text-slate-600 hover:bg-slate-50">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <VueIcon className="w-3.5 h-3.5 shrink-0" />
                        <div className="min-w-0">
                          <span className="font-semibold block leading-tight truncate">Vue</span>
                          <span className="text-[8px] text-slate-400 block truncate">v3.5 · Vite</span>
                        </div>
                      </div>
                      <span className="text-[7.5px] sm:text-[8px] text-slate-400 shrink-0">Reactive</span>
                    </div>

                    {/* Angular Option */}
                    <div className="flex items-center justify-between px-2 py-1 sm:py-1.5 rounded-md text-[10px] sm:text-[11px] font-medium text-slate-600 hover:bg-slate-50">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <AngularIcon className="w-3.5 h-3.5 shrink-0" />
                        <div className="min-w-0">
                          <span className="font-semibold block leading-tight truncate">Angular</span>
                          <span className="text-[8px] text-slate-400 block truncate">v19 · Web</span>
                        </div>
                      </div>
                      <span className="text-[7.5px] sm:text-[8px] text-slate-400 shrink-0">Full</span>
                    </div>

                    {/* Svelte Option */}
                    <div className="col-span-2 flex items-center justify-between px-2 py-1 sm:py-1.5 rounded-md text-[10px] sm:text-[11px] font-medium text-slate-600 hover:bg-slate-50">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <SvelteIcon className="w-3.5 h-3.5 shrink-0" />
                        <div className="min-w-0">
                          <span className="font-semibold block leading-tight truncate">Svelte</span>
                          <span className="text-[8px] text-slate-400 block truncate">v5.0 · Cybernetically Enhanced</span>
                        </div>
                      </div>
                      <span className="text-[7.5px] sm:text-[8px] text-slate-400 shrink-0">Compile</span>
                    </div>
                  </div>
                </div>
              )}

              {/* 2. BACKEND SELECTION PANEL */}
              {activeMenu === "backend" && (
                <div className="absolute top-[68px] sm:top-[74px] left-2 right-2 sm:left-3 sm:right-3 z-30 bg-white/98 rounded-xl border border-slate-200 shadow-xl backdrop-blur-md p-1.5 sm:p-2 animate-in fade-in slide-in-from-top-1 duration-150 text-left">
                  <div className="text-[8px] sm:text-[9px] font-bold uppercase tracking-wider text-slate-400 px-1.5 py-0.5 mb-1 flex items-center justify-between">
                    <span>Backend Runtime & API</span>
                    <span className="text-[8px] font-mono text-emerald-600">Select stack</span>
                  </div>
                  <div className="grid grid-cols-2 gap-1">
                    {/* Node.js Option */}
                    <div
                      ref={nodeOptionRef}
                      className={`flex items-center justify-between px-2 py-1 sm:py-1.5 rounded-md text-[10px] sm:text-[11px] font-medium transition-colors ${
                        selectedBackend.includes("Node.js") || step === 4
                          ? "bg-emerald-50 text-emerald-900 border border-emerald-200 scale-101 shadow-2xs font-bold"
                          : "text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      <div className="flex items-center gap-1.5 min-w-0">
                        <NodeIcon className="w-3.5 h-3.5 shrink-0" />
                        <div className="min-w-0">
                          <span className="font-semibold block leading-tight truncate">Node.js</span>
                          <span className="text-[8px] text-slate-400 block truncate">v22 LTS</span>
                        </div>
                      </div>
                      <span className="text-[7.5px] sm:text-[8px] text-emerald-700 bg-emerald-100/70 px-1 py-0.2 rounded font-mono shrink-0 ml-1">
                        {selectedBackend.includes("Node.js") ? "✓" : "Core"}
                      </span>
                    </div>

                    {/* Express Option */}
                    <div
                      ref={expressOptionRef}
                      className={`flex items-center justify-between px-2 py-1 sm:py-1.5 rounded-md text-[10px] sm:text-[11px] font-medium transition-colors ${
                        selectedBackend.includes("Express") || step === 5
                          ? "bg-emerald-50 text-emerald-900 border border-emerald-200 scale-101 shadow-2xs font-bold"
                          : "text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      <div className="flex items-center gap-1.5 min-w-0">
                        <ExpressIcon className="w-3.5 h-3.5 shrink-0" />
                        <div className="min-w-0">
                          <span className="font-semibold block leading-tight truncate">Express</span>
                          <span className="text-[8px] text-slate-400 block truncate">v5.0 REST</span>
                        </div>
                      </div>
                      <span className="text-[7.5px] sm:text-[8px] text-emerald-700 bg-emerald-100/70 px-1 py-0.2 rounded font-mono shrink-0 ml-1">
                        {selectedBackend.includes("Express") ? "✓" : "REST"}
                      </span>
                    </div>

                    {/* Python Option */}
                    <div className="flex items-center justify-between px-2 py-1 sm:py-1.5 rounded-md text-[10px] sm:text-[11px] font-medium text-slate-600 hover:bg-slate-50">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <PythonIcon className="w-3.5 h-3.5 shrink-0" />
                        <div className="min-w-0">
                          <span className="font-semibold block leading-tight truncate">Python</span>
                          <span className="text-[8px] text-slate-400 block truncate">v3.12 AI</span>
                        </div>
                      </div>
                      <span className="text-[7.5px] sm:text-[8px] text-slate-400 shrink-0">AI</span>
                    </div>

                    {/* Django Option */}
                    <div className="flex items-center justify-between px-2 py-1 sm:py-1.5 rounded-md text-[10px] sm:text-[11px] font-medium text-slate-600 hover:bg-slate-50">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <DjangoIcon className="w-3.5 h-3.5 shrink-0" />
                        <div className="min-w-0">
                          <span className="font-semibold block leading-tight truncate">Django</span>
                          <span className="text-[8px] text-slate-400 block truncate">v5.1 ORM</span>
                        </div>
                      </div>
                      <span className="text-[7.5px] sm:text-[8px] text-slate-400 shrink-0">Admin</span>
                    </div>

                    {/* FastAPI Option */}
                    <div className="col-span-2 flex items-center justify-between px-2 py-1 sm:py-1.5 rounded-md text-[10px] sm:text-[11px] font-medium text-slate-600 hover:bg-slate-50">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <FastApiIcon className="w-3.5 h-3.5 shrink-0" />
                        <div className="min-w-0">
                          <span className="font-semibold block leading-tight truncate">FastAPI</span>
                          <span className="text-[8px] text-slate-400 block truncate">v0.115 · High-perf Async API</span>
                        </div>
                      </div>
                      <span className="text-[7.5px] sm:text-[8px] text-slate-400 shrink-0">Async</span>
                    </div>
                  </div>
                </div>
              )}

              {/* 3. DATABASE SELECTION PANEL */}
              {activeMenu === "database" && (
                <div className="absolute top-[68px] sm:top-[74px] left-2 right-2 sm:left-3 sm:right-3 z-30 bg-white/98 rounded-xl border border-slate-200 shadow-xl backdrop-blur-md p-1.5 sm:p-2 animate-in fade-in slide-in-from-top-1 duration-150 text-left">
                  <div className="text-[8px] sm:text-[9px] font-bold uppercase tracking-wider text-slate-400 px-1.5 py-0.5 mb-1 flex items-center justify-between">
                    <span>Database Engine</span>
                    <span className="text-[8px] font-mono text-indigo-600">Choose storage</span>
                  </div>
                  <div className="grid grid-cols-2 gap-1">
                    {/* PostgreSQL Option */}
                    <div
                      ref={postgresOptionRef}
                      className={`flex items-center justify-between px-2 py-1 sm:py-1.5 rounded-md text-[10px] sm:text-[11px] font-medium transition-colors ${
                        step === 7
                          ? "bg-indigo-50 text-indigo-900 border border-indigo-200 scale-101 shadow-2xs font-bold"
                          : "text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      <div className="flex items-center gap-1.5 min-w-0">
                        <PostgresIcon className="w-3.5 h-3.5 shrink-0" />
                        <div className="min-w-0">
                          <span className="font-semibold block leading-tight truncate">PostgreSQL</span>
                          <span className="text-[8px] text-slate-400 block truncate">v16 SQL</span>
                        </div>
                      </div>
                      <span className="text-[7.5px] sm:text-[8px] text-indigo-700 bg-indigo-100/70 px-1 py-0.2 rounded font-mono shrink-0 ml-1">
                        {step === 7 ? "✓" : "Rec"}
                      </span>
                    </div>

                    {/* MongoDB Option */}
                    <div className="flex items-center justify-between px-2 py-1 sm:py-1.5 rounded-md text-[10px] sm:text-[11px] font-medium text-slate-600 hover:bg-slate-50">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <MongoIcon className="w-3.5 h-3.5 shrink-0" />
                        <div className="min-w-0">
                          <span className="font-semibold block leading-tight truncate">MongoDB</span>
                          <span className="text-[8px] text-slate-400 block truncate">v7 NoSQL</span>
                        </div>
                      </div>
                      <span className="text-[7.5px] sm:text-[8px] text-slate-400 shrink-0">NoSQL</span>
                    </div>

                    {/* MySQL Option */}
                    <div className="flex items-center justify-between px-2 py-1 sm:py-1.5 rounded-md text-[10px] sm:text-[11px] font-medium text-slate-600 hover:bg-slate-50">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <MySqlIcon className="w-3.5 h-3.5 shrink-0" />
                        <div className="min-w-0">
                          <span className="font-semibold block leading-tight truncate">MySQL</span>
                          <span className="text-[8px] text-slate-400 block truncate">v8.4 RDBMS</span>
                        </div>
                      </div>
                      <span className="text-[7.5px] sm:text-[8px] text-slate-400 shrink-0">RDBMS</span>
                    </div>

                    {/* Redis Option */}
                    <div className="flex items-center justify-between px-2 py-1 sm:py-1.5 rounded-md text-[10px] sm:text-[11px] font-medium text-slate-600 hover:bg-slate-50">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <RedisIcon className="w-3.5 h-3.5 shrink-0" />
                        <div className="min-w-0">
                          <span className="font-semibold block leading-tight truncate">Redis</span>
                          <span className="text-[8px] text-slate-400 block truncate">v7.2 Cache</span>
                        </div>
                      </div>
                      <span className="text-[7.5px] sm:text-[8px] text-slate-400 shrink-0">Cache</span>
                    </div>

                    {/* SQLite Option */}
                    <div className="col-span-2 flex items-center justify-between px-2 py-1 sm:py-1.5 rounded-md text-[10px] sm:text-[11px] font-medium text-slate-600 hover:bg-slate-50">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <SqliteIcon className="w-3.5 h-3.5 shrink-0" />
                        <div className="min-w-0">
                          <span className="font-semibold block leading-tight truncate">SQLite</span>
                          <span className="text-[8px] text-slate-400 block truncate">v3.45 · Zero-config File DB</span>
                        </div>
                      </div>
                      <span className="text-[7.5px] sm:text-[8px] text-slate-400 shrink-0">Embedded</span>
                    </div>
                  </div>
                </div>
              )}

              {/* 4. TOOLS SELECTION PANEL */}
              {activeMenu === "tools" && (
                <div className="absolute top-[68px] sm:top-[74px] left-2 right-2 sm:left-3 sm:right-3 z-30 bg-white/98 rounded-xl border border-slate-200 shadow-xl backdrop-blur-md p-1.5 sm:p-2 animate-in fade-in slide-in-from-top-1 duration-150 text-left">
                  <div className="text-[8px] sm:text-[9px] font-bold uppercase tracking-wider text-slate-400 px-1.5 py-0.5 mb-1 flex items-center justify-between">
                    <span>Developer Tools & DevOps</span>
                    <span className="text-[8px] font-mono text-cyan-600">Toolchain</span>
                  </div>
                  <div className="grid grid-cols-2 gap-1">
                    {/* Docker Option */}
                    <div
                      ref={dockerOptionRef}
                      className={`flex items-center justify-between px-2 py-1 sm:py-1.5 rounded-md text-[10px] sm:text-[11px] font-medium transition-colors ${
                        selectedTools.includes("Docker") || step === 9
                          ? "bg-cyan-50 text-cyan-900 border border-cyan-200 scale-101 shadow-2xs font-bold"
                          : "text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      <div className="flex items-center gap-1.5 min-w-0">
                        <DockerIcon className="w-3.5 h-3.5 shrink-0" />
                        <div className="min-w-0">
                          <span className="font-semibold block leading-tight truncate">Docker</span>
                          <span className="text-[8px] text-slate-400 block truncate">OCI Containers</span>
                        </div>
                      </div>
                      <span className="text-[7.5px] sm:text-[8px] text-cyan-700 bg-cyan-100/70 px-1 py-0.2 rounded font-mono shrink-0 ml-1">
                        {selectedTools.includes("Docker") ? "✓" : "OCI"}
                      </span>
                    </div>

                    {/* Git Option */}
                    <div
                      ref={gitOptionRef}
                      className={`flex items-center justify-between px-2 py-1 sm:py-1.5 rounded-md text-[10px] sm:text-[11px] font-medium transition-colors ${
                        selectedTools.includes("Git") || step === 10
                          ? "bg-cyan-50 text-cyan-900 border border-cyan-200 scale-101 shadow-2xs font-bold"
                          : "text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      <div className="flex items-center gap-1.5 min-w-0">
                        <GitIcon className="w-3.5 h-3.5 shrink-0" />
                        <div className="min-w-0">
                          <span className="font-semibold block leading-tight truncate">Git</span>
                          <span className="text-[8px] text-slate-400 block truncate">VCS Branches</span>
                        </div>
                      </div>
                      <span className="text-[7.5px] sm:text-[8px] text-cyan-700 bg-cyan-100/70 px-1 py-0.2 rounded font-mono shrink-0 ml-1">
                        {selectedTools.includes("Git") ? "✓" : "VCS"}
                      </span>
                    </div>

                    {/* Postman Option */}
                    <div className="col-span-2 flex items-center justify-between px-2 py-1 sm:py-1.5 rounded-md text-[10px] sm:text-[11px] font-medium text-slate-600 hover:bg-slate-50">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <PostmanIcon className="w-3.5 h-3.5 shrink-0" />
                        <div className="min-w-0">
                          <span className="font-semibold block leading-tight truncate">Postman</span>
                          <span className="text-[8px] text-slate-400 block truncate">API Client & Automated Testing</span>
                        </div>
                      </div>
                      <span className="text-[7.5px] sm:text-[8px] text-slate-400 shrink-0">Testing</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* ══════════════════════════════════════════════════
               SCENE 6: VISUAL RESULT – CONNECTED STACK CARDS
               ══════════════════════════════════════════════════ */
            <div className="w-full relative flex flex-col items-center justify-center p-1 sm:p-2 animate-in fade-in zoom-in-95 duration-500">
              {/* SVG Connecting Flow Lines with animated pulse dots */}
              <svg
                className="absolute inset-0 w-full h-full pointer-events-none z-0"
                viewBox="0 0 420 180"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Frontend to Backend Line */}
                <path
                  d="M100 45 C 130 45, 140 45, 160 45"
                  stroke="#3B82F6"
                  strokeWidth="2"
                  strokeDasharray="4 3"
                  className="animate-pulse"
                />
                <circle cx="130" cy="45" r="3" fill="#3B82F6" className="animate-ping" />

                {/* Backend to Database Line */}
                <path
                  d="M260 45 C 280 45, 290 80, 310 80"
                  stroke="#10B981"
                  strokeWidth="2"
                  strokeDasharray="4 3"
                />
                <circle cx="285" cy="62" r="3" fill="#10B981" />

                {/* Database to Tools Line */}
                <path
                  d="M260 115 C 230 115, 210 115, 190 115"
                  stroke="#6366F1"
                  strokeWidth="2"
                  strokeDasharray="4 3"
                />

                {/* Central connecting loop */}
                <path
                  d="M210 70 L 210 90"
                  stroke="#94A3B8"
                  strokeWidth="1.5"
                  strokeDasharray="2 2"
                />
              </svg>

              {/* 4 Connected Cards Grid */}
              <div className="relative z-10 w-full grid grid-cols-2 gap-1.5 sm:gap-2">
                {/* 1. FRONTEND CARD */}
                <div className="bg-white/95 border border-blue-200/90 rounded-lg sm:rounded-xl p-1.5 sm:p-2 shadow-2xs hover:shadow-xs transition-all flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[8px] sm:text-[9px] font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-1.5 py-0.2 rounded-full border border-blue-200">
                      Frontend
                    </span>
                    <span className="text-[8px] sm:text-[9px] font-mono text-slate-400">SPA</span>
                  </div>
                  <div className="flex items-center gap-1.5 min-w-0">
                    <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-md bg-blue-50 border border-blue-200/80 flex items-center justify-center shrink-0">
                      <ReactIcon className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                    </div>
                    <div className="min-w-0">
                      <span className="font-bold text-[10px] sm:text-[11px] text-slate-900 block truncate">
                        React 19
                      </span>
                      <span className="text-[8px] sm:text-[9px] text-slate-400 block truncate">
                        UI Components
                      </span>
                    </div>
                  </div>
                </div>

                {/* 2. BACKEND CARD */}
                <div className="bg-white/95 border border-emerald-200/90 rounded-lg sm:rounded-xl p-1.5 sm:p-2 shadow-2xs hover:shadow-xs transition-all flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[8px] sm:text-[9px] font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-1.5 py-0.2 rounded-full border border-emerald-200">
                      Backend
                    </span>
                    <span className="text-[8px] sm:text-[9px] font-mono text-slate-400">REST API</span>
                  </div>
                  <div className="flex items-center gap-1.5 min-w-0">
                    <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-md bg-emerald-50 border border-emerald-200/80 flex items-center justify-center shrink-0">
                      <NodeIcon className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                    </div>
                    <div className="min-w-0">
                      <span className="font-bold text-[10px] sm:text-[11px] text-slate-900 block truncate">
                        Node + Express
                      </span>
                      <span className="text-[8px] sm:text-[9px] text-slate-400 block truncate">
                        Port 3001 · V8
                      </span>
                    </div>
                  </div>
                </div>

                {/* 3. DATABASE CARD */}
                <div className="bg-white/95 border border-indigo-200/90 rounded-lg sm:rounded-xl p-1.5 sm:p-2 shadow-2xs hover:shadow-xs transition-all flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[8px] sm:text-[9px] font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-1.5 py-0.2 rounded-full border border-indigo-200">
                      Database
                    </span>
                    <span className="text-[8px] sm:text-[9px] font-mono text-slate-400">Port 5432</span>
                  </div>
                  <div className="flex items-center gap-1.5 min-w-0">
                    <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-md bg-indigo-50 border border-indigo-200/80 flex items-center justify-center shrink-0">
                      <PostgresIcon className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                    </div>
                    <div className="min-w-0">
                      <span className="font-bold text-[10px] sm:text-[11px] text-slate-900 block truncate">
                        PostgreSQL 16
                      </span>
                      <span className="text-[8px] sm:text-[9px] text-slate-400 block truncate">
                        pgvector & SQL
                      </span>
                    </div>
                  </div>
                </div>

                {/* 4. TOOLS CARD */}
                <div className="bg-white/95 border border-cyan-200/90 rounded-lg sm:rounded-xl p-1.5 sm:p-2 shadow-2xs hover:shadow-xs transition-all flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[8px] sm:text-[9px] font-bold uppercase tracking-wider text-cyan-600 bg-cyan-50 px-1.5 py-0.2 rounded-full border border-cyan-200">
                      Dev Tools
                    </span>
                    <span className="text-[8px] sm:text-[9px] font-mono text-slate-400">OCI Ready</span>
                  </div>
                  <div className="flex items-center gap-1.5 min-w-0">
                    <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-md bg-cyan-50 border border-cyan-200/80 flex items-center justify-center shrink-0">
                      <DockerIcon className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                    </div>
                    <div className="min-w-0">
                      <span className="font-bold text-[10px] sm:text-[11px] text-slate-900 block truncate">
                        Docker + Git
                      </span>
                      <span className="text-[8px] sm:text-[9px] text-slate-400 block truncate">
                        Container & VCS
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Communication Tagline */}
              <div className="mt-1 sm:mt-1.5 text-center text-[8px] sm:text-[9px] text-slate-500 font-medium">
                Choose your technologies. Configure your environment. Build without restrictions.
              </div>
            </div>
          )}
        </div>

        {/* ── Bottom Floating Prompt Bar matching reference exactly ── */}
        <div className="relative z-10 w-full max-w-[320px] bg-white/95 border border-slate-200 rounded-full px-2.5 sm:px-3 py-0.5 sm:py-1 shadow-2xs flex items-center justify-between gap-1.5 backdrop-blur-sm shrink-0">
          <div className="flex items-center gap-1.5 min-w-0">
            <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-blue-600 shrink-0" />
            <span className="text-[9.5px] sm:text-[11px] text-slate-400 font-medium truncate">
              Describe component or drop Figma link...
            </span>
          </div>
          <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[8px] sm:text-[9px] font-mono text-slate-400 bg-slate-100 border border-slate-200 rounded shrink-0">
            ⌘K
          </kbd>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════
          RIGHT SLIM INSPECTOR PANEL (DYNAMICALLY UPDATING)
         ══════════════════════════════════════════════════════ */}
      <div className="hidden lg:flex w-24 xl:w-28 border-l border-slate-200/80 bg-white/70 flex-col p-2 text-[9px] font-medium text-slate-400 space-y-2 shrink-0 select-none">
        <div className="font-bold uppercase tracking-wider text-slate-500 text-[8.5px] flex items-center justify-between">
          <span>Inspector</span>
          <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
        </div>

        {/* Canvas Resolution */}
        <div className="space-y-0.5">
          <div className="flex justify-between text-slate-500">
            <span>Canvas</span>
            <span className="font-mono text-slate-700">100%</span>
          </div>
          <div className="h-1 rounded-full bg-slate-100 overflow-hidden">
            <div
              className="h-full bg-blue-500 transition-all duration-300"
              style={{
                width: isConfigured
                  ? "100%"
                  : `${Math.max(25, (selectedFrontend ? 25 : 0) + (selectedBackend.length ? 25 : 0) + (selectedDatabase ? 25 : 0) + (selectedTools.length ? 25 : 0))}%`,
              }}
            />
          </div>
        </div>

        {/* Dynamic Category Details */}
        <div className="space-y-0.5 pt-1.5 border-t border-slate-100">
          <div className="text-[8px] uppercase tracking-wider text-slate-400 font-bold">
            Active Layer
          </div>
          <div className="flex justify-between text-slate-500">
            <span>Target</span>
            <span className="font-mono text-slate-800 font-semibold truncate max-w-[60px]">
              {step <= 2
                ? "Frontend"
                : step <= 5
                ? "Backend"
                : step <= 7
                ? "Database"
                : step <= 10
                ? "DevOps"
                : "Fullstack"}
            </span>
          </div>
          <div className="flex justify-between text-slate-500">
            <span>Selected</span>
            <span className="font-mono text-blue-600 font-bold truncate max-w-[60px]">
              {step <= 2
                ? selectedFrontend || "None"
                : step <= 5
                ? selectedBackend.join("+") || "None"
                : step <= 7
                ? "Postgres"
                : step <= 10
                ? "Docker"
                : "Complete"}
            </span>
          </div>
        </div>

        {/* Stack Status & Environment */}
        <div className="space-y-0.5 pt-1.5 border-t border-slate-100">
          <div className="text-[8px] uppercase tracking-wider text-slate-400 font-bold">
            Environment
          </div>
          <div className="flex justify-between text-slate-500">
            <span>Mode</span>
            <span className="font-mono text-slate-700">Sandbox</span>
          </div>
          <div className="flex justify-between text-slate-500">
            <span>Status</span>
            <span
              className={`font-mono font-semibold flex items-center gap-1 ${
                isConfigured ? "text-emerald-600" : "text-blue-600"
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  isConfigured ? "bg-emerald-500 animate-pulse" : "bg-blue-500"
                }`}
              />
              {isConfigured ? "Ready" : "Configuring"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
