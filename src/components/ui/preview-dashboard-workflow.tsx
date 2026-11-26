"use client";

import React, { useEffect, useState, useRef, useCallback } from "react";
import {
  PanelLeft,
  PanelRight,
  FileText,
  GitBranch,
  Terminal,
  SquarePen,
  Archive,
  Search,
  FolderPlus,
  Settings,
  LayoutGrid,
  Eye,
  MessageSquare,
  Laptop,
  Tablet,
  Smartphone,
  RefreshCw,
  MonitorPlay,
  ShoppingBag,
  ShoppingCart,
  Headphones,
  Watch,
  Camera,
  Check,
  Plus,
} from "lucide-react";
import { WyrefyMark } from "@/src/components/ui/ai-development-workflow";

interface PreviewDashboardWorkflowProps {
  isActive?: boolean;
  onUrlChange?: (url: string) => void;
  onComplete?: () => void;
}

type Category = "All" | "Audio" | "Gear";
type ViewportMode = "desktop" | "tablet" | "mobile";

interface ProductItem {
  id: string;
  name: string;
  category: "Audio" | "Gear";
  price: string;
  badge: string;
  accent: string;
  icon: "headphones" | "watch" | "camera";
}

const PRODUCTS: ProductItem[] = [
  {
    id: "studio-pods",
    name: "Studio ANC",
    category: "Audio",
    price: "$189",
    badge: "New",
    accent: "bg-sky-50 text-sky-600 border-sky-100",
    icon: "headphones",
  },
  {
    id: "chrono-watch",
    name: "Pulse Watch",
    category: "Gear",
    price: "$249",
    badge: "Top",
    accent: "bg-indigo-50 text-indigo-600 border-indigo-100",
    icon: "watch",
  },
  {
    id: "lens-cam",
    name: "Pocket Cam",
    category: "Gear",
    price: "$320",
    badge: "Pro",
    accent: "bg-emerald-50 text-emerald-600 border-emerald-100",
    icon: "camera",
  },
];

function ProductIcon({ type }: { type: ProductItem["icon"] }) {
  if (type === "headphones") return <Headphones className="w-4 h-4" />;
  if (type === "watch") return <Watch className="w-4 h-4" />;
  return <Camera className="w-4 h-4" />;
}

