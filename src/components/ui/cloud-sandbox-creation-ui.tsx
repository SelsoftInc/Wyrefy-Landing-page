"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import {
  ChevronDown,
  Check,
  Loader2,
  Globe,
  Smartphone,
  Server,
  Layers,
  Lock,
  Users,
  Cpu,
  HardDrive,
  MemoryStick,
  Clock,
  Shield,
  Wifi,
  Code2,
  FlaskConical,
  FolderPlus,
  CheckCircle2,
  SquarePen,
  Archive,
  Search,
  MessageSquare,
  Settings,
} from "lucide-react";
import { BrandLogo } from "@/src/components/ui/brand-logo";

export interface SandboxFormData {
  projectName: string;
  projectDescription: string;
  projectType: string;
  projectVisibility: "Private" | "Shared";
  environmentName: string;
  environmentType: "Development" | "Testing";
  cpuAllocation: string;
  memoryRam: string;
  storageAllocation: string;
  networkAccess: "Restricted" | "Enabled";
  autoStop: string;
}

export interface CloudSandboxCreationUIProps {
  isActive?: boolean;
  onUrlChange?: (url: string) => void;
  onComplete?: () => void;
  onCancel?: () => void;
  onCreateSandbox?: (data: SandboxFormData) => void;
}

interface DropdownOption {
  value: string;
  label: string;
  icon?: React.ComponentType<{ className?: string }>;
}

const PROJECT_TYPE_OPTIONS: DropdownOption[] = [
  { value: "Web Application", label: "Web Application", icon: Globe },
  { value: "Mobile App", label: "Mobile App", icon: Smartphone },
  { value: "Backend API", label: "Backend API", icon: Server },
  { value: "Full Stack", label: "Full Stack", icon: Layers },
];

const CPU_OPTIONS: DropdownOption[] = [
  { value: "1 vCPU", label: "1 vCPU", icon: Cpu },
  { value: "2 vCPU", label: "2 vCPU", icon: Cpu },
  { value: "4 vCPU", label: "4 vCPU", icon: Cpu },
  { value: "8 vCPU", label: "8 vCPU", icon: Cpu },
];

const MEMORY_OPTIONS: DropdownOption[] = [
  { value: "2 GB", label: "2 GB", icon: MemoryStick },
  { value: "4 GB", label: "4 GB", icon: MemoryStick },
  { value: "8 GB", label: "8 GB", icon: MemoryStick },
  { value: "16 GB", label: "16 GB", icon: MemoryStick },
];

const STORAGE_OPTIONS: DropdownOption[] = [
  { value: "10 GB SSD", label: "10 GB SSD", icon: HardDrive },
  { value: "20 GB SSD", label: "20 GB SSD", icon: HardDrive },
  { value: "50 GB SSD", label: "50 GB SSD", icon: HardDrive },
  { value: "100 GB SSD", label: "100 GB SSD", icon: HardDrive },
];

const AUTO_STOP_OPTIONS: DropdownOption[] = [
  { value: "", label: "Never (Manual stop)", icon: Clock },
  { value: "15 minutes", label: "15 minutes", icon: Clock },
  { value: "30 minutes", label: "30 minutes", icon: Clock },
  { value: "1 hour", label: "1 hour", icon: Clock },
  { value: "2 hours", label: "2 hours", icon: Clock },
  { value: "4 hours", label: "4 hours", icon: Clock },
];

const TARGET_PROJECT_NAME = "E-commerce Website";
const TARGET_PROJECT_DESC = "Online store with products, cart, and checkout";
const TARGET_PROJECT_TYPE = "Web Application";
const TARGET_ENV_NAME = "prod-sandbox-01";
const TARGET_CPU = "4 vCPU";
const TARGET_RAM = "8 GB";
const TARGET_STORAGE = "50 GB SSD";
const TARGET_AUTO_STOP = "1 hour";

interface WyrefyDropdownProps {
  id: string;
  label: string;
  required?: boolean;
  placeholder: string;
  value: string;
  options: DropdownOption[];
  onChange: (value: string) => void;
  disabled?: boolean;
  isOpenExternal?: boolean;
  highlightedValue?: string | null;
  triggerRef?: React.RefObject<HTMLButtonElement | null>;
  targetOptionValue?: string;
  targetOptionRef?: React.RefObject<HTMLButtonElement | null>;
  openDirection?: "up" | "down";
}

