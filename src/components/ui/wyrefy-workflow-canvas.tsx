"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  FileCode2,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import {
  DEMO_STAGES,
  SAMPLE_APP_IDEA,
  type DemoStageId,
  type StageMeta,
} from "./wyrefy-workflow-data";
import {
  AnimatedDemoCursor,
  DeployStageView,
  DevelopStageView,
  PlanStageView,
  PreviewStageView,
  ReviewStageView,
  TestStageView,
  type DemoState,
} from "./wyrefy-demo-stages";

const INITIAL_DEMO_STATE: DemoState = {
  typedIdea: "",
  planGenerated: false,
  planProcessing: false,
  planStepCount: 0,
  developPrompt: "",
  developBuilding: false,
  developBuilt: false,
  activeFileId: "page",
  codeLinesVisible: 4,
  previewDevice: "desktop",
  previewFilter30d: false,
  testPhase: "idle",
  selectedFailedTest: false,
  fixApplied: false,
  reviewValidated: false,
  deployPhase: "config",
  deployProgress: 15,
};

export function WyrefyInspectorPanel({
  stage,
  className = "",
}: {
  stage: StageMeta;
  className?: string;
}) {
  return (
    <aside
      aria-label="Stage Inspector"
      className={`bg-white/95 flex flex-col justify-between p-3.5 text-left overflow-y-auto ${className}`}
    >
      <div className="space-y-3.5">
        <div className="flex items-center justify-between border-b border-slate-100 pb-2">
          <span className="font-bold uppercase tracking-wider text-slate-500 text-[10px]">
            Inspector
          </span>
          <span className="text-[10px] font-mono font-semibold text-blue-600 bg-blue-50 border border-blue-200/70 px-1.5 py-0.5 rounded">
            Stage {stage.number}
          </span>
        </div>

        <div>
          <h3 className="text-xs font-bold text-slate-900 leading-snug">
            {stage.title}
          </h3>
          <p className="mt-1 text-[10px] leading-relaxed text-slate-500">
            {stage.inspectorSubtitle}
          </p>
        </div>

        {stage.inspectorSections.map((section) => (
          <div key={section.heading} className="space-y-1.5">
            <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              {section.heading}
            </div>
            <div className="space-y-1 rounded-lg border border-slate-100 bg-slate-50/60 p-2">
              {section.items.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between text-[10px] py-0.5"
                >
                  <span className="text-slate-600 truncate pr-2">
                    {item.label}
                  </span>
                  <span
                    className={`font-mono font-semibold shrink-0 ${
                      item.tone === "emerald"
                        ? "text-emerald-600"
                        : item.tone === "amber"
                        ? "text-amber-600"
                        : item.tone === "blue"
                        ? "text-blue-600"
                        : "text-slate-500"
                    }`}
                  >
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}

        <div className="space-y-1.5">
          <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
            Outputs
          </div>
          <div className="space-y-1">
            {stage.outputs.map((output) => (
              <div
                key={output}
                className="flex items-center gap-1.5 rounded-md bg-slate-50 border border-slate-100 px-2 py-1 text-[10px] font-mono text-slate-600 truncate"
              >
                <FileCode2 className="h-3 w-3 text-blue-500 shrink-0" />
                <span className="truncate">{output}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="pt-3 mt-3 border-t border-slate-100 text-[9px] font-medium text-slate-400 text-center">
        Plan it. Build it. Test it. Launch it.
      </div>
    </aside>
  );
}

export function WyrefyWorkflowCanvas({
  activeStageId,
  onStageChange,
  onUrlChange,
  isActive = true,
  viewportMode = "desktop",
}: {
  activeStageId: DemoStageId;
  onStageChange: (id: DemoStageId) => void;
  onUrlChange?: (url: string) => void;
  isActive?: boolean;
  viewportMode?: "desktop" | "tablet" | "mobile";
}) {
  const [demoState, setDemoState] = useState<DemoState>(INITIAL_DEMO_STATE);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [demoCompleted, setDemoCompleted] = useState<boolean>(false);
  const [cursorPos, setCursorPos] = useState({ x: 24, y: 38 });
  const [isClicking, setIsClicking] = useState(false);
  const [cursorLabel, setCursorLabel] = useState<string>("Starting demo");
  const [runToken, setRunToken] = useState(0);

  const canvasRef = useRef<HTMLDivElement>(null);
  const timersRef = useRef<NodeJS.Timeout[]>([]);
  const isPlayingRef = useRef(isPlaying);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    if (!isActive) return;
    const id = setTimeout(() => {
      setIsPlaying(true);
    }, 0);
    return () => clearTimeout(id);
  }, [isActive]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((t) => clearTimeout(t));
    timersRef.current = [];
  }, []);

  const schedule = useCallback((fn: () => void, ms: number) => {
    const id = setTimeout(() => {
      if (isPlayingRef.current) fn();
    }, ms);
    timersRef.current.push(id);
    return id;
  }, []);

  const moveCursorTo = useCallback(
    (demoId: string, label: string, fallback = { x: 50, y: 50 }) => {
      setCursorLabel(label);
      const root = canvasRef.current;
      if (!root) {
        setCursorPos(fallback);
        return;
      }
      const target = root.querySelector<HTMLElement>(`[data-demo-id="${demoId}"]`);
      if (!target) {
        setCursorPos(fallback);
        return;
      }
      const cRect = root.getBoundingClientRect();
      const tRect = target.getBoundingClientRect();
      if (cRect.width === 0 || cRect.height === 0) {
        setCursorPos(fallback);
        return;
      }
      const x = ((tRect.left + tRect.width / 2 - cRect.left) / cRect.width) * 100;
      const y = ((tRect.top + tRect.height / 2 - cRect.top) / cRect.height) * 100;
      setCursorPos({
        x: Math.min(95, Math.max(4, Math.round(x * 10) / 10)),
        y: Math.min(94, Math.max(6, Math.round(y * 10) / 10)),
      });
    },
    []
  );

  const clickTarget = useCallback(
    (demoId: string, label: string, action: () => void, delay = 220) => {
      moveCursorTo(demoId, label);
      const t1 = setTimeout(() => {
        if (!isPlayingRef.current) return;
        setIsClicking(true);
        const t2 = setTimeout(() => {
          setIsClicking(false);
          if (isPlayingRef.current) action();
        }, delay);
        timersRef.current.push(t2);
      }, 480);
      timersRef.current.push(t1);
    },
    [moveCursorTo]
  );

  const stageIndex = DEMO_STAGES.findIndex((s) => s.id === activeStageId);
  const currentStage = DEMO_STAGES[stageIndex] ?? DEMO_STAGES[0];
  const overallProgress = Math.round(
    ((stageIndex + (demoCompleted ? 1 : 0.5)) / DEMO_STAGES.length) * 100
  );

  // Sync top window URL with active stage
  useEffect(() => {
    if (!onUrlChange) return;
    if (activeStageId === "deploy" && demoState.deployPhase === "live") {
      onUrlChange("https://pulseboard.wyrefy.app");
    } else {
      onUrlChange(`wyrefy.app/pulseboard/${activeStageId}`);
    }
  }, [activeStageId, demoState.deployPhase, onUrlChange]);

  // Sequential automated stage runner
  useEffect(() => {
    clearTimers();
    if (!isPlaying) return;

    const advanceToNext = (delayMs: number) => {
      schedule(() => {
        const nextIdx = stageIndex + 1;
        if (nextIdx < DEMO_STAGES.length) {
          onStageChange(DEMO_STAGES[nextIdx].id);
        } else {
          setDemoState(INITIAL_DEMO_STATE);
          setCursorLabel("Restarting walkthrough");
          onStageChange(DEMO_STAGES[0].id);
          setRunToken((t) => t + 1);
        }
      }, delayMs);
    };

    if (activeStageId === "plan") {
      schedule(() => {
        setDemoState((s) => ({
          ...s,
          typedIdea: "",
          planGenerated: false,
          planProcessing: false,
          planStepCount: 0,
        }));
      }, 0);
      schedule(() => {
        clickTarget("plan-input", "Typing application idea", () => {
          const words = SAMPLE_APP_IDEA.split(" ");
          words.forEach((_, idx) => {
            schedule(() => {
              setDemoState((s) => ({
                ...s,
                typedIdea: words.slice(0, idx + 1).join(" "),
              }));
            }, idx * 75);
          });
        });
      }, 250);

      schedule(() => {
        clickTarget("plan-generate", "Running plan stages", () => {
          setDemoState((s) => ({ ...s, planProcessing: true, planStepCount: 0 }));
          [1, 2, 3, 4, 5, 6].forEach((stepNum, idx) => {
            schedule(() => {
              setDemoState((s) => ({
                ...s,
                planStepCount: stepNum,
                planProcessing: stepNum < 6,
                planGenerated: stepNum === 6,
              }));
            }, (idx + 1) * 420);
          });
        });
      }, 1950);

      advanceToNext(5400);
    } else if (activeStageId === "develop") {
      const devPrompt =
        "Build PulseBoard dashboard UI, billing seat API, and Prisma workspace schema.";
      schedule(() => {
        setDemoState((s) => ({
          ...s,
          developPrompt: "",
          developBuilding: false,
          developBuilt: false,
          activeFileId: "page",
          codeLinesVisible: 4,
        }));
      }, 0);
      schedule(() => {
        clickTarget("develop-prompt-input", "Entering build prompt", () => {
          const words = devPrompt.split(" ");
          words.forEach((_, idx) => {
            schedule(() => {
              setDemoState((s) => ({
                ...s,
                developPrompt: words.slice(0, idx + 1).join(" "),
              }));
            }, idx * 75);
          });
        });
      }, 250);
      schedule(() => {
        clickTarget("develop-build-btn", "AI building application", () => {
          setDemoState((s) => ({
            ...s,
            developBuilding: true,
            activeFileId: "page",
            codeLinesVisible: 8,
          }));
          schedule(() => {
            setDemoState((s) => ({
              ...s,
              activeFileId: "api",
              codeLinesVisible: 7,
            }));
          }, 1100);
          schedule(() => {
            setDemoState((s) => ({
              ...s,
              activeFileId: "db",
              codeLinesVisible: 7,
              developBuilding: false,
              developBuilt: true,
            }));
          }, 2200);
        });
      }, 1750);

      advanceToNext(5200);
    } else if (activeStageId === "preview") {
      schedule(() => {
        setDemoState((s) => ({
          ...s,
          previewDevice: "desktop",
          previewFilter30d: false,
        }));
      }, 0);
      schedule(() => {
        clickTarget("preview-filter", "Toggling 30d metrics", () => {
          setDemoState((s) => ({ ...s, previewFilter30d: true }));
        });
      }, 450);
      schedule(() => {
        clickTarget("preview-device-tablet", "Tablet preview", () => {
          setDemoState((s) => ({ ...s, previewDevice: "tablet" }));
        });
      }, 1800);
      schedule(() => {
        clickTarget("preview-device-mobile", "Mobile preview", () => {
          setDemoState((s) => ({ ...s, previewDevice: "mobile" }));
        });
      }, 3000);

      advanceToNext(4300);
    } else if (activeStageId === "test") {
      schedule(() => {
        setDemoState((s) => ({
          ...s,
          testPhase: "idle",
          selectedFailedTest: false,
        }));
      }, 0);
      schedule(() => {
        clickTarget("test-run-all", "Running all tests", () => {
          setDemoState((s) => ({ ...s, testPhase: "running" }));
          schedule(() => {
            setDemoState((s) => ({ ...s, testPhase: "done" }));
          }, 950);
        });
      }, 350);
      schedule(() => {
        clickTarget("test-failed-item", "Inspecting failed test", () => {
          setDemoState((s) => ({ ...s, selectedFailedTest: true }));
        });
      }, 2400);

      advanceToNext(4200);
    } else if (activeStageId === "review") {
      schedule(() => {
        setDemoState((s) => ({
          ...s,
          fixApplied: false,
          reviewValidated: false,
        }));
      }, 0);
      schedule(() => {
        clickTarget("review-ai-fix", "Applying AI Fix", () => {
          setDemoState((s) => ({ ...s, fixApplied: true }));
          schedule(() => {
            setDemoState((s) => ({ ...s, reviewValidated: true }));
          }, 700);
        });
      }, 650);

      advanceToNext(3600);
    } else if (activeStageId === "deploy") {
      schedule(() => {
        setDemoState((s) => ({
          ...s,
          deployPhase: "config",
          deployProgress: 20,
        }));
      }, 0);
      schedule(() => {
        clickTarget("deploy-start", "Deploying to production", () => {
          setDemoState((s) => ({
            ...s,
            deployPhase: "deploying",
            deployProgress: 65,
          }));
          schedule(() => {
            setDemoState((s) => ({
              ...s,
              deployPhase: "live",
              deployProgress: 100,
            }));
          }, 1100);
        });
      }, 450);

      advanceToNext(3800);
    }

    return () => clearTimers();
  }, [
    activeStageId,
    isPlaying,
    runToken,
    stageIndex,
    onStageChange,
    clearTimers,
    schedule,
    clickTarget,
  ]);

  const handleRestart = () => {
    clearTimers();
    setDemoCompleted(false);
    setDemoState(INITIAL_DEMO_STATE);
    onStageChange("plan");
    setIsPlaying(true);
    setRunToken((t) => t + 1);
  };

  const viewportWidthClass =
    viewportMode === "mobile"
      ? "max-w-[360px]"
      : viewportMode === "tablet"
      ? "max-w-[660px]"
      : "max-w-full";

  return (
    <div
      ref={canvasRef}
      className="flex-1 relative flex flex-col overflow-hidden bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] bg-[size:16px_16px]"
    >
      {/* Animated Mouse Cursor */}
      <AnimatedDemoCursor
        x={cursorPos.x}
        y={cursorPos.y}
        isClicking={isClicking}
        label={cursorLabel}
      />

      <div
        className={`relative z-10 mx-auto w-full ${viewportWidthClass} flex-1 flex flex-col min-h-0 p-3 sm:p-4 gap-2.5 transition-all duration-300`}
      >
        {/* Top Project & Demo Controls Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200/90 bg-white/95 px-3 py-2 shadow-2xs shrink-0">
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-blue-600 text-[11px] font-bold text-white">
              P
            </span>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-bold text-slate-900">
                  PulseBoard
                </span>
                <span className="rounded-full bg-blue-50 border border-blue-200/80 px-1.5 py-0.5 text-[9px] font-semibold text-blue-700">
                  {demoCompleted
                    ? "Completed"
                    : isPlaying
                    ? "Auto Walkthrough"
                    : "Paused"}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-1.5 text-[10px] text-slate-500">
              <div className="w-16 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="h-full bg-blue-600 rounded-full transition-all duration-300"
                  style={{ width: `${overallProgress}%` }}
                />
              </div>
              <span className="font-mono text-[9px]">{overallProgress}%</span>
            </div>

            <button
              type="button"
              onClick={() => {
                if (demoCompleted) {
                  handleRestart();
                } else {
                  setIsPlaying((p) => !p);
                }
              }}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 px-2.5 py-1 text-[10px] font-semibold text-slate-700 cursor-pointer"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-3 w-3 text-blue-600" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="h-3 w-3 text-blue-600" />
                  <span>{demoCompleted ? "Replay" : "Resume"}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleRestart}
              aria-label="Restart demonstration"
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 px-2 py-1 text-[10px] font-semibold text-slate-600 cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" />
            </button>
          </div>
        </div>

        {/* Central Dynamic Stage Interface */}
        <div className="flex-1 min-h-0 overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStageId}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="h-full"
            >
              {activeStageId === "plan" && (
                <PlanStageView
                  state={demoState}
                  onGenerate={() =>
                    setDemoState((s) => ({
                      ...s,
                      planGenerated: true,
                      planProcessing: false,
                      planStepCount: 6,
                    }))
                  }
                />
              )}
              {activeStageId === "develop" && (
                <DevelopStageView
                  state={demoState}
                  onSelectFile={(activeFileId) =>
                    setDemoState((s) => ({
                      ...s,
                      activeFileId,
                      codeLinesVisible: 8,
                    }))
                  }
                  onBuild={() =>
                    setDemoState((s) => ({
                      ...s,
                      developBuilding: false,
                      developBuilt: true,
                      codeLinesVisible: 8,
                    }))
                  }
                />
              )}
              {activeStageId === "preview" && (
                <PreviewStageView
                  state={demoState}
                  onChangeDevice={(previewDevice) =>
                    setDemoState((s) => ({ ...s, previewDevice }))
                  }
                  onToggleFilter={() =>
                    setDemoState((s) => ({
                      ...s,
                      previewFilter30d: !s.previewFilter30d,
                    }))
                  }
                />
              )}
              {activeStageId === "test" && (
                <TestStageView
                  state={demoState}
                  onRunTests={() =>
                    setDemoState((s) => ({ ...s, testPhase: "done" }))
                  }
                  onSelectFailed={() =>
                    setDemoState((s) => ({
                      ...s,
                      selectedFailedTest: true,
                    }))
                  }
                />
              )}
              {activeStageId === "review" && (
                <ReviewStageView
                  state={demoState}
                  onApplyFix={() =>
                    setDemoState((s) => ({
                      ...s,
                      fixApplied: true,
                      reviewValidated: true,
                    }))
                  }
                />
              )}
              {activeStageId === "deploy" && (
                <DeployStageView
                  state={demoState}
                  onStartDeploy={() =>
                    setDemoState((s) => ({
                      ...s,
                      deployPhase: "live",
                      deployProgress: 100,
                    }))
                  }
                />
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom AI Activity Bar */}
        <div className="flex items-center justify-between gap-2 rounded-xl border border-blue-200/70 bg-white/95 px-3 py-1.5 text-[10px] shrink-0">
          <span className="flex items-center gap-1.5 text-slate-700 truncate">
            <Sparkles className="h-3 w-3 text-blue-600 shrink-0" />
            <span className="truncate">{currentStage.aiActivity}</span>
          </span>
          <span className="hidden sm:inline font-semibold text-blue-600 shrink-0">
            Stage {currentStage.number} / 06
          </span>
        </div>
      </div>
    </div>
  );
}
