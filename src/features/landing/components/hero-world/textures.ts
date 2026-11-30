import * as THREE from "three";

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function makeCanvasTexture(
  width: number,
  height: number,
  draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    draw(ctx, width, height);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Generates a realistic, high-DPI desktop web application UI texture.
 */
export function createDesktopUITexture(): THREE.CanvasTexture {
  return makeCanvasTexture(1280, 800, (ctx, w, h) => {
    // Base light background
    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(0, 0, w, h);

    // Subtle top gradient wash
    const bgGrad = ctx.createLinearGradient(0, 0, w, h);
    bgGrad.addColorStop(0, "rgba(224, 242, 254, 0.55)");
    bgGrad.addColorStop(0.5, "rgba(248, 250, 252, 0.9)");
    bgGrad.addColorStop(1, "rgba(239, 246, 255, 0.7)");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    // Top browser / app bar
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, w, 64);
    ctx.fillStyle = "#e2e8f0";
    ctx.fillRect(0, 63, w, 1);

    // Window dots
    const dotColors = ["#cbd5e1", "#cbd5e1", "#cbd5e1"];
    dotColors.forEach((c, i) => {
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.arc(28 + i * 18, 32, 5, 0, Math.PI * 2);
      ctx.fill();
    });

    // Top nav brand pill
    ctx.fillStyle = "#0ea5e9";
    roundRect(ctx, 108, 20, 24, 24, 6);
    ctx.fill();
    ctx.fillStyle = "#0f172a";
    ctx.font = "700 18px Inter, system-ui, sans-serif";
    ctx.fillText("Workspace", 142, 38);

    // Nav links
    const navItems = ["Overview", "Components", "Deployments", "Analytics"];
    ctx.font = "500 14px Inter, system-ui, sans-serif";
    navItems.forEach((label, i) => {
      const nx = 340 + i * 115;
      ctx.fillStyle = i === 0 ? "#0284c7" : "#64748b";
      ctx.fillText(label, nx, 37);
      if (i === 0) {
        ctx.fillStyle = "#0ea5e9";
        roundRect(ctx, nx, 58, 62, 3, 2);
        ctx.fill();
      }
    });

    // Top right CTA button
    const btnGrad = ctx.createLinearGradient(w - 170, 16, w - 32, 48);
    btnGrad.addColorStop(0, "#0ea5e9");
    btnGrad.addColorStop(1, "#2563eb");
    ctx.fillStyle = btnGrad;
    roundRect(ctx, w - 168, 16, 136, 32, 8);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.font = "600 13px Inter, system-ui, sans-serif";
    ctx.fillText("Publish Live", w - 137, 36);

    // Left Sidebar
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 64, 224, h - 64);
    ctx.fillStyle = "#e2e8f0";
    ctx.fillRect(223, 64, 1, h - 64);

    const sideItems = [
      { label: "Architecture", active: true },
      { label: "Design Tokens", active: false },
      { label: "Web Canvas", active: false },
      { label: "Mobile Targets", active: false },
      { label: "API Routes", active: false },
      { label: "Live Preview", active: false },
    ];
    sideItems.forEach((item, i) => {
      const sy = 96 + i * 44;
      if (item.active) {
        ctx.fillStyle = "rgba(14, 165, 233, 0.1)";
        roundRect(ctx, 16, sy - 20, 192, 36, 8);
        ctx.fill();
      }
      ctx.fillStyle = item.active ? "#0284c7" : "#475569";
      ctx.font = `${item.active ? "600" : "500"} 14px Inter, system-ui, sans-serif`;
      ctx.fillText(item.label, 34, sy + 2);
    });

    // Sidebar bottom status card
    ctx.fillStyle = "#f1f5f9";
    roundRect(ctx, 16, h - 120, 192, 92, 12);
    ctx.fill();
    ctx.fillStyle = "#0ea5e9";
    ctx.beginPath();
    ctx.arc(34, h - 94, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#0f172a";
    ctx.font = "600 13px Inter, system-ui, sans-serif";
    ctx.fillText("Build Pipeline Active", 48, h - 90);
    ctx.fillStyle = "#64748b";
    ctx.font = "400 12px Inter, system-ui, sans-serif";
    ctx.fillText("99.98% edge uptime", 30, h - 66);

    // Main Content Area
    const mx = 256;
    const mw = w - mx - 32;

    // Hero Banner Card inside app
    const heroGrad = ctx.createLinearGradient(mx, 92, mx + mw, 260);
    heroGrad.addColorStop(0, "#ffffff");
    heroGrad.addColorStop(1, "#eff6ff");
    ctx.fillStyle = heroGrad;
    roundRect(ctx, mx, 92, mw, 168, 16);
    ctx.fill();
    ctx.strokeStyle = "rgba(14, 165, 233, 0.2)";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = "rgba(14, 165, 233, 0.12)";
    roundRect(ctx, mx + 28, 118, 128, 26, 13);
    ctx.fill();
    ctx.fillStyle = "#0284c7";
    ctx.font = "600 12px Inter, system-ui, sans-serif";
    ctx.fillText("PRODUCTION READY", mx + 40, 135);

    ctx.fillStyle = "#0f172a";
    ctx.font = "700 28px Inter, system-ui, sans-serif";
    ctx.fillText("Unified Web & Mobile System", mx + 28, 180);

    ctx.fillStyle = "#475569";
    ctx.font = "400 15px Inter, system-ui, sans-serif";
    ctx.fillText(
      "Real-time component compilation, responsive layout grids, and instant cloud deployment.",
      mx + 28,
      212
    );

    // 3 Metric / Feature Cards
    const cardW = (mw - 40) / 3;
    const metrics = [
      { title: "Active Nodes", val: "1,284", delta: "+18.4%" },
      { title: "Render Latency", val: "14ms", delta: "Optimal" },
      { title: "Screen Targets", val: "4 Devices", delta: "Synced" },
    ];
    metrics.forEach((m, i) => {
      const cx = mx + i * (cardW + 20);
      const cy = 284;
      ctx.fillStyle = "#ffffff";
      roundRect(ctx, cx, cy, cardW, 122, 14);
      ctx.fill();
      ctx.strokeStyle = "#e2e8f0";
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.fillStyle = "#64748b";
      ctx.font = "500 13px Inter, system-ui, sans-serif";
      ctx.fillText(m.title, cx + 22, cy + 34);

      ctx.fillStyle = "#0f172a";
      ctx.font = "700 30px Inter, system-ui, sans-serif";
      ctx.fillText(m.val, cx + 22, cy + 78);

      ctx.fillStyle = "rgba(14, 165, 233, 0.12)";
      roundRect(ctx, cx + cardW - 86, cy + 20, 66, 24, 12);
      ctx.fill();
      ctx.fillStyle = "#0284c7";
      ctx.font = "600 11px Inter, system-ui, sans-serif";
      ctx.fillText(m.delta, cx + cardW - 74, cy + 36);
    });

    // Bottom Interactive Chart & Component Preview Panels
    const panelY = 430;
    const panelH = h - panelY - 28;
    const leftPanelW = mw * 0.6;
    const rightPanelW = mw - leftPanelW - 20;

    // Chart Panel
    ctx.fillStyle = "#ffffff";
    roundRect(ctx, mx, panelY, leftPanelW, panelH, 16);
    ctx.fill();
    ctx.strokeStyle = "#e2e8f0";
    ctx.stroke();

    ctx.fillStyle = "#0f172a";
    ctx.font = "600 16px Inter, system-ui, sans-serif";
    ctx.fillText("Deployment Throughput", mx + 24, panelY + 36);

    // Grid lines inside chart
    for (let g = 0; g < 4; g++) {
      const gy = panelY + 84 + g * 54;
      ctx.strokeStyle = "#f1f5f9";
      ctx.beginPath();
      ctx.moveTo(mx + 24, gy);
      ctx.lineTo(mx + leftPanelW - 24, gy);
      ctx.stroke();
    }

    // Smooth electric-blue area curve
    const pts = [0.22, 0.35, 0.3, 0.52, 0.48, 0.72, 0.68, 0.88, 0.94];
    const plotX = mx + 24;
    const plotW = leftPanelW - 48;
    const plotBaseY = panelY + panelH - 36;
    const plotH = panelH - 115;

    ctx.beginPath();
    pts.forEach((p, idx) => {
      const px = plotX + (idx / (pts.length - 1)) * plotW;
      const py = plotBaseY - p * plotH;
      if (idx === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.strokeStyle = "#0ea5e9";
    ctx.lineWidth = 3.5;
    ctx.stroke();

    ctx.lineTo(plotX + plotW, plotBaseY);
    ctx.lineTo(plotX, plotBaseY);
    ctx.closePath();
    const areaGrad = ctx.createLinearGradient(0, panelY + 70, 0, plotBaseY);
    areaGrad.addColorStop(0, "rgba(14, 165, 233, 0.25)");
    areaGrad.addColorStop(1, "rgba(14, 165, 233, 0.0)");
    ctx.fillStyle = areaGrad;
    ctx.fill();

    // Right Panel: Interactive UI Modules
    const rx = mx + leftPanelW + 20;
    ctx.fillStyle = "#ffffff";
    roundRect(ctx, rx, panelY, rightPanelW, panelH, 16);
    ctx.fill();
    ctx.strokeStyle = "#e2e8f0";
    ctx.stroke();

    ctx.fillStyle = "#0f172a";
    ctx.font = "600 16px Inter, system-ui, sans-serif";
    ctx.fillText("Assembled Modules", rx + 22, panelY + 36);

    const modules = ["Navigation Shell", "Hero Grid Canvas", "Responsive Cards", "Edge API Hook"];
    modules.forEach((mod, i) => {
      const my = panelY + 62 + i * 64;
      ctx.fillStyle = "#f8fafc";
      roundRect(ctx, rx + 20, my, rightPanelW - 40, 50, 10);
      ctx.fill();

      ctx.fillStyle = "#0ea5e9";
      roundRect(ctx, rx + 34, my + 17, 16, 16, 4);
      ctx.fill();

      ctx.fillStyle = "#1e293b";
      ctx.font = "500 14px Inter, system-ui, sans-serif";
      ctx.fillText(mod, rx + 62, my + 30);

      ctx.fillStyle = "#0284c7";
      ctx.font = "600 12px Inter, system-ui, sans-serif";
      ctx.fillText("Ready", rx + rightPanelW - 74, my + 30);
    });
  });
}

/**
 * Generates 3 distinct, brand-free mobile application UI textures.
 */
export function createMobileUITexture(variant: 0 | 1 | 2): THREE.CanvasTexture {
  return makeCanvasTexture(540, 1140, (ctx, w, h) => {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, w, h);

    // Subtle light blue header wash
    const topGrad = ctx.createLinearGradient(0, 0, w, 340);
    topGrad.addColorStop(0, "#eff6ff");
    topGrad.addColorStop(1, "#ffffff");
    ctx.fillStyle = topGrad;
    ctx.fillRect(0, 0, w, 340);

    // Status bar spacing (below dynamic pill)
    ctx.fillStyle = "#0f172a";
    ctx.font = "600 20px Inter, system-ui, sans-serif";
    ctx.fillText("9:41", 36, 52);

    // Signal bars
    for (let b = 0; b < 4; b++) {
      ctx.fillStyle = "#0f172a";
      roundRect(ctx, w - 84 + b * 10, 48 - b * 3, 6, 8 + b * 3, 2);
      ctx.fill();
    }

    if (variant === 0) {
      // Variant 0: Mobile Workspace Overview
      ctx.fillStyle = "#0284c7";
      ctx.font = "600 18px Inter, system-ui, sans-serif";
      ctx.fillText("MOBILE WORKSPACE", 32, 128);

      ctx.fillStyle = "#0f172a";
      ctx.font = "700 34px Inter, system-ui, sans-serif";
      ctx.fillText("Live System", 32, 174);

      // Highlight card
      const cardGrad = ctx.createLinearGradient(32, 210, w - 32, 410);
      cardGrad.addColorStop(0, "#0ea5e9");
      cardGrad.addColorStop(1, "#2563eb");
      ctx.fillStyle = cardGrad;
      roundRect(ctx, 32, 210, w - 64, 190, 24);
      ctx.fill();

      ctx.fillStyle = "rgba(255,255,255,0.85)";
      ctx.font = "500 18px Inter, system-ui, sans-serif";
      ctx.fillText("Active Sync", 60, 260);
      ctx.fillStyle = "#ffffff";
      ctx.font = "700 48px Inter, system-ui, sans-serif";
      ctx.fillText("99.9%", 60, 324);
      ctx.fillStyle = "rgba(255,255,255,0.85)";
      ctx.font = "400 16px Inter, system-ui, sans-serif";
      ctx.fillText("All mobile endpoints connected", 60, 366);

      // List cards
      const rows = ["Adaptive Grid", "Touch Gestures", "Instant State", "Edge Cache"];
      rows.forEach((label, i) => {
        const ry = 436 + i * 124;
        ctx.fillStyle = "#f8fafc";
        roundRect(ctx, 32, ry, w - 64, 102, 20);
        ctx.fill();
        ctx.strokeStyle = "#e2e8f0";
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.fillStyle = "rgba(14, 165, 233, 0.14)";
        roundRect(ctx, 54, ry + 26, 48, 48, 14);
        ctx.fill();
        ctx.fillStyle = "#0ea5e9";
        ctx.beginPath();
        ctx.arc(78, ry + 50, 10, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#0f172a";
        ctx.font = "600 22px Inter, system-ui, sans-serif";
        ctx.fillText(label, 122, ry + 50);
        ctx.fillStyle = "#64748b";
        ctx.font = "400 16px Inter, system-ui, sans-serif";
        ctx.fillText("Compiled & verified", 122, ry + 78);
      });
    } else if (variant === 1) {
      // Variant 1: Interactive Design & Analytics Feed
      ctx.fillStyle = "#0284c7";
      ctx.font = "600 18px Inter, system-ui, sans-serif";
      ctx.fillText("ANALYTICS", 32, 128);
      ctx.fillStyle = "#0f172a";
      ctx.font = "700 34px Inter, system-ui, sans-serif";
      ctx.fillText("Performance", 32, 174);

      // Chart box
      ctx.fillStyle = "#f8fafc";
      roundRect(ctx, 32, 210, w - 64, 300, 24);
      ctx.fill();
      ctx.strokeStyle = "#e2e8f0";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      const bars = [0.42, 0.65, 0.55, 0.82, 0.74, 0.94, 0.88];
      bars.forEach((b, i) => {
        const bx = 66 + i * 62;
        const bh = b * 180;
        const by = 468 - bh;
        ctx.fillStyle = i === 5 ? "#0ea5e9" : "#bae6fd";
        roundRect(ctx, bx, by, 34, bh, 10);
        ctx.fill();
      });

      // Two side-by-side metric tiles
      for (let t = 0; t < 2; t++) {
        const tx = 32 + t * ((w - 84) / 2 + 20);
        const tw = (w - 84) / 2;
        ctx.fillStyle = "#ffffff";
        roundRect(ctx, tx, 540, tw, 170, 22);
        ctx.fill();
        ctx.strokeStyle = "#e2e8f0";
        ctx.stroke();

        ctx.fillStyle = "#64748b";
        ctx.font = "500 18px Inter, system-ui, sans-serif";
        ctx.fillText(t === 0 ? "Frame Rate" : "Load Time", tx + 24, 588);
        ctx.fillStyle = "#0f172a";
        ctx.font = "700 38px Inter, system-ui, sans-serif";
        ctx.fillText(t === 0 ? "60 fps" : "0.4s", tx + 24, 650);
      }

      // Action card
      ctx.fillStyle = "#0f172a";
      roundRect(ctx, 32, 740, w - 64, 210, 24);
      ctx.fill();
      ctx.fillStyle = "#38bdf8";
      ctx.font = "600 18px Inter, system-ui, sans-serif";
      ctx.fillText("EDGE DISTRIBUTION", 60, 796);
      ctx.fillStyle = "#ffffff";
      ctx.font = "700 28px Inter, system-ui, sans-serif";
      ctx.fillText("Global Sync Complete", 60, 844);
      ctx.fillStyle = "#94a3b8";
      ctx.font = "400 17px Inter, system-ui, sans-serif";
      ctx.fillText("38 regions active • Zero downtime", 60, 890);
    } else {
      // Variant 2: Component Assembly & Checkout / Action Flow
      ctx.fillStyle = "#0284c7";
      ctx.font = "600 18px Inter, system-ui, sans-serif";
      ctx.fillText("EXPERIENCE", 32, 128);
      ctx.fillStyle = "#0f172a";
      ctx.font = "700 34px Inter, system-ui, sans-serif";
      ctx.fillText("Interactive UI", 32, 174);

      // Visual preview card
      const previewGrad = ctx.createLinearGradient(32, 210, w - 32, 500);
      previewGrad.addColorStop(0, "#e0f2fe");
      previewGrad.addColorStop(1, "#dbeafe");
      ctx.fillStyle = previewGrad;
      roundRect(ctx, 32, 210, w - 64, 280, 24);
      ctx.fill();

      // Abstract UI inside preview
      ctx.fillStyle = "#ffffff";
      roundRect(ctx, 64, 252, w - 128, 196, 18);
      ctx.fill();
      ctx.fillStyle = "#0ea5e9";
      roundRect(ctx, 90, 282, 90, 24, 12);
      ctx.fill();
      ctx.fillStyle = "#0f172a";
      roundRect(ctx, 90, 326, 260, 18, 9);
      ctx.fill();
      ctx.fillStyle = "#cbd5e1";
      roundRect(ctx, 90, 360, 200, 14, 7);
      ctx.fill();
      ctx.fillStyle = "#e2e8f0";
      roundRect(ctx, 90, 388, 160, 14, 7);
      ctx.fill();

      // Feature pills
      const pills = ["Responsive", "Accessible", "60fps Motion", "Type-Safe"];
      pills.forEach((pill, i) => {
        const px = 32 + (i % 2) * 244;
        const py = 524 + Math.floor(i / 2) * 86;
        ctx.fillStyle = "#f8fafc";
        roundRect(ctx, px, py, 224, 68, 18);
        ctx.fill();
        ctx.strokeStyle = "#e2e8f0";
        ctx.stroke();

        ctx.fillStyle = "#0f172a";
        ctx.font = "600 20px Inter, system-ui, sans-serif";
        ctx.fillText(pill, px + 26, py + 42);
      });

      // Primary button
      const ctaGrad = ctx.createLinearGradient(32, 740, w - 32, 820);
      ctaGrad.addColorStop(0, "#0ea5e9");
      ctaGrad.addColorStop(1, "#2563eb");
      ctx.fillStyle = ctaGrad;
      roundRect(ctx, 32, 740, w - 64, 84, 22);
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.font = "700 24px Inter, system-ui, sans-serif";
      ctx.fillText("Launch Experience", 160, 790);
    }

    // Bottom navigation bar
    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(0, h - 104, w, 104);
    ctx.fillStyle = "#e2e8f0";
    ctx.fillRect(0, h - 104, w, 1);

    for (let i = 0; i < 4; i++) {
      const ix = 86 + i * 122;
      ctx.fillStyle = i === variant ? "#0ea5e9" : "#94a3b8";
      roundRect(ctx, ix - 14, h - 72, 28, 28, 8);
      ctx.fill();
    }

    // Home indicator
    ctx.fillStyle = "#cbd5e1";
    roundRect(ctx, w / 2 - 76, h - 22, 152, 6, 3);
    ctx.fill();
  });
}

/**
 * Generates crisp floating UI component card textures for Scene 3 assembly.
 */
export function createFloatingModuleTexture(
  title: string,
  metric: string,
  accentColor = "#0ea5e9"
): THREE.CanvasTexture {
  return makeCanvasTexture(512, 256, (ctx, w, h) => {
    ctx.fillStyle = "#ffffff";
    roundRect(ctx, 4, 4, w - 8, h - 8, 24);
    ctx.fill();
    ctx.strokeStyle = "rgba(14, 165, 233, 0.35)";
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.fillStyle = accentColor;
    roundRect(ctx, 32, 34, 44, 44, 12);
    ctx.fill();

    ctx.fillStyle = "#64748b";
    ctx.font = "600 20px Inter, system-ui, sans-serif";
    ctx.fillText(title.toUpperCase(), 94, 62);

    ctx.fillStyle = "#0f172a";
    ctx.font = "700 54px Inter, system-ui, sans-serif";
    ctx.fillText(metric, 32, 162);

    // Subtle progress bar
    ctx.fillStyle = "#e2e8f0";
    roundRect(ctx, 32, 198, w - 64, 12, 6);
    ctx.fill();
    ctx.fillStyle = accentColor;
    roundRect(ctx, 32, 198, (w - 64) * 0.78, 12, 6);
    ctx.fill();
  });
}
