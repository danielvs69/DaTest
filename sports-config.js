const SPORTS_CONFIG = {
  football: {
    name: "Football",
    bgColor: "#16a34a",
    hasCategories: true,
    categories: ["6v6", "8v8", "11v11"],
    defaultFormation: "11v11_433",
    renderSvg: () => `
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%;">
        <g fill="none" stroke="rgba(255,255,255,0.45)" stroke-width="0.6">
          <rect x="0" y="0" width="100" height="100" />
          <line x1="0" y1="50" x2="100" y2="50" />
          <circle cx="50" cy="50" r="11" />
          <circle cx="50" cy="50" r="0.7" fill="rgba(255,255,255,0.45)" />
          <rect x="24" y="0" width="52" height="16" />
          <rect x="38" y="0" width="24" height="6" />
          <circle cx="50" cy="11" r="0.6" fill="rgba(255,255,255,0.45)" />
          <rect x="24" y="84" width="52" height="16" />
          <rect x="38" y="94" width="24" height="6" />
          <circle cx="50" cy="89" r="0.6" fill="rgba(255,255,255,0.45)" />
        </g>
      </svg>`,
    drawCanvas: (ctx, lx, ly, lw, lh) => {
      ctx.strokeRect(lx, ly, lw, lh);
      ctx.beginPath(); ctx.moveTo(lx, ly + lh / 2); ctx.lineTo(lx + lw, ly + lh / 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(lx + lw / 2, ly + lh / 2, lw * 0.11, 0, Math.PI * 2); ctx.stroke();
      const boxW = lw * 0.52, boxH = lh * 0.16;
      ctx.strokeRect(lx + (lw - boxW) / 2, ly, boxW, boxH);
      ctx.strokeRect(lx + (lw - boxW) / 2, ly + lh - boxH, boxW, boxH);
    },
    formations: {
      "6v6_221": { category: "6v6", name: "2-2-1", positions: [{ x: 50, y: 90, isGk: true }, { x: 30, y: 70 }, { x: 70, y: 70 }, { x: 30, y: 44 }, { x: 70, y: 44 }, { x: 50, y: 20 }] },
      "6v6_131": { category: "6v6", name: "1-3-1", positions: [{ x: 50, y: 90, isGk: true }, { x: 50, y: 70 }, { x: 18, y: 45 }, { x: 50, y: 48 }, { x: 82, y: 45 }, { x: 50, y: 20 }] },
      "6v6_212": { category: "6v6", name: "2-1-2", positions: [{ x: 50, y: 90, isGk: true }, { x: 30, y: 70 }, { x: 70, y: 70 }, { x: 50, y: 48 }, { x: 30, y: 22 }, { x: 70, y: 22 }] },
      "8v8_331": { category: "8v8", name: "3-3-1", positions: [{ x: 50, y: 90, isGk: true }, { x: 20, y: 70 }, { x: 50, y: 74 }, { x: 80, y: 70 }, { x: 20, y: 45 }, { x: 50, y: 45 }, { x: 80, y: 45 }, { x: 50, y: 20 }] },
      "8v8_322": { category: "8v8", name: "3-2-2", positions: [{ x: 50, y: 90, isGk: true }, { x: 20, y: 70 }, { x: 50, y: 74 }, { x: 80, y: 70 }, { x: 35, y: 45 }, { x: 65, y: 45 }, { x: 35, y: 22 }, { x: 65, y: 22 }] },
      "8v8_232": { category: "8v8", name: "2-3-2", positions: [{ x: 50, y: 90, isGk: true }, { x: 30, y: 72 }, { x: 70, y: 72 }, { x: 20, y: 45 }, { x: 50, y: 45 }, { x: 80, y: 45 }, { x: 35, y: 22 }, { x: 65, y: 22 }] },
      "11v11_433": { category: "11v11", name: "4-3-3", positions: [{ x: 50, y: 90, isGk: true }, { x: 14, y: 69 }, { x: 38, y: 74 }, { x: 62, y: 74 }, { x: 86, y: 69 }, { x: 50, y: 55 }, { x: 30, y: 40 }, { x: 70, y: 40 }, { x: 14, y: 20 }, { x: 50, y: 15 }, { x: 86, y: 20 }] },
      "11v11_442": { category: "11v11", name: "4-4-2", positions: [{ x: 50, y: 90, isGk: true }, { x: 14, y: 69 }, { x: 38, y: 74 }, { x: 62, y: 74 }, { x: 86, y: 69 }, { x: 14, y: 45 }, { x: 38, y: 45 }, { x: 62, y: 45 }, { x: 86, y: 45 }, { x: 38, y: 20 }, { x: 62, y: 20 }] },
      "11v11_4231": { category: "11v11", name: "4-2-3-1", positions: [{ x: 50, y: 90, isGk: true }, { x: 14, y: 69 }, { x: 38, y: 74 }, { x: 62, y: 74 }, { x: 86, y: 69 }, { x: 38, y: 55 }, { x: 62, y: 55 }, { x: 14, y: 35 }, { x: 50, y: 35 }, { x: 86, y: 35 }, { x: 50, y: 16 }] },
      "11v11_352": { category: "11v11", name: "3-5-2", positions: [{ x: 50, y: 90, isGk: true }, { x: 25, y: 74 }, { x: 50, y: 75 }, { x: 75, y: 74 }, { x: 14, y: 50 }, { x: 32, y: 54 }, { x: 50, y: 48 }, { x: 68, y: 54 }, { x: 86, y: 50 }, { x: 36, y: 20 }, { x: 64, y: 20 }] },
      "11v11_532": { category: "11v11", name: "5-3-2", positions: [{ x: 50, y: 90, isGk: true }, { x: 14, y: 66 }, { x: 32, y: 74 }, { x: 50, y: 75 }, { x: 68, y: 74 }, { x: 86, y: 66 }, { x: 28, y: 46 }, { x: 50, y: 46 }, { x: 72, y: 46 }, { x: 36, y: 20 }, { x: 64, y: 20 }] },
      "11v11_451": { category: "11v11", name: "4-5-1", positions: [{ x: 50, y: 90, isGk: true }, { x: 14, y: 69 }, { x: 38, y: 74 }, { x: 62, y: 74 }, { x: 86, y: 69 }, { x: 14, y: 44 }, { x: 32, y: 44 }, { x: 50, y: 44 }, { x: 68, y: 44 }, { x: 86, y: 44 }, { x: 50, y: 16 }] },
      "11v11_4141": { category: "11v11", name: "4-1-4-1", positions: [{ x: 50, y: 90, isGk: true }, { x: 14, y: 69 }, { x: 38, y: 74 }, { x: 62, y: 74 }, { x: 86, y: 69 }, { x: 50, y: 56 }, { x: 14, y: 41 }, { x: 34, y: 41 }, { x: 66, y: 41 }, { x: 86, y: 41 }, { x: 50, y: 16 }] }
    }
  },

  futsal: {
    name: "Futsal",
    bgColor: "#008B9B",
    hasCategories: false,
    defaultFormation: "futsal_40",
    renderSvg: () => `
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%;">
        <g fill="none" stroke="rgba(255,255,255,0.5)" stroke-width="0.65">
          <rect x="0" y="0" width="100" height="100" />
          <line x1="0" y1="50" x2="100" y2="50" />
          <circle cx="50" cy="50" r="10" />
          <circle cx="50" cy="50" r="0.8" fill="rgba(255,255,255,0.5)" />
          <!-- Bovenste afgeronde 6m doelzone + 6m & 10m stippen -->
          <path d="M 26 0 A 16 16 0 0 0 42 16 L 58 16 A 16 16 0 0 0 74 0" />
          <circle cx="50" cy="16" r="0.75" fill="rgba(255,255,255,0.55)" />
          <circle cx="50" cy="25" r="0.75" fill="rgba(255,255,255,0.55)" />
          <!-- Onderste afgeronde 6m doelzone + 6m & 10m stippen -->
          <path d="M 26 100 A 16 16 0 0 1 42 84 L 58 84 A 16 16 0 0 1 74 100" />
          <circle cx="50" cy="84" r="0.75" fill="rgba(255,255,255,0.55)" />
          <circle cx="50" cy="75" r="0.75" fill="rgba(255,255,255,0.55)" />
        </g>
      </svg>`,
    drawCanvas: (ctx, lx, ly, lw, lh) => {
      ctx.strokeRect(lx, ly, lw, lh);
      ctx.beginPath(); ctx.moveTo(lx, ly + lh / 2); ctx.lineTo(lx + lw, ly + lh / 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(lx + lw / 2, ly + lh / 2, lw * 0.10, 0, Math.PI * 2); ctx.stroke();
      const r = lw * 0.16;
      const postOffset = lw * 0.08;
      // Bovenste doelzone
      ctx.beginPath();
      ctx.arc(lx + lw / 2 - postOffset, ly, r, Math.PI, Math.PI * 0.5, true);
      ctx.lineTo(lx + lw / 2 + postOffset, ly + r);
      ctx.arc(lx + lw / 2 + postOffset, ly, r, Math.PI * 0.5, 0, true);
      ctx.stroke();
      // Onderste doelzone
      ctx.beginPath();
      ctx.arc(lx + lw / 2 - postOffset, ly + lh, r, Math.PI, Math.PI * 1.5, false);
      ctx.lineTo(lx + lw / 2 + postOffset, ly + lh - r);
      ctx.arc(lx + lw / 2 + postOffset, ly + lh, r, Math.PI * 1.5, 0, false);
      ctx.stroke();
    },
    formations: {
      "futsal_40": { name: "4-0 (5v5)", positions: [{ x: 50, y: 88, isGk: true }, { x: 25, y: 55 }, { x: 42, y: 58 }, { x: 58, y: 58 }, { x: 75, y: 55 }] },
      "futsal_31": { name: "3-1 (5v5)", positions: [{ x: 50, y: 88, isGk: true }, { x: 50, y: 65 }, { x: 25, y: 45 }, { x: 75, y: 45 }, { x: 50, y: 25 }] },
      "futsal_22": { name: "2-2 (5v5)", positions: [{ x: 50, y: 88, isGk: true }, { x: 30, y: 62 }, { x: 70, y: 62 }, { x: 30, y: 32 }, { x: 70, y: 32 }] },
      "futsal_121": { name: "1-2-1 Diamond (5v5)", positions: [{ x: 50, y: 88, isGk: true }, { x: 50, y: 68 }, { x: 24, y: 45 }, { x: 76, y: 45 }, { x: 50, y: 24 }] }
    }
  },

  hockey: {
    name: "Hockey",
    bgColor: "#0284c7",
    hasCategories: false,
    defaultFormation: "hockey_11_433",
    renderSvg: () => `
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%;">
        <g fill="none" stroke="rgba(255,255,255,0.5)" stroke-width="0.6">
          <rect x="0" y="0" width="100" height="100" />
          <line x1="0" y1="50" x2="100" y2="50" />
          <line x1="0" y1="25" x2="100" y2="25" stroke-dasharray="2,2" />
          <line x1="0" y1="75" x2="100" y2="75" stroke-dasharray="2,2" />
          <!-- Slagcirkels -->
          <path d="M 26 0 A 20 18 0 0 0 45 18 L 55 18 A 20 18 0 0 0 74 0" />
          <circle cx="50" cy="8" r="0.7" fill="rgba(255,255,255,0.5)" />
          <path d="M 26 100 A 20 18 0 0 1 45 82 L 55 82 A 20 18 0 0 1 74 100" />
          <circle cx="50" cy="92" r="0.7" fill="rgba(255,255,255,0.5)" />
        </g>
      </svg>`,
    drawCanvas: (ctx, lx, ly, lw, lh) => {
      ctx.strokeRect(lx, ly, lw, lh);
      ctx.beginPath(); ctx.moveTo(lx, ly + lh / 2); ctx.lineTo(lx + lw, ly + lh / 2); ctx.stroke();
      const r = lw * 0.22;
      ctx.beginPath(); ctx.arc(lx + lw / 2, ly, r, 0, Math.PI, false); ctx.stroke();
      ctx.beginPath(); ctx.arc(lx + lw / 2, ly + lh, r, Math.PI, Math.PI * 2, false); ctx.stroke();
    },
    formations: {
      "hockey_11_433": { name: "11v11 (4-3-3)", positions: [{ x: 50, y: 91, isGk: true }, { x: 15, y: 72 }, { x: 38, y: 76 }, { x: 62, y: 76 }, { x: 85, y: 72 }, { x: 24, y: 50 }, { x: 50, y: 52 }, { x: 76, y: 50 }, { x: 18, y: 24 }, { x: 50, y: 18 }, { x: 82, y: 24 }] },
      "hockey_8_331": { name: "8v8 (3-3-1)", positions: [{ x: 50, y: 91, isGk: true }, { x: 22, y: 72 }, { x: 50, y: 76 }, { x: 78, y: 72 }, { x: 22, y: 48 }, { x: 50, y: 48 }, { x: 78, y: 48 }, { x: 50, y: 22 }] },
      "hockey_6_221": { name: "6v6 (2-2-1)", positions: [{ x: 50, y: 91, isGk: true }, { x: 30, y: 72 }, { x: 70, y: 72 }, { x: 30, y: 46 }, { x: 70, y: 46 }, { x: 50, y: 22 }] }
    }
  },

  basketball: {
    name: "Basketball",
    bgColor: "#c26d2d",
    hasCategories: false,
    defaultFormation: "basket_5v5",
    renderSvg: () => `
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%;">
        <g fill="none" stroke="rgba(255,255,255,0.55)" stroke-width="0.65">
          <rect x="0" y="0" width="100" height="100" />
          <line x1="0" y1="50" x2="100" y2="50" />
          <circle cx="50" cy="50" r="11" />
          <!-- Bucket & 3-puntslijn boven -->
          <rect x="36" y="0" width="28" height="19" />
          <circle cx="50" cy="19" r="7" />
          <path d="M 14 0 L 14 14 A 36 30 0 0 0 86 14 L 86 0" />
          <!-- Bucket & 3-puntslijn onder -->
          <rect x="36" y="81" width="28" height="19" />
          <circle cx="50" cy="81" r="7" />
          <path d="M 14 100 L 14 86 A 36 30 0 0 1 86 86 L 86 100" />
        </g>
      </svg>`,
    drawCanvas: (ctx, lx, ly, lw, lh) => {
      ctx.strokeRect(lx, ly, lw, lh);
      ctx.beginPath(); ctx.moveTo(lx, ly + lh / 2); ctx.lineTo(lx + lw, ly + lh / 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(lx + lw / 2, ly + lh / 2, lw * 0.11, 0, Math.PI * 2); ctx.stroke();
      const kw = lw * 0.28, kh = lh * 0.19;
      ctx.strokeRect(lx + (lw - kw) / 2, ly, kw, kh);
      ctx.strokeRect(lx + (lw - kw) / 2, ly + lh - kh, kw, kh);
      ctx.beginPath(); ctx.arc(lx + lw / 2, ly + kh * 0.4, lw * 0.34, 0.1 * Math.PI, 0.9 * Math.PI, false); ctx.stroke();
      ctx.beginPath(); ctx.arc(lx + lw / 2, ly + lh - kh * 0.4, lw * 0.34, 1.1 * Math.PI, 1.9 * Math.PI, false); ctx.stroke();
    },
    formations: {
      "basket_5v5": {
        name: "5v5 (PG-SG-SF-PF-C)",
        positions: [
          { x: 50, y: 74, isGk: false },
          { x: 22, y: 58, isGk: false },
          { x: 78, y: 58, isGk: false },
          { x: 28, y: 30, isGk: false },
          { x: 72, y: 30, isGk: false }
        ]
      },
      "basket_4v4": {
        name: "4v4 Youth",
        positions: [
          { x: 32, y: 68, isGk: false },
          { x: 68, y: 68, isGk: false },
          { x: 30, y: 34, isGk: false },
          { x: 70, y: 34, isGk: false }
        ]
      }
    }
  },

  handball: {
    name: "Handball",
    bgColor: "#2563eb",
    hasCategories: false,
    defaultFormation: "handball_7v7",
    renderSvg: () => `
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%;">
        <g fill="none" stroke="rgba(255,255,255,0.5)" stroke-width="0.65">
          <rect x="0" y="0" width="100" height="100" />
          <line x1="0" y1="50" x2="100" y2="50" />
          <circle cx="50" cy="50" r="8" />
          <!-- 6m doelgebied + 9m stippellijn boven -->
          <path d="M 24 0 A 18 16 0 0 0 42 16 L 58 16 A 18 16 0 0 0 76 0" />
          <path d="M 14 0 A 26 24 0 0 0 42 24 L 58 24 A 26 24 0 0 0 86 0" stroke-dasharray="2,2" />
          <!-- 6m doelgebied + 9m stippellijn onder -->
          <path d="M 24 100 A 18 16 0 0 1 42 84 L 58 84 A 18 16 0 0 1 76 100" />
          <path d="M 14 100 A 26 24 0 0 1 42 76 L 58 76 A 26 24 0 0 1 86 100" stroke-dasharray="2,2" />
        </g>
      </svg>`,
    drawCanvas: (ctx, lx, ly, lw, lh) => {
      ctx.strokeRect(lx, ly, lw, lh);
      ctx.beginPath(); ctx.moveTo(lx, ly + lh / 2); ctx.lineTo(lx + lw, ly + lh / 2); ctx.stroke();
      const r = lw * 0.22;
      ctx.beginPath(); ctx.arc(lx + lw / 2, ly, r, 0, Math.PI, false); ctx.stroke();
      ctx.beginPath(); ctx.arc(lx + lw / 2, ly + lh, r, Math.PI, Math.PI * 2, false); ctx.stroke();
    },
    formations: {
      "handball_7v7": {
        name: "7v7 (6-0)",
        positions: [
          { x: 50, y: 90, isGk: true },
          { x: 14, y: 66 }, { x: 32, y: 72 }, { x: 50, y: 74 }, { x: 68, y: 72 }, { x: 86, y: 66 },
          { x: 50, y: 34 }
        ]
      }
    }
  },

  korfball: {
    name: "Korfball",
    bgColor: "#d97706",
    hasCategories: false,
    defaultFormation: "korfball_8v8",
    renderSvg: () => `
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%;">
        <g fill="none" stroke="rgba(255,255,255,0.55)" stroke-width="0.65">
          <rect x="0" y="0" width="100" height="100" />
          <line x1="0" y1="50" x2="100" y2="50" />
          <!-- Korfpalen & 2.5m stippen in beide vakken -->
          <circle cx="50" cy="17" r="1.4" fill="rgba(255,255,255,0.75)" />
          <circle cx="50" cy="24" r="0.7" fill="rgba(255,255,255,0.55)" />
          <circle cx="50" cy="83" r="1.4" fill="rgba(255,255,255,0.75)" />
          <circle cx="50" cy="76" r="0.7" fill="rgba(255,255,255,0.55)" />
        </g>
      </svg>`,
    drawCanvas: (ctx, lx, ly, lw, lh) => {
      ctx.strokeRect(lx, ly, lw, lh);
      ctx.beginPath(); ctx.moveTo(lx, ly + lh / 2); ctx.lineTo(lx + lw, ly + lh / 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(lx + lw / 2, ly + lh * 0.17, 7, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(lx + lw / 2, ly + lh * 0.83, 7, 0, Math.PI * 2); ctx.stroke();
    },
    formations: {
      "korfball_8v8": {
        name: "8v8 (Aanval & Verdediging)",
        positions: [
          { x: 28, y: 78, isGk: false }, { x: 72, y: 78, isGk: false },
          { x: 34, y: 60, isGk: false }, { x: 66, y: 60, isGk: false },
          { x: 28, y: 36, isGk: false }, { x: 72, y: 36, isGk: false },
          { x: 34, y: 18, isGk: false }, { x: 66, y: 18, isGk: false }
        ]
      },
      "korfball_4v4": {
        name: "4v4 (1 Vak)",
        positions: [
          { x: 30, y: 70, isGk: false }, { x: 70, y: 70, isGk: false },
          { x: 30, y: 30, isGk: false }, { x: 70, y: 30, isGk: false }
        ]
      }
    }
  },

  icehockey: {
    name: "Ice Hockey",
    bgColor: "#e0f2fe",
    hasCategories: false,
    defaultFormation: "ice_6v6",
    renderSvg: () => `
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%;">
        <g fill="none" stroke="#dc2626" stroke-width="0.7" opacity="0.65">
          <rect x="0" y="0" width="100" height="100" rx="14" ry="14" stroke="#0284c7" stroke-width="1" />
          <line x1="0" y1="50" x2="100" y2="50" />
          <line x1="0" y1="34" x2="100" y2="34" stroke="#2563eb" stroke-width="0.9" />
          <line x1="0" y1="66" x2="100" y2="66" stroke="#2563eb" stroke-width="0.9" />
          <circle cx="50" cy="50" r="10" stroke="#2563eb" />
          <!-- Doellijnen & face-off cirkels -->
          <line x1="2" y1="9" x2="98" y2="9" />
          <path d="M 43 9 A 7 6 0 0 0 57 9" fill="rgba(56,189,248,0.35)" />
          <circle cx="26" cy="21" r="8" />
          <circle cx="74" cy="21" r="8" />
          <line x1="2" y1="91" x2="98" y2="91" />
          <path d="M 43 91 A 7 6 0 0 1 57 91" fill="rgba(56,189,248,0.35)" />
          <circle cx="26" cy="79" r="8" />
          <circle cx="74" cy="79" r="8" />
        </g>
      </svg>`,
    drawCanvas: (ctx, lx, ly, lw, lh) => {
      ctx.strokeStyle = "#0284c7";
      ctx.strokeRect(lx, ly, lw, lh);
      ctx.strokeStyle = "#dc2626";
      ctx.beginPath(); ctx.moveTo(lx, ly + lh / 2); ctx.lineTo(lx + lw, ly + lh / 2); ctx.stroke();
      ctx.strokeStyle = "#2563eb";
      ctx.beginPath(); ctx.moveTo(lx, ly + lh * 0.34); ctx.lineTo(lx + lw, ly + lh * 0.34); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(lx, ly + lh * 0.66); ctx.lineTo(lx + lw, ly + lh * 0.66); ctx.stroke();
      ctx.beginPath(); ctx.arc(lx + lw / 2, ly + lh / 2, lw * 0.10, 0, Math.PI * 2); ctx.stroke();
    },
    formations: {
      "ice_6v6": {
        name: "6v6 (G + 2D + 3F)",
        positions: [
          { x: 50, y: 90, isGk: true },
          { x: 30, y: 72 }, { x: 70, y: 72 },
          { x: 20, y: 36 }, { x: 50, y: 32 }, { x: 80, y: 36 }
        ]
      }
    }
  }
};
