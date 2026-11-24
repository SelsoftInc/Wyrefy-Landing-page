"use client";

import React, { useEffect, useState, useRef, useCallback } from "react";
import {
  Plus,
  ChevronDown,
  Check,
  Loader2,
  Globe,
  Smartphone,
  Server,
  Layers,
  Play,
  Pause,
  RotateCcw,
  CheckCircle2,
  FolderPlus,
} from "lucide-react";
import { BrandLogo } from "@/src/components/ui/brand-logo";

interface CloudSandboxWorkflowProps {
  isActive?: boolean;
  onUrlChange?: (url: string) => void;
  onComplete?: () => void;
}

// Target form inputs
const TARGET_NAME = "E-commerce Website";
const TARGET_DESC = "Online store with products and cart";
const TARGET_TYPE = "Web Application";

export function CloudSandboxWorkflow({
  isActive = true,
  onUrlChange,
  onComplete,
}: CloudSandboxWorkflowProps) {
  // Step: 0 to 10
  const [step, setStep] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isUserHovering, setIsUserHovering] = useState(false);

  // Form inputs
  const [nameText, setNameText] = useState("");
  const [descText, setDescText] = useState("");
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Modal and Success states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isProjectCreated, setIsProjectCreated] = useState(false);

  // Realistic cursor state
  const [cursorPos, setCursorPos] = useState({ x: 35, y: 45 });
  const [isClicking, setIsClicking] = useState(false);

  // DOM refs for precision cursor tracking
  const containerRef = useRef<HTMLDivElement>(null);
  const newWorkflowBtnRef = useRef<HTMLButtonElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const descTextareaRef = useRef<HTMLTextAreaElement>(null);
  const typeSelectRef = useRef<HTMLDivElement>(null);
  const webAppOptionRef = useRef<HTMLDivElement>(null);
  const createProjectBtnRef = useRef<HTMLButtonElement>(null);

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
        x: Math.min(96, Math.max(4, Math.round(x * 10) / 10)),
        y: Math.min(94, Math.max(4, Math.round(y * 10) / 10)),
      });
    },
    []
  );

  // Update browser address bar
  useEffect(() => {
    if (step <= 1) {
      onUrlChange?.("wyrefy.app/cloudsandbox");
    } else if (step >= 2 && step <= 9) {
      onUrlChange?.("wyrefy.app/cloudsandbox/new");
    } else if (step === 10) {
      onUrlChange?.("wyrefy.app/cloudsandbox/preview");
    }
  }, [step, onUrlChange]);

  // Restart loop
  const restartWorkflow = useCallback(() => {
    clearTimer();
    setStep(0);
    setNameText("");
    setDescText("");
    setSelectedType(null);
    setIsDropdownOpen(false);
    setIsSubmitting(false);
    setIsModalOpen(false);
    setIsProjectCreated(false);
    setCursorPos({ x: 35, y: 45 });
    setIsClicking(false);
  }, [clearTimer]);

  // Animation timeline state machine
  useEffect(() => {
    if (!isActive) {
      const resetId = setTimeout(() => {
        restartWorkflow();
      }, 0);
      return () => clearTimeout(resetId);
    }
    if (isPaused) return;

    clearTimer();

    // STEP 0: Show Existing Dashboard (Saved Workflows page)
    if (step === 0) {
      setIsModalOpen(false);
      setIsProjectCreated(false);
      setNameText("");
      setDescText("");
      setSelectedType(null);
      setIsDropdownOpen(false);
      setIsSubmitting(false);
      setCursorPos({ x: 35, y: 45 });

      timeoutRef.current = setTimeout(() => {
        setStep(1); // Move to + New workflow button
      }, 1400);
    }

    // STEP 1: Mouse moves to "+ New workflow" button and clicks it
    else if (step === 1) {
      moveToElement(newWorkflowBtnRef.current, { x: 88, y: 15 });

      timeoutRef.current = setTimeout(() => {
        setIsClicking(true);
        setTimeout(() => {
          setIsClicking(false);
          setStep(2); // Open Create Project form modal
        }, 220);
      }, 700);
    }

    // STEP 2: Create Project Form Modal opens
    else if (step === 2) {
      setIsModalOpen(true);
      setCursorPos({ x: 50, y: 32 });

      timeoutRef.current = setTimeout(() => {
        setStep(3); // Move to Project Name field
      }, 550);
    }

    // STEP 3: Click Project Name input
    else if (step === 3) {
      moveToElement(nameInputRef.current, { x: 48, y: 32 });

      timeoutRef.current = setTimeout(() => {
        setIsClicking(true);
        setTimeout(() => {
          setIsClicking(false);
          setStep(4); // Start typing Project Name
        }, 180);
      }, 400);
    }

    // STEP 4: Naturally type "E-commerce Website"
    else if (step === 4) {
      let charIdx = 0;
      const typeInterval = setInterval(() => {
        charIdx++;
        setNameText(TARGET_NAME.slice(0, charIdx));
        if (charIdx >= TARGET_NAME.length) {
          clearInterval(typeInterval);
          timeoutRef.current = setTimeout(() => {
            setStep(5); // Move to Description
          }, 350);
        }
      }, 52);

      return () => clearInterval(typeInterval);
    }

    // STEP 5: Move to Description textarea and click
    else if (step === 5) {
      moveToElement(descTextareaRef.current, { x: 48, y: 47 });

      timeoutRef.current = setTimeout(() => {
        setIsClicking(true);
        setTimeout(() => {
          setIsClicking(false);
          setStep(6); // Start typing Description
        }, 180);
      }, 450);
    }

    // STEP 6: Naturally type "Online store with products and cart"
    else if (step === 6) {
      let charIdx = 0;
      const typeInterval = setInterval(() => {
        charIdx++;
        setDescText(TARGET_DESC.slice(0, charIdx));
        if (charIdx >= TARGET_DESC.length) {
          clearInterval(typeInterval);
          timeoutRef.current = setTimeout(() => {
            setStep(7); // Move to Project Type dropdown
          }, 350);
        }
      }, 36);

      return () => clearInterval(typeInterval);
    }

    // STEP 7: Move to Project Type dropdown & click to open options
    else if (step === 7) {
      moveToElement(typeSelectRef.current, { x: 48, y: 64 });

      timeoutRef.current = setTimeout(() => {
        setIsClicking(true);
        setTimeout(() => {
          setIsClicking(false);
          setIsDropdownOpen(true);
          setStep(8); // Move to select "Web Application"
        }, 200);
      }, 450);
    }

    // STEP 8: Move to "Web Application" option & select it
    else if (step === 8) {
      moveToElement(webAppOptionRef.current, { x: 48, y: 74 });

      timeoutRef.current = setTimeout(() => {
        setIsClicking(true);
        setTimeout(() => {
          setIsClicking(false);
          setSelectedType(TARGET_TYPE);
          setIsDropdownOpen(false);
          setStep(9); // Fields populated, move to Create Project button
        }, 220);
      }, 550);
    }

    // STEP 9: Move to dark "Create Project" button and click it
    else if (step === 9) {
      moveToElement(createProjectBtnRef.current, { x: 74, y: 84 });

      timeoutRef.current = setTimeout(() => {
        setIsClicking(true);
        setTimeout(() => {
          setIsClicking(false);
          setIsSubmitting(true);

          // Fast creation action
          setTimeout(() => {
            setIsSubmitting(false);
            setIsModalOpen(false); // Close form
            setIsProjectCreated(true); // Show in application UI
            setStep(10); // Success state
          }, 800);
        }, 220);
      }, 800);
    }

    // STEP 10: Subtle success state in Dashboard with new project
    else if (step === 10) {
      setCursorPos({ x: 32, y: 35 });

      timeoutRef.current = setTimeout(() => {
        if (onComplete) {
          onComplete();
        } else {
          restartWorkflow();
        }
      }, 3000);
    }

    return () => clearTimer();
  }, [step, isActive, isPaused, clearTimer, restartWorkflow, moveToElement, onComplete]);

  // Jump to specific step from scrubber
  const handleJumpToStep = (targetStep: number) => {
    clearTimer();
    if (targetStep === 0) {
      restartWorkflow();
      return;
    }

    if (targetStep >= 1 && targetStep <= 3) {
      setIsModalOpen(true);
      setIsProjectCreated(false);
      setNameText("");
      setDescText("");
      setSelectedType(null);
      setIsDropdownOpen(false);
      setIsSubmitting(false);
      setStep(3);
    } else if (targetStep === 4) {
      setIsModalOpen(true);
      setIsProjectCreated(false);
      setNameText(TARGET_NAME);
      setDescText("");
      setSelectedType(null);
      setIsDropdownOpen(false);
      setIsSubmitting(false);
      setStep(5);
    } else if (targetStep === 7) {
      setIsModalOpen(true);
      setIsProjectCreated(false);
      setNameText(TARGET_NAME);
      setDescText(TARGET_DESC);
      setSelectedType(null);
      setIsDropdownOpen(true);
      setIsSubmitting(false);
      setStep(8);
    } else if (targetStep === 9) {
      setIsModalOpen(true);
      setIsProjectCreated(false);
      setNameText(TARGET_NAME);
      setDescText(TARGET_DESC);
      setSelectedType(TARGET_TYPE);
      setIsDropdownOpen(false);
      setIsSubmitting(false);
      setStep(9);
    } else if (targetStep === 10) {
      setIsModalOpen(false);
      setIsProjectCreated(true);
      setNameText(TARGET_NAME);
      setDescText(TARGET_DESC);
      setSelectedType(TARGET_TYPE);
      setIsDropdownOpen(false);
      setIsSubmitting(false);
      setStep(10);
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full flex flex-col bg-white text-slate-800 select-none overflow-hidden font-sans"
      onMouseEnter={() => setIsUserHovering(true)}
      onMouseLeave={() => setIsUserHovering(false)}
    >
      {/* ── Realistic Mouse Cursor ── */}
      <div
        className="absolute pointer-events-none z-50 transition-all duration-500 ease-out"
        style={{
          left: `${cursorPos.x}%`,
          top: `${cursorPos.y}%`,
        }}
      >
        {/* Click ripple animation ring */}
        {isClicking && (
          <span className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-slate-900/25 animate-ping pointer-events-none" />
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
          1. EXACT WYREFY NAVIGATION BAR
         ══════════════════════════════════════════════════════ */}
      <header className="w-full bg-white border-b border-slate-200/90 px-3 sm:px-4 py-1.5 sm:py-2 flex items-center justify-between shrink-0">
        {/* Left: Wyrefy logo + Breadcrumb navigation */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 min-w-0">
          <BrandLogo className="w-4 h-4 sm:w-5 sm:h-5 text-slate-900 shrink-0" />
          <span className="text-slate-300">/</span>
          <span className="text-[11px] sm:text-xs font-semibold text-slate-900 tracking-tight truncate">
            Saved Workflows
          </span>
        </div>

        {/* Right: User Email + Sign Out */}
        <div className="flex items-center gap-2 sm:gap-3 text-xs text-slate-500 shrink-0">
          <span className="text-[10px] sm:text-[11px] font-medium text-slate-600 hidden xs:inline">user@wyrefy.com</span>
          <span className="w-1 h-1 rounded-full bg-slate-300 hidden xs:inline" />
          <button
            type="button"
            className="text-[10px] sm:text-[11px] text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
          >
            Sign out
          </button>
        </div>
      </header>

      {/* ══════════════════════════════════════════════════════
          2. CENTERED CONTENT AREA: SAVED WORKFLOWS
         ══════════════════════════════════════════════════════ */}
      <main className="flex-1 w-full max-w-4xl mx-auto px-2.5 sm:px-6 py-2 sm:py-3.5 flex flex-col justify-between overflow-hidden min-h-0">
        <div className="min-h-0">
          {/* Page Header: Title & "+ New workflow" Button */}
          <div className="flex items-center justify-between pb-2 sm:pb-3 mb-1.5 sm:mb-2 border-b border-slate-100">
            <div className="min-w-0">
              <h2 className="text-xs sm:text-sm md:text-base font-bold text-slate-900 tracking-tight leading-tight truncate">
                Saved Workflows
              </h2>
              <p className="text-[9px] sm:text-[10px] text-slate-400 hidden xs:block truncate">
                Manage and execute your development workflows
              </p>
            </div>

            {/* Target Button: Dark "+ New workflow" button */}
            <button
              ref={newWorkflowBtnRef}
              type="button"
              className={`flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg text-[10px] sm:text-xs font-semibold transition-all duration-200 shadow-2xs shrink-0 ${
                step === 1 && !isModalOpen
                  ? "bg-black text-white scale-102 ring-2 ring-slate-400/50 shadow-sm"
                  : "bg-slate-900 hover:bg-black text-white"
              }`}
            >
              <Plus className="w-3 h-3 sm:w-3.5 sm:h-3.5 stroke-[2.5]" />
              <span>+ New workflow</span>
            </button>
          </div>

          {/* Success Toast / Notification Banner (Step 10) */}
          {isProjectCreated && (
            <div className="mb-1.5 sm:mb-2 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-[10px] sm:text-[11px] font-medium flex items-center justify-between animate-in fade-in slide-in-from-top-1 duration-200">
              <div className="flex items-center gap-1.5 min-w-0">
                <CheckCircle2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-emerald-600 shrink-0" />
                <span className="truncate">
                  Project <strong className="font-semibold text-emerald-950">E-commerce Website</strong> created successfully.
                </span>
              </div>
              <span className="hidden sm:inline-block text-[9px] font-mono text-emerald-600 bg-white px-1.5 py-0.5 rounded border border-emerald-200 shrink-0">
                wyrefy.app/workflows/e-commerce-website
              </span>
            </div>
          )}

          {/* Workflows Table */}
          <div className="w-full border border-slate-200/90 rounded-lg sm:rounded-xl bg-white shadow-2xs overflow-hidden">
            {/* Table Header */}
            <div className="bg-slate-50/80 border-b border-slate-200/80 px-2 sm:px-3 py-1 sm:py-1.5 grid grid-cols-12 text-[8px] sm:text-[9px] font-bold text-slate-400 uppercase tracking-wider">
              <div className="col-span-6 xs:col-span-5">Name</div>
              <div className="col-span-3">Type</div>
              <div className="hidden xs:block col-span-2">Last Run</div>
              <div className="col-span-3 xs:col-span-2 text-right">Status</div>
            </div>

            {/* Table Rows */}
            <div className="divide-y divide-slate-100 text-xs">
              {/* Newly Created Project Row (Step 10) */}
              {isProjectCreated && (
                <div className="px-2 sm:px-3 py-1 sm:py-2 grid grid-cols-12 items-center bg-emerald-50/30 transition-colors animate-in fade-in duration-300">
                  <div className="col-span-6 xs:col-span-5 flex items-center gap-1.5 sm:gap-2 min-w-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                    <div className="min-w-0">
                      <span className="font-bold text-slate-900 block leading-tight text-[10px] sm:text-[11px] truncate">
                        E-commerce Website
                      </span>
                      <span className="text-[8px] sm:text-[9px] text-slate-400 block truncate">
                        Online store with products and cart
                      </span>
                    </div>
                  </div>
                  <div className="col-span-3 text-[9px] sm:text-[10px] text-slate-600 truncate">Web Application</div>
                  <div className="hidden xs:block col-span-2 text-[9px] sm:text-[10px] text-slate-400 font-mono truncate">Just now</div>
                  <div className="col-span-3 xs:col-span-2 text-right">
                    <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[8px] sm:text-[9px] font-bold bg-emerald-100 text-emerald-800">
                      Active
                    </span>
                  </div>
                </div>
              )}

              {/* Existing Row 1 */}
              <div className="px-2 sm:px-3 py-1 sm:py-2 grid grid-cols-12 items-center hover:bg-slate-50/70 transition-colors">
                <div className="col-span-6 xs:col-span-5 min-w-0">
                  <span className="font-semibold text-slate-900 block leading-tight text-[10px] sm:text-[11px] truncate">
                    SaaS Analytics Dashboard
                  </span>
                  <span className="text-[8px] sm:text-[9px] text-slate-400 block truncate">
                    Real-time metrics and telemetry pipeline
                  </span>
                </div>
                <div className="col-span-3 text-[9px] sm:text-[10px] text-slate-600 truncate">Web Application</div>
                <div className="hidden xs:block col-span-2 text-[9px] sm:text-[10px] text-slate-400 font-mono truncate">2 hours ago</div>
                <div className="col-span-3 xs:col-span-2 text-right">
                  <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[8px] sm:text-[9px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                    Active
                  </span>
                </div>
              </div>

              {/* Existing Row 2 */}
              <div className="px-2 sm:px-3 py-1 sm:py-2 grid grid-cols-12 items-center hover:bg-slate-50/70 transition-colors">
                <div className="col-span-6 xs:col-span-5 min-w-0">
                  <span className="font-semibold text-slate-900 block leading-tight text-[10px] sm:text-[11px] truncate">
                    Payment Gateway Service
                  </span>
                  <span className="text-[8px] sm:text-[9px] text-slate-400 block truncate">
                    Stripe webhook listener & billing sync
                  </span>
                </div>
                <div className="col-span-3 text-[9px] sm:text-[10px] text-slate-600 truncate">Backend API</div>
                <div className="hidden xs:block col-span-2 text-[9px] sm:text-[10px] text-slate-400 font-mono truncate">Yesterday</div>
                <div className="col-span-3 xs:col-span-2 text-right">
                  <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[8px] sm:text-[9px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                    Active
                  </span>
                </div>
              </div>

              {/* Existing Row 3 */}
              <div className="px-2 sm:px-3 py-1 sm:py-2 grid grid-cols-12 items-center hover:bg-slate-50/70 transition-colors">
                <div className="col-span-6 xs:col-span-5 min-w-0">
                  <span className="font-semibold text-slate-900 block leading-tight text-[10px] sm:text-[11px] truncate">
                    Internal Admin Console
                  </span>
                  <span className="text-[8px] sm:text-[9px] text-slate-400 block truncate">
                    User management and role permission matrix
                  </span>
                </div>
                <div className="col-span-3 text-[9px] sm:text-[10px] text-slate-600 truncate">Web Application</div>
                <div className="hidden xs:block col-span-2 text-[9px] sm:text-[10px] text-slate-400 font-mono truncate">3 days ago</div>
                <div className="col-span-3 xs:col-span-2 text-right">
                  <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[8px] sm:text-[9px] font-medium bg-slate-100 text-slate-500">
                    Idle
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Minimal Bottom Notice matching reference */}
        <div className="text-[8px] sm:text-[9px] text-slate-400 flex items-center justify-between pt-1 sm:pt-2">
          <span>Showing {isProjectCreated ? "4" : "3"} saved workflows</span>
          <span className="hidden xs:inline">Wyrefy Platform v2.4</span>
        </div>
      </main>

      {/* ══════════════════════════════════════════════════════
          3. CREATE PROJECT FORM (MINIMAL WHITE UI MODAL)
         ══════════════════════════════════════════════════════ */}
      {isModalOpen && (
        <div
          className={`absolute inset-0 z-40 bg-slate-900/35 backdrop-blur-[1px] flex items-center justify-center p-2 sm:p-3 transition-opacity duration-200 ${
            isModalOpen ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
        >
          {/* Centered Modal Card */}
          <div
            className={`w-[94%] max-w-[340px] sm:max-w-[370px] bg-white rounded-xl border border-slate-200 shadow-xl transition-all duration-200 transform relative ${
              isModalOpen ? "scale-100 translate-y-0" : "scale-95 translate-y-2"
            }`}
          >
            <div className="p-3 sm:p-4 space-y-2 sm:space-y-2.5">
              {/* Modal Header */}
              <div className="pb-1.5 sm:pb-2 border-b border-slate-100">
                <h3 className="text-[11px] sm:text-xs font-bold text-slate-900 leading-tight">
                  Create New Project
                </h3>
                <p className="text-[9px] sm:text-[10px] text-slate-400 mt-0.5">
                  Configure your project details to launch a new workflow
                </p>
              </div>

              {/* Form Fields */}
              <div className="space-y-1.5 sm:space-y-2">
                {/* Field 1: Project Name (text input) */}
                <div>
                  <label className="text-[9px] sm:text-[10px] font-semibold text-slate-700 block mb-0.5 sm:mb-1">
                    Project Name <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      ref={nameInputRef}
                      type="text"
                      readOnly
                      placeholder="e.g. E-commerce Website"
                      value={nameText}
                      className={`w-full px-2 sm:px-2.5 py-1 sm:py-1.5 text-[10px] sm:text-xs rounded-md sm:rounded-lg border outline-none transition-all duration-150 ${
                        step === 3 || step === 4
                          ? "bg-white border-slate-900 ring-2 ring-slate-900/10 text-slate-900 shadow-2xs"
                          : nameText
                          ? "bg-white border-slate-300 text-slate-900"
                          : "bg-slate-50 border-slate-200 text-slate-400"
                      }`}
                    />
                    {step === 4 && (
                      <span className="absolute right-2.5 top-1/2 -translate-y-1/2 w-1.5 h-3 bg-slate-900 animate-pulse" />
                    )}
                  </div>
                </div>

                {/* Field 2: Description (optional text area) */}
                <div>
                  <label className="text-[9px] sm:text-[10px] font-semibold text-slate-700 block mb-0.5 sm:mb-1">
                    Description <span className="text-[8px] sm:text-[9px] font-normal text-slate-400">(optional)</span>
                  </label>
                  <div className="relative">
                    <textarea
                      ref={descTextareaRef}
                      readOnly
                      rows={1}
                      placeholder="Online store with products and cart"
                      value={descText}
                      className={`w-full px-2 sm:px-2.5 py-1 sm:py-1.5 text-[10px] sm:text-xs rounded-md sm:rounded-lg border outline-none resize-none transition-all duration-150 ${
                        step === 5 || step === 6
                          ? "bg-white border-slate-900 ring-2 ring-slate-900/10 text-slate-900 shadow-2xs"
                          : descText
                          ? "bg-white border-slate-300 text-slate-900"
                          : "bg-slate-50 border-slate-200 text-slate-400"
                      }`}
                    />
                    {step === 6 && (
                      <span className="absolute right-2.5 top-2 w-1.5 h-3 bg-slate-900 animate-pulse" />
                    )}
                  </div>
                </div>

                {/* Field 3: Project Type (optional dropdown) */}
                <div className="relative">
                  <label className="text-[9px] sm:text-[10px] font-semibold text-slate-700 block mb-0.5 sm:mb-1">
                    Project Type <span className="text-[8px] sm:text-[9px] font-normal text-slate-400">(optional)</span>
                  </label>

                  {/* Dropdown Trigger */}
                  <div
                    ref={typeSelectRef}
                    className={`w-full px-2 sm:px-2.5 py-1 sm:py-1.5 text-[10px] sm:text-xs rounded-md sm:rounded-lg border flex items-center justify-between cursor-pointer transition-all duration-150 ${
                      isDropdownOpen || step === 7
                        ? "bg-white border-slate-900 ring-2 ring-slate-900/10 text-slate-900"
                        : selectedType
                        ? "bg-white border-slate-300 text-slate-900 font-medium"
                        : "bg-slate-50 border-slate-200 text-slate-400"
                    }`}
                  >
                    <span>{selectedType || "Select project type..."}</span>
                    <ChevronDown
                      className={`w-3 h-3 sm:w-3.5 sm:h-3.5 text-slate-400 transition-transform duration-200 ${
                        isDropdownOpen ? "rotate-180 text-slate-900" : ""
                      }`}
                    />
                  </div>

                  {/* Dropdown Menu Options */}
                  {isDropdownOpen && (
                    <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-slate-200 rounded-lg shadow-lg z-50 p-1 space-y-0.5 animate-in fade-in zoom-in-95 duration-150">
                      {/* Target Option: Web Application */}
                      <div
                        ref={webAppOptionRef}
                        className={`flex items-center justify-between px-2 sm:px-2.5 py-1 sm:py-1.5 rounded-md text-[10px] sm:text-xs cursor-pointer transition-colors ${
                          step === 8
                            ? "bg-slate-900 text-white font-semibold"
                            : "hover:bg-slate-50 text-slate-800"
                        }`}
                      >
                        <div className="flex items-center gap-1.5">
                          <Globe className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                          <span>Web Application</span>
                        </div>
                        {step === 8 && <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-white" />}
                      </div>

                      {/* Other Option: Mobile App */}
                      <div className="flex items-center gap-1.5 px-2 sm:px-2.5 py-1 sm:py-1.5 rounded-md text-[10px] sm:text-xs text-slate-600 hover:bg-slate-50 cursor-pointer">
                        <Smartphone className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-slate-400" />
                        <span>Mobile App</span>
                      </div>

                      {/* Other Option: Backend API */}
                      <div className="flex items-center gap-1.5 px-2 sm:px-2.5 py-1 sm:py-1.5 rounded-md text-[10px] sm:text-xs text-slate-600 hover:bg-slate-50 cursor-pointer">
                        <Server className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-slate-400" />
                        <span>Backend API</span>
                      </div>

                      {/* Other Option: Full Stack */}
                      <div className="flex items-center gap-1.5 px-2 sm:px-2.5 py-1 sm:py-1.5 rounded-md text-[10px] sm:text-xs text-slate-600 hover:bg-slate-50 cursor-pointer">
                        <Layers className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-slate-400" />
                        <span>Full Stack</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Modal Action Buttons */}
              <div className="pt-1.5 sm:pt-2 border-t border-slate-100 flex items-center justify-end gap-1.5 sm:gap-2">
                {/* Cancel Button */}
                <button
                  type="button"
                  className="px-2 sm:px-3 py-1 sm:py-1.5 text-[10px] sm:text-xs text-slate-500 hover:text-slate-800 rounded-md sm:rounded-lg hover:bg-slate-50 transition-colors"
                >
                  Cancel
                </button>

                {/* Dark Primary "Create Project" Button matching New workflow */}
                <button
                  ref={createProjectBtnRef}
                  type="button"
                  className={`flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-md sm:rounded-lg text-[10px] sm:text-xs font-semibold transition-all duration-150 shadow-2xs ${
                    step === 9
                      ? "bg-black text-white scale-102 ring-2 ring-slate-400/50 shadow-sm"
                      : nameText && descText && selectedType
                      ? "bg-slate-900 hover:bg-black text-white"
                      : "bg-slate-200 text-slate-400 cursor-not-allowed"
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 animate-spin" />
                      <span>Creating...</span>
                    </>
                  ) : (
                    <span>Create Project</span>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