export function PreviewDashboardWorkflow({
  isActive = true,
  onUrlChange,
  onComplete,
}: PreviewDashboardWorkflowProps) {
  const [step, setStep] = useState(0);
  const [category, setCategory] = useState<Category>("All");
  const [viewport, setViewport] = useState<ViewportMode>("desktop");
  const [cartIds, setCartIds] = useState<string[]>(["chrono-watch"]);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Realistic cursor state
  const [cursorPos, setCursorPos] = useState({ x: 52, y: 50 });
  const [isClicking, setIsClicking] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const catAllRef = useRef<HTMLButtonElement>(null);
  const catAudioRef = useRef<HTMLButtonElement>(null);
  const catGearRef = useRef<HTMLButtonElement>(null);
  const addFirstProductRef = useRef<HTMLButtonElement>(null);
  const tabletBtnRef = useRef<HTMLButtonElement>(null);
  const mobileBtnRef = useRef<HTMLButtonElement>(null);
  const desktopBtnRef = useRef<HTMLButtonElement>(null);
  const refreshBtnRef = useRef<HTMLButtonElement>(null);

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
    setCategory("All");
    setViewport("desktop");
    setCartIds(["chrono-watch"]);
    setIsRefreshing(false);
    setCursorPos({ x: 52, y: 50 });
    setIsClicking(false);
  }, [clearTimer]);

  // Update browser address bar URL
  useEffect(() => {
    if (!isActive) return;
    onUrlChange?.(`preview-94a.wyrefy.app/store?cat=${category.toLowerCase()}&view=${viewport}`);
  }, [isActive, category, viewport, onUrlChange]);

  // Automated pointer walkthrough
  useEffect(() => {
    if (!isActive) {
      const resetId = setTimeout(() => restartWorkflow(), 0);
      return () => clearTimeout(resetId);
    }

    clearTimer();

    if (step === 0) {
      timeoutRef.current = setTimeout(() => {
        setStep(1);
      }, 900);
    } else if (step === 1) {
      moveToElement(catAudioRef.current, { x: 68, y: 40 });
      timeoutRef.current = setTimeout(() => {
        triggerClick(() => {
          setCategory("Audio");
          setStep(2);
        });
      }, 650);
    } else if (step === 2) {
      timeoutRef.current = setTimeout(() => {
        moveToElement(addFirstProductRef.current, { x: 55, y: 76 });
        timeoutRef.current = setTimeout(() => {
          triggerClick(() => {
            setCartIds((prev) =>
              prev.includes("studio-pods") ? prev : [...prev, "studio-pods"]
            );
            setStep(3);
          });
        }, 650);
      }, 750);
    } else if (step === 3) {
      timeoutRef.current = setTimeout(() => {
        moveToElement(catAllRef.current, { x: 60, y: 40 });
        timeoutRef.current = setTimeout(() => {
          triggerClick(() => {
            setCategory("All");
            setStep(4);
          });
        }, 650);
      }, 850);
    } else if (step === 4) {
      timeoutRef.current = setTimeout(() => {
        moveToElement(tabletBtnRef.current, { x: 35, y: 17 });
        timeoutRef.current = setTimeout(() => {
          triggerClick(() => {
            setViewport("tablet");
            setStep(5);
          });
        }, 650);
      }, 850);
    } else if (step === 5) {
      timeoutRef.current = setTimeout(() => {
        moveToElement(mobileBtnRef.current, { x: 38, y: 17 });
        timeoutRef.current = setTimeout(() => {
          triggerClick(() => {
            setViewport("mobile");
            setStep(6);
          });
        }, 650);
      }, 950);
    } else if (step === 6) {
      timeoutRef.current = setTimeout(() => {
        moveToElement(desktopBtnRef.current, { x: 32, y: 17 });
        timeoutRef.current = setTimeout(() => {
          triggerClick(() => {
            setViewport("desktop");
            setStep(7);
          });
        }, 650);
      }, 950);
    } else if (step === 7) {
      timeoutRef.current = setTimeout(() => {
        moveToElement(refreshBtnRef.current, { x: 94, y: 17 });
        timeoutRef.current = setTimeout(() => {
          triggerClick(() => {
            setIsRefreshing(true);
            setCartIds(["chrono-watch"]);
            setTimeout(() => {
              setIsRefreshing(false);
              setStep(8);
            }, 450);
          });
        }, 600);
      }, 750);
    } else if (step === 8) {
      setCursorPos({ x: 58, y: 55 });
      timeoutRef.current = setTimeout(() => {
        if (onComplete) {
          onComplete();
        } else {
          restartWorkflow();
        }
      }, 1700);
    }

    return () => clearTimer();
  }, [step, isActive, clearTimer, restartWorkflow, moveToElement, triggerClick, onComplete]);

  const visibleProducts =
    category === "All"
      ? PRODUCTS
      : PRODUCTS.filter((product) => product.category === category);

  const toggleCartItem = (id: string) => {
    setCartIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full flex flex-col bg-white overflow-hidden select-none font-sans text-slate-800"
    >
      {/* ── Realistic Desktop Mouse Cursor ── */}
      <div
        className="absolute pointer-events-none z-50 transition-all duration-500 ease-out"
        style={{
          left: `${cursorPos.x}%`,
          top: `${cursorPos.y}%`,
        }}
      >
        {isClicking && (
          <span className="absolute -top-2 -left-2 w-6 h-6 rounded-full bg-slate-900/25 animate-ping pointer-events-none" />
        )}
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`filter drop-shadow-[0_1.5px_3px_rgba(0,0,0,0.35)] transition-transform duration-100 ${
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

      {/* ══════════════════════════════════════════════════════════
          1. APPLICATION TOP HEADER (Matches AI Development UI)
         ══════════════════════════════════════════════════════════ */}
      <header className="w-full h-7 bg-white border-b border-slate-200/90 px-2 sm:px-2.5 flex items-center justify-between shrink-0 z-20">
        <div className="flex items-center gap-1.5 min-w-0">
          <button
            type="button"
            className="p-0.5 rounded text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
            title="Toggle sidebar"
          >
            <PanelLeft className="w-3 h-3" />
          </button>
          <div className="flex items-center gap-1 font-sans min-w-0">
            <WyrefyMark className="w-3.5 h-3.5 shrink-0" />
            <span className="text-[11px] font-semibold text-slate-900 tracking-tight shrink-0">
              Wyrefy
            </span>
            <span className="text-slate-300 text-[10px] shrink-0">/</span>
            <span className="text-[10px] font-medium text-slate-600 truncate max-w-[110px] sm:max-w-[150px]">
              E-commerce store
            </span>
          </div>
        </div>

        {/* Workspace Tabs: Preview active */}
        <div className="flex items-center gap-0.5 sm:gap-1 shrink-0">
          <div className="hidden sm:flex items-center text-slate-400 mr-0.5">
            <LayoutGrid className="w-3 h-3" />
          </div>

          <button
            type="button"
            className="flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors"
          >
            <FileText className="w-2.5 h-2.5 text-slate-500" />
            <span className="hidden xs:inline">Files</span>
          </button>

          <button
            type="button"
            className="flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors"
          >
            <GitBranch className="w-2.5 h-2.5 text-slate-500" />
            <span className="hidden xs:inline">Changes</span>
          </button>

          <button
            type="button"
            className="flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] bg-slate-100 text-slate-900 border-b border-blue-600 font-semibold transition-colors"
          >
            <Eye className="w-2.5 h-2.5 text-slate-700" />
            <span>Preview</span>
            <span className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse" />
          </button>

          <button
            type="button"
            className="hidden sm:flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors"
          >
            <Terminal className="w-2.5 h-2.5 text-slate-500" />
            <span>Terminal</span>
          </button>

          <button
            type="button"
            className="p-0.5 rounded text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
            title="Toggle panel"
          >
            <PanelRight className="w-3 h-3" />
          </button>
        </div>
      </header>

      {/* ══════════════════════════════════════════════════════════
          2. MAIN WORKSPACE CONTAINER (Sidebar + Live Preview)
         ══════════════════════════════════════════════════════════ */}
      <div className="flex-1 flex min-h-0 overflow-hidden bg-white">
        {/* Left Sidebar (Matches AI Development UI) */}
        <aside className="w-20 sm:w-28 border-r border-slate-200/80 bg-[#fbfbfd] flex flex-col justify-between p-1.5 shrink-0 select-none">
          <div className="space-y-1.5">
            <div className="space-y-0.5">
              <button
                type="button"
                className="w-full flex items-center gap-1 px-1.5 py-0.5 rounded text-[9.5px] font-medium text-slate-700 hover:bg-slate-200/60 transition-colors"
              >
                <SquarePen className="w-2.5 h-2.5 text-slate-500 shrink-0" />
                <span className="truncate">New thread</span>
              </button>
              <button
                type="button"
                className="w-full flex items-center gap-1 px-1.5 py-0.5 rounded text-[9.5px] font-medium text-slate-600 hover:bg-slate-200/60 transition-colors"
              >
                <Archive className="w-2.5 h-2.5 text-slate-400 shrink-0" />
                <span className="truncate">Archive</span>
              </button>
            </div>

            <div className="relative">
              <Search className="w-2.5 h-2.5 text-slate-400 absolute left-1.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                readOnly
                placeholder="Search"
                className="w-full bg-slate-100/90 border border-slate-200/70 rounded pl-5 pr-1 py-0.5 text-[8.5px] text-slate-600 placeholder:text-slate-400 focus:outline-none"
              />
            </div>

            <div>
              <div className="px-1.5 pb-0.5 text-[8px] font-bold uppercase tracking-wider text-slate-400">
                Standalone
              </div>
              <div className="w-full flex items-center justify-between px-1.5 py-0.5 rounded bg-slate-200/75 text-slate-900 text-[8.5px] font-medium">
                <div className="flex items-center gap-1 truncate">
                  <MessageSquare className="w-2.5 h-2.5 text-slate-600 shrink-0" />
                  <span className="truncate">Storefront</span>
                </div>
                <span className="text-[7.5px] text-slate-400 ml-0.5 shrink-0 font-mono">
                  live
                </span>
              </div>
            </div>

            <div className="hidden sm:block">
              <div className="flex items-center justify-between px-1.5 pb-0.5 text-[8px] font-bold uppercase tracking-wider text-slate-400">
                <span>Projects</span>
                <FolderPlus className="w-2.5 h-2.5 text-slate-400" />
              </div>
            </div>
          </div>

          <div className="pt-1.5 border-t border-slate-200/70 space-y-0.5 text-[8.5px] text-slate-500">
            <div className="flex items-center gap-1 px-0.5 text-slate-700">
              <Settings className="w-2.5 h-2.5 text-slate-500 shrink-0" />
              <span className="font-medium text-[8.5px] truncate">Settings</span>
            </div>
            <div className="px-0.5 text-[7.5px] text-slate-400 truncate">
              alex.dev@wyrefy.app
            </div>
          </div>
        </aside>

        {/* Right Full-Width Live Storefront Preview Pane */}
        <div className="flex-1 flex flex-col min-w-0 min-h-0 bg-slate-50/70">
          {/* Preview Sub-toolbar */}
          <div className="h-7 px-2.5 bg-white border-b border-slate-200/80 flex items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-1">
              <button
                ref={desktopBtnRef}
                type="button"
                onClick={() => setViewport("desktop")}
                className={`p-1 rounded transition-colors cursor-pointer ${
                  viewport === "desktop"
                    ? "bg-blue-600 text-white"
                    : "text-slate-400 hover:text-slate-700 hover:bg-slate-100"
                }`}
                title="Desktop viewport"
              >
                <Laptop className="w-3 h-3" />
              </button>
              <button
                ref={tabletBtnRef}
                type="button"
                onClick={() => setViewport("tablet")}
                className={`p-1 rounded transition-colors cursor-pointer ${
                  viewport === "tablet"
                    ? "bg-blue-600 text-white"
                    : "text-slate-400 hover:text-slate-700 hover:bg-slate-100"
                }`}
                title="Tablet viewport"
              >
                <Tablet className="w-3 h-3" />
              </button>
              <button
                ref={mobileBtnRef}
                type="button"
                onClick={() => setViewport("mobile")}
                className={`p-1 rounded transition-colors cursor-pointer ${
                  viewport === "mobile"
                    ? "bg-blue-600 text-white"
                    : "text-slate-400 hover:text-slate-700 hover:bg-slate-100"
                }`}
                title="Mobile viewport"
              >
                <Smartphone className="w-3 h-3" />
              </button>
            </div>

            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 text-[9.5px] font-semibold text-emerald-600 bg-emerald-50 border border-emerald-200/70 px-1.5 py-0.5 rounded-full">
                <MonitorPlay className="w-2.5 h-2.5" />
                <span className="hidden xs:inline">Hot Reload Active</span>
              </span>
              <button
                ref={refreshBtnRef}
                type="button"
                onClick={() => {
                  setIsRefreshing(true);
                  setTimeout(() => setIsRefreshing(false), 450);
                }}
                className="p-1 rounded text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                title="Refresh preview"
              >
                <RefreshCw className={`w-3 h-3 ${isRefreshing ? "animate-spin text-blue-600" : ""}`} />
              </button>
            </div>
          </div>

          {/* Preview Canvas */}
          <div className="flex-1 min-h-0 p-2 sm:p-3 flex items-center justify-center overflow-hidden">
            <div
              className={`h-full bg-white rounded-xl border border-slate-200/90 shadow-xs flex flex-col p-2.5 sm:p-3 transition-all duration-300 overflow-hidden ${
                viewport === "desktop"
                  ? "w-full"
                  : viewport === "tablet"
                  ? "w-[74%] max-w-[360px]"
                  : "w-[52%] max-w-[235px]"
              }`}
            >
              {/* Storefront App Navbar */}
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-100 shrink-0">
                <div className="flex items-center gap-1.5 min-w-0">
                  <div className="w-5 h-5 rounded-md bg-slate-900 text-white flex items-center justify-center shrink-0">
                    <ShoppingBag className="w-3 h-3" />
                  </div>
                  <span className="text-[11px] font-bold text-slate-900 truncate">
                    NovaStore
                  </span>
                </div>

                <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-900 text-white text-[9px] font-semibold shrink-0">
                  <ShoppingCart className="w-2.5 h-2.5" />
                  <span>Cart ({cartIds.length})</span>
                </div>
              </div>

              {/* Hero Banner + Category Filter */}
              <div className="flex items-center justify-between gap-2 my-2 shrink-0">
                <div className="min-w-0">
                  <p className="text-[10.5px] font-bold text-slate-900 truncate">
                    Featured Gear
                  </p>
                  <p className="text-[8.5px] text-slate-400 truncate">
                    Instant checkout ready
                  </p>
                </div>

                <div className="flex items-center gap-0.5 bg-slate-100 p-0.5 rounded-lg shrink-0">
                  <button
                    ref={catAllRef}
                    type="button"
                    onClick={() => setCategory("All")}
                    className={`px-1.5 py-0.5 rounded text-[8.5px] font-semibold transition-colors cursor-pointer ${
                      category === "All"
                        ? "bg-white text-slate-900 shadow-2xs"
                        : "text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    All
                  </button>
                  <button
                    ref={catAudioRef}
                    type="button"
                    onClick={() => setCategory("Audio")}
                    className={`px-1.5 py-0.5 rounded text-[8.5px] font-semibold transition-colors cursor-pointer ${
                      category === "Audio"
                        ? "bg-white text-slate-900 shadow-2xs"
                        : "text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    Audio
                  </button>
                  <button
                    ref={catGearRef}
                    type="button"
                    onClick={() => setCategory("Gear")}
                    className={`px-1.5 py-0.5 rounded text-[8.5px] font-semibold transition-colors cursor-pointer ${
                      category === "Gear"
                        ? "bg-white text-slate-900 shadow-2xs"
                        : "text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    Gear
                  </button>
                </div>
              </div>

              {/* Product Cards Grid */}
              <div
                className={`flex-1 min-h-0 grid gap-2 overflow-hidden ${
                  viewport === "mobile"
                    ? "grid-cols-1"
                    : visibleProducts.length === 1
                    ? "grid-cols-1 max-w-[210px]"
                    : viewport === "tablet"
                    ? "grid-cols-2"
                    : "grid-cols-3"
                }`}
              >
                {visibleProducts.slice(0, viewport === "mobile" ? 2 : 3).map((product, index) => {
                  const inCart = cartIds.includes(product.id);
                  return (
                    <div
                      key={product.id}
                      className="rounded-xl border border-slate-200/80 bg-white p-2 flex flex-col justify-between min-h-0"
                    >
                      <div className="space-y-1.5">
                        <div
                          className={`h-12 sm:h-14 rounded-lg border flex items-center justify-center relative ${product.accent}`}
                        >
                          <ProductIcon type={product.icon} />
                          <span className="absolute top-1 right-1 text-[7px] font-bold uppercase px-1 py-0.2 rounded bg-white/90 text-slate-700">
                            {product.badge}
                          </span>
                        </div>
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-[10px] font-semibold text-slate-900 truncate">
                            {product.name}
                          </span>
                          <span className="text-[9.5px] font-bold text-slate-700 shrink-0">
                            {product.price}
                          </span>
                        </div>
                      </div>

                      <button
                        ref={index === 0 ? addFirstProductRef : undefined}
                        type="button"
                        onClick={() => toggleCartItem(product.id)}
                        className={`mt-1.5 w-full py-1 rounded-lg text-[8.5px] font-semibold inline-flex items-center justify-center gap-1 transition-colors cursor-pointer ${
                          inCart
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                            : "bg-slate-900 text-white hover:bg-black"
                        }`}
                      >
                        {inCart ? (
                          <>
                            <Check className="w-2.5 h-2.5" />
                            <span>Added</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-2.5 h-2.5" />
                            <span>Add to cart</span>
                          </>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
