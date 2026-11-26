"use client";

import {
    motion,
    useTransform,
    useReducedMotion,
    useMotionValue,
    useSpring,
    MotionValue,
} from "framer-motion";
import { Layers } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { BrandLogo } from "@/src/components/ui/brand-logo";

export interface TunnelCardItem {
    title: string;
    subtitle?: string;
    src?: string;
    width?: number;
}

const DEFAULT_CARDS: TunnelCardItem[] = [
    { title: "Card 01", src: "/Hero page/card 1.png" },
    { title: "Card 02", src: "/Hero page/card 2.png", width: 168 },
    { title: "Card 03", src: "/Hero page/Card 3.png" },
    { title: "Card 04", src: "/Hero page/card 4.png", width: 160 },
    { title: "Card 05", src: "/Hero page/card 5.png" },
    { title: "Card 06", src: "/Hero page/card 6.png", width: 164 },
    { title: "Card 07", src: "/Hero page/card 7.png" },
    { title: "Card 08", src: "/Hero page/card 8.png", width: 172 },
    { title: "Card 09", src: "/Hero page/card 9.png" },
];

interface TunnelCardData {
    item: TunnelCardItem;
    angleCos: number;
    angleSin: number;
    radiusFactorX: number;
    radiusFactorY: number;
    rotationZ: number;
    index: number;
}

function buildTunnelCards(items: TunnelCardItem[]): TunnelCardData[] {
    return items.map((item, i) => {
        const goldenAngle = i * 137.5 * (Math.PI / 180);
        const radiusFactorX = 0.28 + (i % 3) * 0.08;
        const radiusFactorY = 0.26 + (i % 2) * 0.09;

        return {
            item,
            angleCos: Math.cos(goldenAngle),
            angleSin: Math.sin(goldenAngle),
            radiusFactorX,
            radiusFactorY,
            rotationZ: (i % 2 === 0 ? 1 : -1) * (3 + (i % 5) * 2),
            index: i,
        };
    });
}

const SPRING_CONFIG = { stiffness: 60, damping: 25, mass: 0.5 };

interface StageDimensions {
    width: number;
    height: number;
    isMobile: boolean;
}

function useCameraParallax(enabled: boolean) {
    const rawX = useMotionValue(0);
    const rawY = useMotionValue(0);
    const x = useSpring(rawX, SPRING_CONFIG);
    const y = useSpring(rawY, SPRING_CONFIG);

    useEffect(() => {
        if (!enabled) return;
        const onMove = (e: PointerEvent) => {
            rawX.set((e.clientX / window.innerWidth - 0.5) * 2);
            rawY.set((e.clientY / window.innerHeight - 0.5) * 2);
        };
        window.addEventListener("pointermove", onMove, { passive: true });
        return () => window.removeEventListener("pointermove", onMove);
    }, [enabled, rawX, rawY]);

    return { x, y };
}

interface TunnelCardProps {
    card: TunnelCardData;
    progress: MotionValue<number>;
    pointer: { x: MotionValue<number>; y: MotionValue<number> };
    total: number;
    stage: StageDimensions;
}

function TunnelCard({ card, progress, pointer, total, stage }: TunnelCardProps) {
    const staggerSpan = 0.55;
    const start = (card.index / total) * (1 - staggerSpan);
    const end = start + staggerSpan;

    const localProgress = useTransform(progress, [start, end], [0, 1]);

    const farZ = stage.isMobile ? -1200 : -1700;
    const nearZ = stage.isMobile ? 350 : 500;
    const z = useTransform(localProgress, [0, 1], [farZ, nearZ]);

    const opacity = useTransform(localProgress, [0, 0.18, 0.82, 0.98], [0, 1, 1, 0]);

    const hasImage = Boolean(card.item.src);
    const defaultWidth = hasImage
        ? stage.isMobile
            ? Math.max(160, Math.min(230, stage.width * 0.48))
            : Math.max(240, Math.min(360, stage.width * 0.24))
        : stage.isMobile
            ? Math.max(130, Math.min(180, stage.width * 0.38))
            : Math.max(180, Math.min(270, stage.width * 0.18));

    const cardWidth = card.item.width
        ? stage.isMobile
            ? Math.min(Math.round(card.item.width * 0.72), stage.width * 0.3)
            : card.item.width
        : defaultWidth;

    const baseX = card.angleCos * (stage.width * card.radiusFactorX);
    const baseY = card.angleSin * (stage.height * card.radiusFactorY);
    const panStrength = stage.isMobile ? 20 : 45;

    const transform = useTransform(
        [z, pointer.x, pointer.y],
        ([currZ, px, py]: number[]) => {
            const offsetX = baseX - px * panStrength;
            const offsetY = baseY - py * panStrength;
            return `translate3d(calc(-50% + ${offsetX}px), calc(-50% + ${offsetY}px), ${currZ}px) rotateZ(${card.rotationZ}deg)`;
        }
    );

    return (
        <motion.div
            style={{
                width: cardWidth,
                transform,
                opacity,
                zIndex: card.index + 1,
            }}
            className={`pointer-events-auto absolute left-1/2 top-1/2 will-change-transform select-none cursor-pointer ${hasImage ? "" : "aspect-[4/5]"
                }`}
        >
            {card.item.src ? (
                <div className="group relative w-full bg-transparent">
                    <img
                        src={card.item.src}
                        alt={card.item.title}
                        draggable={false}
                        className="block w-full h-auto drop-shadow-[0_24px_40px_rgba(15,23,42,0.2)] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                </div>
            ) : (
                /* Empty card placeholder ready to be designed later */
                <div className="group relative h-full w-full overflow-hidden rounded-2xl border border-dashed border-sky-200/90 bg-white/85 backdrop-blur-md shadow-2xl shadow-sky-950/10 ring-1 ring-sky-500/10 transition-all duration-500 hover:border-[#00A4FD]/70 hover:ring-[#00A4FD]/35 hover:shadow-sky-500/20 flex flex-col items-center justify-center p-4 sm:p-5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-sky-400 transition-colors duration-300 group-hover:bg-sky-100 group-hover:text-[#00A4FD]">
                        <Layers className="h-5 w-5" />
                    </div>
                    <span className="mt-3 text-xs font-mono tracking-widest uppercase text-slate-400 group-hover:text-sky-600 transition-colors duration-300">
                        {card.item.title}
                    </span>
                </div>
            )}
        </motion.div>
    );
}