function WyrefyDropdown({
  id,
  label,
  required = false,
  placeholder,
  value,
  options,
  onChange,
  disabled = false,
  isOpenExternal,
  highlightedValue,
  triggerRef,
  targetOptionValue,
  targetOptionRef,
  openDirection = "down",
}: WyrefyDropdownProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const isOpen = isOpenExternal !== undefined ? isOpenExternal : internalOpen;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setInternalOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const selectedOption = options.find((opt) => opt.value === value);
  const SelectedIcon = selectedOption?.icon;

  return (
    <div ref={containerRef} className="relative">
      <label
        htmlFor={id}
        className="text-[8px] sm:text-[9px] font-semibold text-slate-700 block mb-0.5"
      >
        {label}{" "}
        {required ? (
          <span className="text-rose-500" aria-hidden="true">
            *
          </span>
        ) : (
          <span className="text-[7px] sm:text-[8px] font-normal text-slate-400">
            (optional)
          </span>
        )}
      </label>

      <button
        ref={triggerRef}
        id={id}
        type="button"
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        onClick={() => !disabled && setInternalOpen((prev) => !prev)}
        className={`w-full px-1.5 py-0.5 text-[9px] sm:text-[10px] rounded border flex items-center justify-between gap-1 text-left transition-all duration-150 outline-none ${
          disabled
            ? "bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed"
            : isOpen
              ? "bg-white border-slate-900 ring-1 ring-slate-900/10 text-slate-900 shadow-2xs cursor-pointer"
              : value
                ? "bg-white border-slate-300 text-slate-900 font-medium hover:border-slate-400 cursor-pointer"
                : "bg-slate-50 border-slate-200 text-slate-400 hover:border-slate-300 hover:bg-white cursor-pointer"
          }`}
      >
        <span className="flex items-center gap-1 min-w-0 truncate">
          {SelectedIcon && (
            <SelectedIcon className="w-2.5 h-2.5 text-slate-500 shrink-0" />
          )}
          <span className="truncate">
            {selectedOption ? selectedOption.label : placeholder}
          </span>
        </span>
        <ChevronDown
          className={`w-2.5 h-2.5 text-slate-400 shrink-0 transition-transform duration-200 ${
            isOpen ? "rotate-180 text-slate-900" : ""
          }`}
        />
      </button>

      {isOpen && (
        <div
          role="listbox"
          aria-labelledby={id}
          className={`absolute left-0 right-0 bg-white border border-slate-200 rounded shadow-lg z-40 p-0.5 space-y-0.5 max-h-28 overflow-y-auto ${
            openDirection === "up" ? "bottom-full mb-0.5" : "top-full mt-0.5"
          }`}
        >
          {options.map((option) => {
            const Icon = option.icon;
            const isSelected = option.value === value || option.value === highlightedValue;
            const isTarget = targetOptionValue !== undefined && option.value === targetOptionValue;
            return (
              <button
                key={option.value || "__empty__"}
                ref={isTarget ? targetOptionRef : undefined}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  onChange(option.value);
                  setInternalOpen(false);
                }}
                className={`w-full flex items-center justify-between px-1.5 py-0.5 rounded text-[9px] sm:text-[10px] text-left transition-colors cursor-pointer ${
                  isSelected
                    ? "bg-slate-900 text-white font-semibold"
                    : "text-slate-700 hover:bg-slate-50 hover:text-slate-900"
                  }`}
              >
                <span className="flex items-center gap-1 min-w-0 truncate">
                  {Icon && (
                    <Icon
                      className={`w-2.5 h-2.5 shrink-0 ${
                        isSelected ? "text-white" : "text-slate-400"
                      }`}
                    />
                  )}
                  <span className="truncate">{option.label}</span>
                </span>
                {isSelected && <Check className="w-2.5 h-2.5 text-white shrink-0" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

interface SegmentedOption<T extends string> {
  value: T;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface WyrefySegmentedControlProps<T extends string> {
  id: string;
  label: string;
  required?: boolean;
  value: T;
  options: [SegmentedOption<T>, SegmentedOption<T>];
  onChange: (value: T) => void;
  disabled?: boolean;
  optionRefs?: Partial<Record<T, React.RefObject<HTMLButtonElement | null>>>;
}

function WyrefySegmentedControl<T extends string>({
  id,
  label,
  required = false,
  value,
  options,
  onChange,
  disabled = false,
  optionRefs,
}: WyrefySegmentedControlProps<T>) {
  return (
    <div>
      <span
        id={id}
        className="text-[8px] sm:text-[9px] font-semibold text-slate-700 block mb-0.5"
      >
        {label}{" "}
        {required && (
          <span className="text-rose-500" aria-hidden="true">
            *
          </span>
        )}
      </span>
      <div
        role="radiogroup"
        aria-labelledby={id}
        className="grid grid-cols-2 gap-0.5 p-0.5 rounded bg-slate-100/90 border border-slate-200/80"
      >
        {options.map((option) => {
          const Icon = option.icon;
          const isSelected = value === option.value;
          return (
            <button
              key={option.value}
              ref={optionRefs?.[option.value]}
              type="button"
              role="radio"
              aria-checked={isSelected}
              disabled={disabled}
              onClick={() => !disabled && onChange(option.value)}
              className={`flex items-center justify-center gap-1 px-1.5 py-0.5 rounded-xs text-[9px] sm:text-[10px] transition-all duration-150 outline-none ${
                disabled
                  ? "text-slate-400 cursor-not-allowed"
                  : isSelected
                    ? "bg-white text-slate-900 font-semibold shadow-2xs border border-slate-200/90 cursor-pointer"
                    : "text-slate-500 hover:text-slate-800 hover:bg-white/50 font-medium cursor-pointer"
                }`}
            >
              <Icon
                className={`w-2.5 h-2.5 shrink-0 ${
                  isSelected ? "text-slate-900" : "text-slate-400"
                }`}
              />
              <span className="truncate">{option.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

const INITIAL_FORM_STATE: SandboxFormData = {
  projectName: "",
  projectDescription: "",
  projectType: "",
  projectVisibility: "Private",
  environmentName: "",
  environmentType: "Development",
  cpuAllocation: "",
  memoryRam: "",
  storageAllocation: "",
  networkAccess: "Restricted",
  autoStop: "",
};

export function CloudSandboxCreationUI({
  isActive = true,
  onUrlChange,
  onComplete,
  onCancel,
  onCreateSandbox,
}: CloudSandboxCreationUIProps) {
  const [formData, setFormData] = useState<SandboxFormData>(INITIAL_FORM_STATE);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [createdSandbox, setCreatedSandbox] = useState<SandboxFormData | null>(null);

  // Auto-play state machine
  const [step, setStep] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [activeField, setActiveField] = useState<string | null>(null);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [highlightedDropdownVal, setHighlightedDropdownVal] = useState<string | null>(null);

  // Realistic cursor state
  const [cursorPos, setCursorPos] = useState({ x: 32, y: 24 });
  const [isClicking, setIsClicking] = useState(false);

  // Refs for precision cursor tracking & smooth scrolling
  const containerRef = useRef<HTMLDivElement>(null);
  const formBodyRef = useRef<HTMLDivElement>(null);
  const projectNameRef = useRef<HTMLInputElement>(null);
  const projectDescRef = useRef<HTMLTextAreaElement>(null);
  const projectTypeRef = useRef<HTMLButtonElement>(null);
  const projectTypeOptionRef = useRef<HTMLButtonElement>(null);
  const visibilitySharedRef = useRef<HTMLButtonElement>(null);
  const envNameRef = useRef<HTMLInputElement>(null);
  const envTypeTestingRef = useRef<HTMLButtonElement>(null);
  const envTypeDevRef = useRef<HTMLButtonElement>(null);
  const cpuRef = useRef<HTMLButtonElement>(null);
  const cpuOptionRef = useRef<HTMLButtonElement>(null);
  const ramRef = useRef<HTMLButtonElement>(null);
  const ramOptionRef = useRef<HTMLButtonElement>(null);
  const storageRef = useRef<HTMLButtonElement>(null);
  const storageOptionRef = useRef<HTMLButtonElement>(null);
  const networkEnabledRef = useRef<HTMLButtonElement>(null);
  const autoStopRef = useRef<HTMLButtonElement>(null);
  const autoStopOptionRef = useRef<HTMLButtonElement>(null);
  const createBtnRef = useRef<HTMLButtonElement>(null);

  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const clearTimer = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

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

  const scrollTargetIntoView = useCallback((targetEl: HTMLElement | null) => {
    const container = formBodyRef.current;
    if (!targetEl || !container) return;

    const containerRect = container.getBoundingClientRect();
    const targetRect = targetEl.getBoundingClientRect();
    const relativeTop = targetRect.top - containerRect.top + container.scrollTop;
    const centeredTop = relativeTop - container.clientHeight / 2 + targetRect.height / 2;

    container.scrollTo({
      top: Math.max(0, centeredTop),
      behavior: "smooth",
    });
  }, []);

  const triggerClick = useCallback((onDone: () => void, delayMs = 200) => {
    setIsClicking(true);
    setTimeout(() => {
      setIsClicking(false);
      onDone();
    }, delayMs);
  }, []);

  const restartWorkflow = useCallback(() => {
    clearTimer();
    setStep(0);
    setFormData(INITIAL_FORM_STATE);
    setIsSubmitting(false);
    setCreatedSandbox(null);
    setActiveField(null);
    setOpenDropdown(null);
    setHighlightedDropdownVal(null);
    setCursorPos({ x: 32, y: 24 });
    setIsClicking(false);
    if (formBodyRef.current) {
      formBodyRef.current.scrollTo({ top: 0, behavior: "auto" });
    }
  }, [clearTimer]);

  // Update browser address bar URL
  useEffect(() => {
    if (!isActive) return;
    onUrlChange?.(
      createdSandbox ? "wyrefy.app/cloudsandbox/ready" : "wyrefy.app/cloudsandbox/new"
    );
  }, [isActive, createdSandbox, onUrlChange]);

  // Automated walkthrough timeline matching other Wyrefy UI elements
  useEffect(() => {
    if (!isActive) {
      const resetId = setTimeout(() => restartWorkflow(), 0);
      return () => clearTimeout(resetId);
    }
    if (isPaused) return;

    clearTimer();

    // STEP 0: Initial clean state
    if (step === 0) {
      if (formBodyRef.current) {
        formBodyRef.current.scrollTo({ top: 0, behavior: "auto" });
      }
      timeoutRef.current = setTimeout(() => {
        setCursorPos({ x: 32, y: 24 });
        setStep(1);
      }, 850);
    }

    // STEP 1: Move to Project Name & click
    else if (step === 1) {
      scrollTargetIntoView(projectNameRef.current);
      timeoutRef.current = setTimeout(() => {
        moveToElement(projectNameRef.current, { x: 45, y: 42 });
        timeoutRef.current = setTimeout(() => {
          triggerClick(() => {
            setActiveField("projectName");
            setStep(2);
          });
        }, 420);
      }, 120);
    }

    // STEP 2: Type Project Name
    else if (step === 2) {
      let idx = 0;
      const interval = setInterval(() => {
        idx++;
        setFormData((prev) => ({
          ...prev,
          projectName: TARGET_PROJECT_NAME.slice(0, idx),
        }));
        if (idx >= TARGET_PROJECT_NAME.length) {
          clearInterval(interval);
          timeoutRef.current = setTimeout(() => setStep(3), 260);
        }
      }, 42);
      return () => clearInterval(interval);
    }

    // STEP 3: Move to Project Description & click
    else if (step === 3) {
      scrollTargetIntoView(projectDescRef.current);
      timeoutRef.current = setTimeout(() => {
        moveToElement(projectDescRef.current, { x: 45, y: 58 });
        timeoutRef.current = setTimeout(() => {
          triggerClick(() => {
            setActiveField("projectDescription");
            setStep(4);
          });
        }, 380);
      }, 150);
    }

    // STEP 4: Type Project Description
    else if (step === 4) {
      let idx = 0;
      const interval = setInterval(() => {
        idx++;
        setFormData((prev) => ({
          ...prev,
          projectDescription: TARGET_PROJECT_DESC.slice(0, idx),
        }));
        if (idx >= TARGET_PROJECT_DESC.length) {
          clearInterval(interval);
          timeoutRef.current = setTimeout(() => {
            setActiveField(null);
            setStep(5);
          }, 260);
        }
      }, 28);
      return () => clearInterval(interval);
    }

    // STEP 5: Open Project Type dropdown
    else if (step === 5) {
      scrollTargetIntoView(projectTypeRef.current);
      timeoutRef.current = setTimeout(() => {
        moveToElement(projectTypeRef.current, { x: 32, y: 70 });
        timeoutRef.current = setTimeout(() => {
          triggerClick(() => {
            setOpenDropdown("projectType");
            setStep(6);
          });
        }, 380);
      }, 180);
    }

    // STEP 6: Select Web Application
    else if (step === 6) {
      timeoutRef.current = setTimeout(() => {
        setHighlightedDropdownVal(TARGET_PROJECT_TYPE);
        moveToElement(projectTypeOptionRef.current, { x: 32, y: 78 });
        timeoutRef.current = setTimeout(() => {
          triggerClick(() => {
            setFormData((prev) => ({ ...prev, projectType: TARGET_PROJECT_TYPE }));
            setOpenDropdown(null);
            setHighlightedDropdownVal(null);
            setStep(7);
          });
        }, 420);
      }, 120);
    }

    // STEP 7: Select Project Visibility -> Shared
    else if (step === 7) {
      moveToElement(visibilitySharedRef.current, { x: 76, y: 70 });
      timeoutRef.current = setTimeout(() => {
        triggerClick(() => {
          setFormData((prev) => ({ ...prev, projectVisibility: "Shared" }));
          setStep(8);
        });
      }, 420);
    }

    // STEP 8: Scroll to Section 2 & click Environment Name
    else if (step === 8) {
      scrollTargetIntoView(envNameRef.current);
      timeoutRef.current = setTimeout(() => {
        moveToElement(envNameRef.current, { x: 32, y: 45 });
        timeoutRef.current = setTimeout(() => {
          triggerClick(() => {
            setActiveField("environmentName");
            setStep(9);
          });
        }, 420);
      }, 260);
    }

    // STEP 9: Type Environment Name
    else if (step === 9) {
      let idx = 0;
      const interval = setInterval(() => {
        idx++;
        setFormData((prev) => ({
          ...prev,
          environmentName: TARGET_ENV_NAME.slice(0, idx),
        }));
        if (idx >= TARGET_ENV_NAME.length) {
          clearInterval(interval);
          timeoutRef.current = setTimeout(() => {
            setActiveField(null);
            setStep(10);
          }, 260);
        }
      }, 45);
      return () => clearInterval(interval);
    }

    // STEP 10: Toggle Environment Type (Development -> Testing -> Development)
    else if (step === 10) {
      moveToElement(envTypeTestingRef.current, { x: 76, y: 45 });
      timeoutRef.current = setTimeout(() => {
        triggerClick(() => {
          setFormData((prev) => ({ ...prev, environmentType: "Testing" }));
          timeoutRef.current = setTimeout(() => {
            moveToElement(envTypeDevRef.current, { x: 60, y: 45 });
            timeoutRef.current = setTimeout(() => {
              triggerClick(() => {
                setFormData((prev) => ({ ...prev, environmentType: "Development" }));
                setStep(11);
              });
            }, 340);
          }, 260);
        });
      }, 380);
    }

    // STEP 11: Open CPU Allocation dropdown & select 4 vCPU
    else if (step === 11) {
      scrollTargetIntoView(cpuRef.current);
      timeoutRef.current = setTimeout(() => {
        moveToElement(cpuRef.current, { x: 24, y: 60 });
        timeoutRef.current = setTimeout(() => {
          triggerClick(() => {
            setOpenDropdown("cpuAllocation");
            timeoutRef.current = setTimeout(() => {
              setHighlightedDropdownVal(TARGET_CPU);
              moveToElement(cpuOptionRef.current, { x: 24, y: 70 });
              timeoutRef.current = setTimeout(() => {
                triggerClick(() => {
                  setFormData((prev) => ({ ...prev, cpuAllocation: TARGET_CPU }));
                  setOpenDropdown(null);
                  setHighlightedDropdownVal(null);
                  setStep(12);
                });
              }, 380);
            }, 120);
          });
        }, 360);
      }, 160);
    }

    // STEP 12: Open Memory (RAM) dropdown & select 8 GB
    else if (step === 12) {
      moveToElement(ramRef.current, { x: 50, y: 60 });
      timeoutRef.current = setTimeout(() => {
        triggerClick(() => {
          setOpenDropdown("memoryRam");
          timeoutRef.current = setTimeout(() => {
            setHighlightedDropdownVal(TARGET_RAM);
            moveToElement(ramOptionRef.current, { x: 50, y: 70 });
            timeoutRef.current = setTimeout(() => {
              triggerClick(() => {
                setFormData((prev) => ({ ...prev, memoryRam: TARGET_RAM }));
                setOpenDropdown(null);
                setHighlightedDropdownVal(null);
                setStep(13);
              });
            }, 380);
          }, 120);
        });
      }, 340);
    }

    // STEP 13: Open Storage Allocation dropdown & select 50 GB SSD
    else if (step === 13) {
      moveToElement(storageRef.current, { x: 76, y: 60 });
      timeoutRef.current = setTimeout(() => {
        triggerClick(() => {
          setOpenDropdown("storageAllocation");
          timeoutRef.current = setTimeout(() => {
            setHighlightedDropdownVal(TARGET_STORAGE);
            moveToElement(storageOptionRef.current, { x: 76, y: 70 });
            timeoutRef.current = setTimeout(() => {
              triggerClick(() => {
                setFormData((prev) => ({ ...prev, storageAllocation: TARGET_STORAGE }));
                setOpenDropdown(null);
                setHighlightedDropdownVal(null);
                setStep(14);
              });
            }, 380);
          }, 120);
        });
      }, 340);
    }

    // STEP 14: Scroll to bottom, select Network Access -> Enabled
    else if (step === 14) {
      scrollTargetIntoView(networkEnabledRef.current);
      timeoutRef.current = setTimeout(() => {
        moveToElement(networkEnabledRef.current, { x: 40, y: 72 });
        timeoutRef.current = setTimeout(() => {
          triggerClick(() => {
            setFormData((prev) => ({ ...prev, networkAccess: "Enabled" }));
            setStep(15);
          });
        }, 380);
      }, 220);
    }

    // STEP 15: Open Auto Stop dropdown & select 1 hour
    else if (step === 15) {
      moveToElement(autoStopRef.current, { x: 70, y: 72 });
      timeoutRef.current = setTimeout(() => {
        triggerClick(() => {
          setOpenDropdown("autoStop");
          timeoutRef.current = setTimeout(() => {
            setHighlightedDropdownVal(TARGET_AUTO_STOP);
            moveToElement(autoStopOptionRef.current, { x: 70, y: 80 });
            timeoutRef.current = setTimeout(() => {
              triggerClick(() => {
                setFormData((prev) => ({ ...prev, autoStop: TARGET_AUTO_STOP }));
                setOpenDropdown(null);
                setHighlightedDropdownVal(null);
                setStep(16);
              });
            }, 380);
          }, 120);
        });
      }, 340);
    }

    // STEP 16: Move to Create Sandbox button & click
    else if (step === 16) {
      moveToElement(createBtnRef.current, { x: 78, y: 88 });
      timeoutRef.current = setTimeout(() => {
        triggerClick(() => {
          setIsSubmitting(true);
          timeoutRef.current = setTimeout(() => {
            setIsSubmitting(false);
            setCreatedSandbox({
              projectName: TARGET_PROJECT_NAME,
              projectDescription: TARGET_PROJECT_DESC,
              projectType: TARGET_PROJECT_TYPE,
              projectVisibility: "Shared",
              environmentName: TARGET_ENV_NAME,
              environmentType: "Development",
              cpuAllocation: TARGET_CPU,
              memoryRam: TARGET_RAM,
              storageAllocation: TARGET_STORAGE,
              networkAccess: "Enabled",
              autoStop: TARGET_AUTO_STOP,
            });
            setCursorPos({ x: 30, y: 40 });
            setStep(17);
          }, 750);
        });
      }, 500);
    }

    // STEP 17: Success state -> complete or loop
    else if (step === 17) {
      timeoutRef.current = setTimeout(() => {
        if (onComplete) {
          onComplete();
        } else {
          restartWorkflow();
        }
      }, 2800);
    }

    return () => clearTimer();
  }, [
    step,
    isActive,
    isPaused,
    clearTimer,
    restartWorkflow,
    moveToElement,
    scrollTargetIntoView,
    triggerClick,
    onComplete,
  ]);

  const isFormValid =
    formData.projectName.trim().length > 0 &&
    formData.projectType.trim().length > 0 &&
    formData.environmentName.trim().length > 0 &&
    formData.cpuAllocation.trim().length > 0 &&
    formData.memoryRam.trim().length > 0 &&
    formData.storageAllocation.trim().length > 0;

  const handleReset = () => {
    setIsPaused(true);
    clearTimer();
    setFormData(INITIAL_FORM_STATE);
    setCreatedSandbox(null);
    setIsSubmitting(false);
    setActiveField(null);
    setOpenDropdown(null);
    onCancel?.();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid || isSubmitting) return;

    setIsPaused(true);
    clearTimer();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setCreatedSandbox(formData);
      onCreateSandbox?.(formData);
      onComplete?.();
    }, 600);
  };

  const inputBaseClass = (value: string, fieldKey: string) =>
    `w-full px-1.5 py-0.5 text-[9px] sm:text-[10px] rounded border outline-none transition-all duration-150 select-text ${
      activeField === fieldKey
        ? "bg-white border-slate-900 ring-1 ring-slate-900/10 text-slate-900 shadow-2xs"
        : value.trim().length > 0
        ? "bg-white border-slate-300 text-slate-900"
        : "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400"
    } focus:bg-white focus:border-slate-900 focus:ring-1 focus:ring-slate-900/10 focus:shadow-2xs disabled:bg-slate-100 disabled:text-slate-400 disabled:cursor-not-allowed`;

  return (
    <div
      ref={containerRef}
      onPointerDown={() => setIsPaused(true)}
      className="relative w-full h-full flex flex-col bg-slate-50/50 text-slate-800 overflow-hidden font-sans min-h-0"
    >
      {/* ── Realistic Mouse Cursor (auto-play) ── */}
      {!isPaused && (
        <div
          className="absolute pointer-events-none z-50 transition-all duration-500 ease-out"
          style={{
            left: `${cursorPos.x}%`,
            top: `${cursorPos.y}%`,
          }}
        >
          {isClicking && (
            <span className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-slate-900/25 animate-ping pointer-events-none" />
          )}
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={`filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.35)] transition-transform duration-100 ${isClicking ? "scale-85 translate-y-0.5" : "scale-100"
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
      )}

      {/* ── Wyrefy Top Navigation Bar ── */}
      <header className="w-full bg-white border-b border-slate-200/90 px-2.5 sm:px-3 py-1 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-1 sm:gap-1.5 min-w-0">
          <BrandLogo className="w-3.5 h-3.5 text-slate-900 shrink-0" />
          <span className="text-slate-300 text-[10px]">/</span>
          <span className="text-[9px] sm:text-[10px] font-medium text-slate-500 truncate">
            Cloud Sandbox
          </span>
          <span className="text-slate-300 text-[10px]">/</span>
          <span className="text-[9px] sm:text-[10px] font-semibold text-slate-900 tracking-tight truncate">
            New Sandbox
          </span>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 text-[9px] sm:text-[10px] text-slate-500 shrink-0">
          <span className="font-medium text-slate-600 hidden xs:inline">
            user@wyrefy.com
          </span>
          <span className="w-1 h-1 rounded-full bg-slate-300 hidden xs:inline" />
          <button
            type="button"
            className="text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
          >
            Sign out
          </button>
        </div>
      </header>

      {/* ── Workspace Body: Left Sidebar + Centered Form ── */}
      <div className="flex-1 flex min-h-0 overflow-hidden">
        {/* Left Sidebar */}
        <aside className="hidden sm:flex w-28 md:w-36 shrink-0 bg-white border-r border-slate-200/80 flex-col justify-between p-1.5 select-none">
          <div className="space-y-1.5 min-h-0 overflow-y-auto">
            {/* Primary Actions */}
            <div className="space-y-0.5">
              <button
                type="button"
                onClick={handleReset}
                className="w-full flex items-center gap-1 px-1.5 py-0.5 rounded text-[9px] font-medium text-slate-700 hover:bg-slate-100/80 hover:text-slate-900 transition-colors cursor-pointer"
              >
                <SquarePen className="w-2.5 h-2.5 text-slate-500 shrink-0" />
                <span className="truncate">New thread</span>
              </button>
              <button
                type="button"
                className="w-full flex items-center gap-1 px-1.5 py-0.5 rounded text-[9px] font-medium text-slate-700 hover:bg-slate-100/80 hover:text-slate-900 transition-colors cursor-pointer"
              >
                <Archive className="w-2.5 h-2.5 text-slate-500 shrink-0" />
                <span className="truncate">Archive</span>
              </button>
            </div>

            {/* Search Threads */}
            <div className="flex items-center gap-1 px-1.5 py-0.5 rounded bg-slate-100/80 border border-slate-200/60 text-slate-400">
              <Search className="w-2.5 h-2.5 shrink-0" />
              <span className="text-[8px] sm:text-[9px] truncate">Search threads</span>
            </div>

            {/* Standalone Section */}
            <div className="space-y-0.5">
              <div className="px-1.5 text-[8px] font-medium text-slate-400">
                Standalone
              </div>
              <div className="flex items-center justify-between gap-1 px-1.5 py-0.5 rounded bg-slate-200/60 text-slate-900">
                <div className="flex items-center gap-1 min-w-0">
                  <MessageSquare className="w-2.5 h-2.5 text-slate-600 shrink-0" />
                  <span className="text-[9px] font-semibold truncate">New thread</span>
                </div>
                <span className="text-[7px] text-slate-400 shrink-0">now</span>
              </div>
            </div>

            {/* Projects Section */}
            <div className="space-y-0.5">
              <div className="px-1.5 flex items-center justify-between text-[8px] font-medium text-slate-400">
                <span>Projects</span>
                <FolderPlus className="w-2.5 h-2.5 text-slate-400" />
              </div>
              {createdSandbox && (
                <div className="flex items-center gap-1 px-1.5 py-0.5 rounded bg-emerald-50/70 border border-emerald-200/60 text-emerald-900">
                  <span className="w-1 h-1 rounded-full bg-emerald-500 shrink-0" />
                  <span className="text-[8px] font-medium truncate">
                    {createdSandbox.projectName}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Bottom Settings & User */}
          <div className="pt-1.5 border-t border-slate-100 space-y-0.5">
            <button
              type="button"
              className="w-full flex items-center gap-1 px-1.5 py-0.5 rounded text-[9px] font-medium text-slate-700 hover:bg-slate-100/80 hover:text-slate-900 transition-colors cursor-pointer"
            >
              <Settings className="w-2.5 h-2.5 text-slate-500 shrink-0" />
              <span className="truncate">Settings</span>
            </button>
            <div className="px-1.5 text-[7px] sm:text-[8px] text-slate-400 truncate leading-tight">
              user@wyrefy.com
            </div>
          </div>
        </aside>

        {/* ── Centered Form Container ── */}
        <main className="flex-1 w-full max-w-[440px] mx-auto p-1 sm:p-1.5 flex flex-col min-h-0 overflow-hidden">
        {createdSandbox ? (
          <div className="w-full bg-white rounded-xl border border-slate-200/90 shadow-sm p-3 sm:p-4 my-auto space-y-2.5">
            <div className="flex items-start gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              </div>
              <div className="min-w-0">
                <h2 className="text-[11px] sm:text-xs font-bold text-slate-900 leading-tight">
                  Cloud Sandbox Created
                </h2>
                <p className="text-[9px] sm:text-[10px] text-slate-500 mt-0.5">
                  <strong className="font-semibold text-slate-800">
                    {createdSandbox.projectName}
                  </strong>{" "}
                  ({createdSandbox.environmentName}) is provisioned and ready.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2 rounded-lg bg-slate-50 border border-slate-200/80 text-[9px] sm:text-[10px]">
              <div>
                <span className="text-slate-400 block">Visibility</span>
                <span className="font-semibold text-slate-800">
                  {createdSandbox.projectVisibility}
                </span>
              </div>
              <div>
                <span className="text-slate-400 block">Environment</span>
                <span className="font-semibold text-slate-800">
                  {createdSandbox.environmentType}
                </span>
              </div>
              <div>
                <span className="text-slate-400 block">Compute</span>
                <span className="font-semibold text-slate-800">
                  {createdSandbox.cpuAllocation} · {createdSandbox.memoryRam}
                </span>
              </div>
              <div>
                <span className="text-slate-400 block">Storage</span>
                <span className="font-semibold text-slate-800">
                  {createdSandbox.storageAllocation}
                </span>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={handleReset}
                className="px-2.5 py-1 rounded-md text-[10px] sm:text-[11px] font-semibold bg-slate-900 hover:bg-black text-white transition-colors cursor-pointer"
              >
                Create Another Sandbox
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="w-full flex-1 bg-white rounded-xl border border-slate-200/90 shadow-sm flex flex-col min-h-0 overflow-hidden"
          >
            {/* Form Header */}
            <div className="px-2.5 py-1 sm:py-1.5 border-b border-slate-100 shrink-0">
              <h1 className="text-[10px] sm:text-[11px] font-bold text-slate-900 leading-tight">
                Create Cloud Sandbox
              </h1>
              <p className="text-[8px] sm:text-[9px] text-slate-400">
                Configure your project details and isolated environment resources
              </p>
            </div>

            {/* Scrollable Form Body */}
            <div
              ref={formBodyRef}
              className="flex-1 overflow-y-auto px-2.5 py-1.5 sm:py-2 space-y-1.5 sm:space-y-2 min-h-0"
            >
              {/* ══════════════════════════════════════════════════════
                  SECTION 1: PROJECT INFORMATION
                 ══════════════════════════════════════════════════════ */}
              <section aria-labelledby="section-project-info" className="space-y-1 sm:space-y-1.5">
                <div className="flex items-center gap-1 pb-0.5 border-b border-slate-100">
                  <FolderPlus className="w-2.5 h-2.5 text-slate-700 shrink-0" />
                  <h2
                    id="section-project-info"
                    className="text-[9px] sm:text-[10px] font-bold text-slate-900 tracking-tight"
                  >
                    Project Information
                  </h2>
                </div>

                {/* 1. Project Name (Required) */}
                <div>
                  <label
                    htmlFor="sandbox-project-name"
                    className="text-[8px] sm:text-[9px] font-semibold text-slate-700 block mb-0.5"
                  >
                    Project Name{" "}
                    <span className="text-rose-500" aria-hidden="true">
                      *
                    </span>
                  </label>
                  <div className="relative">
                    <input
                      ref={projectNameRef}
                      id="sandbox-project-name"
                      type="text"
                      required
                      disabled={isSubmitting}
                      placeholder="e.g. E-commerce Website"
                      value={formData.projectName}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, projectName: e.target.value }))
                      }
                      className={inputBaseClass(formData.projectName, "projectName")}
                    />
                    {step === 2 && !isPaused && (
                      <span className="absolute right-1.5 top-1/2 -translate-y-1/2 w-1 h-2.5 bg-slate-900 animate-pulse" />
                    )}
                  </div>
                </div>

                {/* 2. Project Description (Optional) */}
                <div>
                  <label
                    htmlFor="sandbox-project-description"
                    className="text-[8px] sm:text-[9px] font-semibold text-slate-700 block mb-0.5"
                  >
                    Project Description{" "}
                    <span className="text-[7px] sm:text-[8px] font-normal text-slate-400">
                      (optional)
                    </span>
                  </label>
                  <div className="relative">
                    <textarea
                      ref={projectDescRef}
                      id="sandbox-project-description"
                      rows={1}
                      disabled={isSubmitting}
                      placeholder="Describe your project goals, stack, or sandbox purpose..."
                      value={formData.projectDescription}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          projectDescription: e.target.value,
                        }))
                      }
                      className={`${inputBaseClass(
                        formData.projectDescription,
                        "projectDescription"
                      )} resize-y min-h-[26px]`}
                    />
                    {step === 4 && !isPaused && (
                      <span className="absolute right-1.5 top-1.5 w-1 h-2.5 bg-slate-900 animate-pulse" />
                    )}
                  </div>
                </div>

                {/* 3. Project Type & 4. Project Visibility */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                  <WyrefyDropdown
                    id="sandbox-project-type"
                    label="Project Type"
                    required
                    placeholder="Select project type..."
                    value={formData.projectType}
                    options={PROJECT_TYPE_OPTIONS}
                    disabled={isSubmitting}
                    isOpenExternal={!isPaused ? openDropdown === "projectType" : undefined}
                    highlightedValue={highlightedDropdownVal}
                    triggerRef={projectTypeRef}
                    targetOptionValue={TARGET_PROJECT_TYPE}
                    targetOptionRef={projectTypeOptionRef}
                    onChange={(value) =>
                      setFormData((prev) => ({ ...prev, projectType: value }))
                    }
                  />

                  <WyrefySegmentedControl
                    id="sandbox-project-visibility"
                    label="Project Visibility"
                    required
                    value={formData.projectVisibility}
                    disabled={isSubmitting}
                    optionRefs={{ Shared: visibilitySharedRef }}
                    options={[
                      { value: "Private", label: "Private", icon: Lock },
                      { value: "Shared", label: "Shared", icon: Users },
                    ]}
                    onChange={(value) =>
                      setFormData((prev) => ({ ...prev, projectVisibility: value }))
                    }
                  />
                </div>
              </section>

              {/* Subtle Visual Separation */}
              <div className="border-t border-slate-100" />

              {/* ══════════════════════════════════════════════════════
                  SECTION 2: ENVIRONMENT CONFIGURATION
                 ══════════════════════════════════════════════════════ */}
              <section aria-labelledby="section-env-config" className="space-y-1 sm:space-y-1.5">
                <div className="flex items-center gap-1 pb-0.5 border-b border-slate-100">
                  <Server className="w-2.5 h-2.5 text-slate-700 shrink-0" />
                  <h2
                    id="section-env-config"
                    className="text-[9px] sm:text-[10px] font-bold text-slate-900 tracking-tight"
                  >
                    Environment Configuration
                  </h2>
                </div>

                {/* 1. Environment Name & 2. Environment Type */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                  <div>
                    <label
                      htmlFor="sandbox-env-name"
                      className="text-[8px] sm:text-[9px] font-semibold text-slate-700 block mb-0.5"
                    >
                      Environment Name{" "}
                      <span className="text-rose-500" aria-hidden="true">
                        *
                      </span>
                    </label>
                    <div className="relative">
                      <input
                        ref={envNameRef}
                        id="sandbox-env-name"
                        type="text"
                        required
                        disabled={isSubmitting}
                        placeholder="e.g. dev-sandbox-01"
                        value={formData.environmentName}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            environmentName: e.target.value,
                          }))
                        }
                        className={inputBaseClass(formData.environmentName, "environmentName")}
                      />
                      {step === 9 && !isPaused && (
                        <span className="absolute right-1.5 top-1/2 -translate-y-1/2 w-1 h-2.5 bg-slate-900 animate-pulse" />
                      )}
                    </div>
                  </div>

                  <WyrefySegmentedControl
                    id="sandbox-env-type"
                    label="Environment Type"
                    required
                    value={formData.environmentType}
                    disabled={isSubmitting}
                    optionRefs={{
                      Development: envTypeDevRef,
                      Testing: envTypeTestingRef,
                    }}
                    options={[
                      { value: "Development", label: "Development", icon: Code2 },
                      { value: "Testing", label: "Testing", icon: FlaskConical },
                    ]}
                    onChange={(value) =>
                      setFormData((prev) => ({ ...prev, environmentType: value }))
                    }
                  />
                </div>

                {/* 3. CPU Allocation, 4. Memory (RAM), 5. Storage Allocation */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5">
                  <WyrefyDropdown
                    id="sandbox-cpu-allocation"
                    label="CPU Allocation"
                    required
                    placeholder="Select CPU..."
                    value={formData.cpuAllocation}
                    options={CPU_OPTIONS}
                    disabled={isSubmitting}
                    openDirection="up"
                    isOpenExternal={!isPaused ? openDropdown === "cpuAllocation" : undefined}
                    highlightedValue={highlightedDropdownVal}
                    triggerRef={cpuRef}
                    targetOptionValue={TARGET_CPU}
                    targetOptionRef={cpuOptionRef}
                    onChange={(value) =>
                      setFormData((prev) => ({ ...prev, cpuAllocation: value }))
                    }
                  />

                  <WyrefyDropdown
                    id="sandbox-memory-ram"
                    label="Memory (RAM)"
                    required
                    placeholder="Select RAM..."
                    value={formData.memoryRam}
                    options={MEMORY_OPTIONS}
                    disabled={isSubmitting}
                    openDirection="up"
                    isOpenExternal={!isPaused ? openDropdown === "memoryRam" : undefined}
                    highlightedValue={highlightedDropdownVal}
                    triggerRef={ramRef}
                    targetOptionValue={TARGET_RAM}
                    targetOptionRef={ramOptionRef}
                    onChange={(value) =>
                      setFormData((prev) => ({ ...prev, memoryRam: value }))
                    }
                  />

                  <WyrefyDropdown
                    id="sandbox-storage-allocation"
                    label="Storage Allocation"
                    required
                    placeholder="Select storage..."
                    value={formData.storageAllocation}
                    options={STORAGE_OPTIONS}
                    disabled={isSubmitting}
                    openDirection="up"
                    isOpenExternal={!isPaused ? openDropdown === "storageAllocation" : undefined}
                    highlightedValue={highlightedDropdownVal}
                    triggerRef={storageRef}
                    targetOptionValue={TARGET_STORAGE}
                    targetOptionRef={storageOptionRef}
                    onChange={(value) =>
                      setFormData((prev) => ({ ...prev, storageAllocation: value }))
                    }
                  />
                </div>

                {/* 6. Network Access & 7. Auto Stop */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                  <WyrefySegmentedControl
                    id="sandbox-network-access"
                    label="Network Access"
                    required
                    value={formData.networkAccess}
                    disabled={isSubmitting}
                    optionRefs={{ Enabled: networkEnabledRef }}
                    options={[
                      { value: "Restricted", label: "Restricted", icon: Shield },
                      { value: "Enabled", label: "Enabled", icon: Wifi },
                    ]}
                    onChange={(value) =>
                      setFormData((prev) => ({ ...prev, networkAccess: value }))
                    }
                  />

                  <WyrefyDropdown
                    id="sandbox-auto-stop"
                    label="Auto Stop"
                    required={false}
                    placeholder="Select idle timeout..."
                    value={formData.autoStop}
                    options={AUTO_STOP_OPTIONS}
                    disabled={isSubmitting}
                    openDirection="up"
                    isOpenExternal={!isPaused ? openDropdown === "autoStop" : undefined}
                    highlightedValue={highlightedDropdownVal}
                    triggerRef={autoStopRef}
                    targetOptionValue={TARGET_AUTO_STOP}
                    targetOptionRef={autoStopOptionRef}
                    onChange={(value) =>
                      setFormData((prev) => ({ ...prev, autoStop: value }))
                    }
                  />
                </div>
              </section>
            </div>

            {/* ── Footer Actions ── */}
            <div className="px-2.5 py-1 sm:py-1.5 border-t border-slate-100 bg-white flex items-center justify-between gap-2 shrink-0">
              <span className="text-[8px] text-slate-400 hidden sm:inline">
                <span className="text-rose-500">*</span> Required fields
              </span>

              <div className="flex items-center justify-end gap-1.5 ml-auto">
                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={handleReset}
                  className="px-2 py-0.5 text-[9px] sm:text-[10px] font-medium text-slate-500 hover:text-slate-800 rounded hover:bg-slate-50 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Cancel
                </button>

                <button
                  ref={createBtnRef}
                  type="submit"
                  disabled={!isFormValid || isSubmitting}
                  className={`flex items-center gap-1 px-2.5 py-0.5 rounded text-[9px] sm:text-[10px] font-semibold transition-all duration-150 shadow-2xs ${
                    step === 16 && !isPaused
                      ? "bg-black text-white scale-102 ring-2 ring-slate-400/50 shadow-sm"
                      : isFormValid && !isSubmitting
                        ? "bg-slate-900 hover:bg-black text-white cursor-pointer"
                        : "bg-slate-200 text-slate-400 cursor-not-allowed"
                    }`}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-2.5 h-2.5 animate-spin" />
                      <span>Creating Sandbox...</span>
                    </>
                  ) : (
                    <span>Create Sandbox</span>
                  )}
                </button>
              </div>
            </div>
          </form>
        )}
        </main>
      </div>
    </div>
  );
}