export interface PerspectiveTunnelHeroProps {
    eyebrow?: string;
    titleLine1?: string;
    titleLine2?: string;
    subtitle?: string;
    cards?: TunnelCardItem[];
    progress?: MotionValue<number>;
    className?: string;
}

export default function PerspectiveTunnelHero({
    eyebrow = "Wyrefy",
    titleLine1 = "Turn Ideas Into",
    titleLine2 = "Production-Ready Software.",
    subtitle = "Bring your ideas to life with everything you need to plan, build, test, and deploy.",
    cards = DEFAULT_CARDS,
    progress: externalProgress,
    className = "",
}: PerspectiveTunnelHeroProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const reduce = useReducedMotion();
    const tunnelCards = buildTunnelCards(cards);

    const [stage, setStage] = useState<StageDimensions>({
        width: 1440,
        height: 900,
        isMobile: false,
    });

    useEffect(() => {
        const updateDimensions = () => {
            setStage({
                width: window.innerWidth,
                height: window.innerHeight,
                isMobile: window.innerWidth < 768,
            });
        };

        updateDimensions();
        window.addEventListener("resize", updateDimensions);
        return () => window.removeEventListener("resize", updateDimensions);
    }, []);

    // Raw motion value controlled directly by mouse wheel / touch trackpad when uncontrolled
    const rawProgress = useMotionValue(0);
    const activeProgress = externalProgress ?? rawProgress;
    const smoothProgress = useSpring(activeProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.0001,
    });

    // Handle wheel locally only when no external scroll progress is provided
    useEffect(() => {
        if (externalProgress) return;
        const el = containerRef.current;
        if (!el) return;

        const handleWheel = (e: WheelEvent) => {
            const current = rawProgress.get();
            const delta = e.deltaY * 0.0008;
            const atStartAndScrollingUp = current <= 0 && delta < 0;
            const atEndAndScrollingDown = current >= 1 && delta > 0;

            if (atStartAndScrollingUp || atEndAndScrollingDown) {
                return;
            }

            e.preventDefault();
            e.stopPropagation();
            const next = Math.min(1, Math.max(0, current + delta));
            rawProgress.set(next);
        };

        el.addEventListener("wheel", handleWheel, { passive: false });
        return () => el.removeEventListener("wheel", handleWheel);
    }, [externalProgress, rawProgress]);

    const pointer = useCameraParallax(!reduce);

    const titleScale = useTransform(smoothProgress, [0, 0.5, 1], [0.7, 1, 1.35]);
    const titleOpacity = useTransform(smoothProgress, [0, 0.12, 0.85, 1], [0.25, 1, 1, 0]);
    const promptOpacity = useTransform(smoothProgress, [0, 0.12], [1, 0]);

    return (
        <div
            ref={containerRef}
            className={`relative h-[100svh] w-full overflow-hidden bg-gradient-to-b from-[#7aa2ff] via-[#cfe2ff] to-white text-slate-900 select-none flex items-center justify-center ${className}`}
            style={{
                perspective: stage.isMobile ? "900px" : "1200px",
                transformStyle: "preserve-3d",
            }}
        >
            {/* Immersive Blue & White Background Grid & Glow */}
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.55)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_75%_75%_at_50%_50%,#000_55%,transparent_100%)] opacity-80" />
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.72)_0%,rgba(147,197,253,0.28)_45%,transparent_75%)]" />

            {/* Central Anchor Typography */}
            <motion.div
                style={{ scale: titleScale, opacity: titleOpacity }}
                className="pointer-events-none z-0 flex flex-col items-center text-center px-6 max-w-3xl"
            >
                <div className="inline-flex items-center justify-center gap-2.5 mb-4">
                    <BrandLogo className="size-5" />
                    <p className="text-xs font-mono uppercase tracking-[0.4em] text-[#0284c7]">
                        {eyebrow}
                    </p>
                </div>
                <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tighter leading-[1.02] bg-gradient-to-b from-slate-950 via-slate-800 to-[#0284c7] bg-clip-text text-transparent">
                    {titleLine1}
                    <br />
                    {titleLine2}
                </h1>
                <p className="mt-5 max-w-[46ch] text-sm sm:text-base font-light text-slate-600">
                    {subtitle}
                </p>
            </motion.div>

            {/* Scroll Prompt */}
            <motion.div
                style={{ opacity: promptOpacity }}
                className="pointer-events-none absolute bottom-8 z-20 flex flex-col items-center gap-2 text-xs font-mono uppercase tracking-[0.3em] text-sky-700/75"
            >
                <span>Scroll to Explore</span>
                <div className="h-6 w-px bg-gradient-to-b from-[#00A4FD] to-transparent" />
            </motion.div>

            {/* 3D Z-Space Plane */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{ transformStyle: "preserve-3d" }}
            >
                {tunnelCards.map((card, i) => (
                    <TunnelCard
                        key={i}
                        card={card}
                        progress={smoothProgress}
                        pointer={pointer}
                        total={tunnelCards.length}
                        stage={stage}
                    />
                ))}
            </div>
        </div>
    );
}
