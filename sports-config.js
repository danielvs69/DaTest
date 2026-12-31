const SPORTS_CONFIG = {
  football: {
    name: "Football",
    bgColor: "#16a34a",
    cards: { enabled: true, types: ["yellow", "red"], secondYellowBecomesRed: true, penalties: null },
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
      "6v6_221": { category: "6v6", name: "2-2-1", positions: [{ code: "GK", x: 50, y: 90, isGk: true }, { code: "LB", x: 30, y: 70 }, { code: "RB", x: 70, y: 70 }, { code: "LM", x: 30, y: 44 }, { code: "RM", x: 70, y: 44 }, { code: "ST", x: 50, y: 20 }] },
      "6v6_131": { category: "6v6", name: "1-3-1", positions: [{ code: "GK", x: 50, y: 90, isGk: true }, { code: "CB", x: 50, y: 70 }, { code: "LM", x: 18, y: 45 }, { code: "CM", x: 50, y: 48 }, { code: "RM", x: 82, y: 45 }, { code: "ST", x: 50, y: 20 }] },
      "6v6_212": { category: "6v6", name: "2-1-2", positions: [{ code: "GK", x: 50, y: 90, isGk: true }, { code: "LB", x: 30, y: 70 }, { code: "RB", x: 70, y: 70 }, { code: "CM", x: 50, y: 48 }, { code: "LW", x: 30, y: 22 }, { code: "RW", x: 70, y: 22 }] },
      "8v8_331": { category: "8v8", name: "3-3-1", positions: [{ code: "GK", x: 50, y: 90, isGk: true }, { code: "LB", x: 20, y: 70 }, { code: "CB", x: 50, y: 74 }, { code: "RB", x: 80, y: 70 }, { code: "LM", x: 20, y: 45 }, { code: "CM", x: 50, y: 45 }, { code: "RM", x: 80, y: 45 }, { code: "ST", x: 50, y: 20 }] },
      "8v8_322": { category: "8v8", name: "3-2-2", positions: [{ code: "GK", x: 50, y: 90, isGk: true }, { code: "LB", x: 20, y: 70 }, { code: "CB", x: 50, y: 74 }, { code: "RB", x: 80, y: 70 }, { code: "CM", x: 35, y: 45 }, { code: "CM", x: 65, y: 45 }, { code: "ST", x: 35, y: 22 }, { code: "ST", x: 65, y: 22 }] },
      "8v8_232": { category: "8v8", name: "2-3-2", positions: [{ code: "GK", x: 50, y: 90, isGk: true }, { code: "CB", x: 30, y: 72 }, { code: "CB", x: 70, y: 72 }, { code: "LM", x: 20, y: 45 }, { code: "CM", x: 50, y: 45 }, { code: "RM", x: 80, y: 45 }, { code: "ST", x: 35, y: 22 }, { code: "ST", x: 65, y: 22 }] },
      "11v11_433": { category: "11v11", name: "4-3-3", positions: [{ code: "GK", x: 50, y: 90, isGk: true }, { code: "LB", x: 14, y: 69 }, { code: "CB", x: 38, y: 74 }, { code: "CB", x: 62, y: 74 }, { code: "RB", x: 86, y: 69 }, { code: "CDM", x: 50, y: 55 }, { code: "CM", x: 30, y: 40 }, { code: "CM", x: 70, y: 40 }, { code: "LW", x: 14, y: 20 }, { code: "ST", x: 50, y: 15 }, { code: "RW", x: 86, y: 20 }] },
      "11v11_442": { category: "11v11", name: "4-4-2", positions: [{ code: "GK", x: 50, y: 90, isGk: true }, { code: "LB", x: 14, y: 69 }, { code: "CB", x: 38, y: 74 }, { code: "CB", x: 62, y: 74 }, { code: "RB", x: 86, y: 69 }, { code: "LM", x: 14, y: 45 }, { code: "CM", x: 38, y: 45 }, { code: "CM", x: 62, y: 45 }, { code: "RM", x: 86, y: 45 }, { code: "ST", x: 38, y: 20 }, { code: "ST", x: 62, y: 20 }] },
      "11v11_4231": { category: "11v11", name: "4-2-3-1", positions: [{ code: "GK", x: 50, y: 90, isGk: true }, { code: "LB", x: 14, y: 69 }, { code: "CB", x: 38, y: 74 }, { code: "CB", x: 62, y: 74 }, { code: "RB", x: 86, y: 69 }, { code: "CDM", x: 38, y: 55 }, { code: "CDM", x: 62, y: 55 }, { code: "LW", x: 14, y: 35 }, { code: "CAM", x: 50, y: 35 }, { code: "RW", x: 86, y: 35 }, { code: "ST", x: 50, y: 16 }] },
      "11v11_352": { category: "11v11", name: "3-5-2", positions: [{ code: "GK", x: 50, y: 90, isGk: true }, { code: "CB", x: 25, y: 74 }, { code: "CB", x: 50, y: 75 }, { code: "CB", x: 75, y: 74 }, { code: "LWB", x: 14, y: 50 }, { code: "CM", x: 32, y: 54 }, { code: "CAM", x: 50, y: 48 }, { code: "CM", x: 68, y: 54 }, { code: "RWB", x: 86, y: 50 }, { code: "ST", x: 36, y: 20 }, { code: "ST", x: 64, y: 20 }] },
      "11v11_532": { category: "11v11", name: "5-3-2", positions: [{ code: "GK", x: 50, y: 90, isGk: true }, { code: "LWB", x: 14, y: 66 }, { code: "CB", x: 32, y: 74 }, { code: "CB", x: 50, y: 75 }, { code: "CB", x: 68, y: 74 }, { code: "RWB", x: 86, y: 66 }, { code: "CM", x: 28, y: 46 }, { code: "CM", x: 50, y: 46 }, { code: "CM", x: 72, y: 46 }, { code: "ST", x: 36, y: 20 }, { code: "ST", x: 64, y: 20 }] },
      "11v11_451": { category: "11v11", name: "4-5-1", positions: [{ code: "GK", x: 50, y: 90, isGk: true }, { code: "LB", x: 14, y: 69 }, { code: "CB", x: 38, y: 74 }, { code: "CB", x: 62, y: 74 }, { code: "RB", x: 86, y: 69 }, { code: "LM", x: 14, y: 44 }, { code: "CM", x: 32, y: 44 }, { code: "CM", x: 50, y: 44 }, { code: "CM", x: 68, y: 44 }, { code: "RM", x: 86, y: 44 }, { code: "ST", x: 50, y: 16 }] },
      "11v11_4141": { category: "11v11", name: "4-1-4-1", positions: [{ code: "GK", x: 50, y: 90, isGk: true }, { code: "LB", x: 14, y: 69 }, { code: "CB", x: 38, y: 74 }, { code: "CB", x: 62, y: 74 }, { code: "RB", x: 86, y: 69 }, { code: "CDM", x: 50, y: 56 }, { code: "LM", x: 14, y: 41 }, { code: "CM", x: 34, y: 41 }, { code: "CM", x: 66, y: 41 }, { code: "RM", x: 86, y: 41 }, { code: "ST", x: 50, y: 16 }] },
      "11v11_541": { category: "11v11", name: "5-4-1", positions: [{ code: "GK", x: 50, y: 90, isGk: true }, { code: "LWB", x: 14, y: 66 }, { code: "CB", x: 32, y: 74 }, { code: "CB", x: 50, y: 75 }, { code: "CB", x: 68, y: 74 }, { code: "RWB", x: 86, y: 66 }, { code: "LM", x: 14, y: 44 }, { code: "CM", x: 36, y: 44 }, { code: "CM", x: 64, y: 44 }, { code: "RM", x: 86, y: 44 }, { code: "ST", x: 50, y: 16 }] }
    }
  },

  futsal: {
    name: "Futsal",
    bgColor: "#008B9B",
    cards: { enabled: true, types: ["yellow", "red"], secondYellowBecomesRed: true, penalties: null },
    hasCategories: false,
    defaultFormation: "futsal_31",
    renderSvg: () => `
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%;">
        <g fill="none" stroke="rgba(255,255,255,0.5)" stroke-width="0.65">
          <rect x="0" y="0" width="100" height="100" />
          <line x1="0" y1="50" x2="100" y2="50" />
          <circle cx="50" cy="50" r="10" />
          <circle cx="50" cy="50" r="0.8" fill="rgba(255,255,255,0.5)" />
          <path d="M 26 0 A 16 16 0 0 0 42 16 L 58 16 A 16 16 0 0 0 74 0" />
          <circle cx="50" cy="16" r="0.75" fill="rgba(255,255,255,0.55)" />
          <circle cx="50" cy="25" r="0.75" fill="rgba(255,255,255,0.55)" />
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
      ctx.beginPath();
      ctx.arc(lx + lw / 2 - postOffset, ly, r, Math.PI, Math.PI * 0.5, true);
      ctx.lineTo(lx + lw / 2 + postOffset, ly + r);
      ctx.arc(lx + lw / 2 + postOffset, ly, r, Math.PI * 0.5, 0, true);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(lx + lw / 2 - postOffset, ly + lh, r, Math.PI, Math.PI * 1.5, false);
      ctx.lineTo(lx + lw / 2 + postOffset, ly + lh - r);
      ctx.arc(lx + lw / 2 + postOffset, ly + lh, r, Math.PI * 1.5, 0, false);
      ctx.stroke();
    },
    formations: {
      "futsal_31": { name: "3-1", positions: [{ code: "GK", x: 50, y: 88, isGk: true }, { code: "FIX", x: 50, y: 68 }, { code: "ALA", x: 22, y: 46 }, { code: "ALA", x: 78, y: 46 }, { code: "PIV", x: 50, y: 22 }] },
      "futsal_22": { name: "2-2", positions: [{ code: "GK", x: 50, y: 88, isGk: true }, { code: "FIX", x: 30, y: 64 }, { code: "FIX", x: 70, y: 64 }, { code: "ALA", x: 30, y: 30 }, { code: "ALA", x: 70, y: 30 }] },
      "futsal_40": { name: "4-0", positions: [{ code: "GK", x: 50, y: 88, isGk: true }, { code: "ALA", x: 18, y: 54 }, { code: "FIX", x: 38, y: 58 }, { code: "FIX", x: 62, y: 58 }, { code: "ALA", x: 82, y: 54 }] },
      "futsal_211": { name: "2-1-1", positions: [{ code: "GK", x: 50, y: 88, isGk: true }, { code: "FIX", x: 30, y: 70 }, { code: "FIX", x: 70, y: 70 }, { code: "ALA", x: 50, y: 46 }, { code: "PIV", x: 50, y: 22 }] }
    }
  },

  hockey: {
    name: "Hockey",
    bgColor: "#0284c7",
    cards: { enabled: true, types: ["green", "yellow", "red"], secondYellowBecomesRed: false, penalties: { greenMinutes: 2, yellowMinutes: [5, 10] } },
    hasCategories: true,
    categories: ["6v6", "8v8", "11v11"],
    defaultFormation: "11v11_433",
    renderSvg: () => `
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%;">
        <g fill="none" stroke="rgba(255,255,255,0.5)" stroke-width="0.6">
          <rect x="0" y="0" width="100" height="100" />
          <line x1="0" y1="50" x2="100" y2="50" />
          <line x1="0" y1="25" x2="100" y2="25" stroke-dasharray="2,2" />
          <line x1="0" y1="75" x2="100" y2="75" stroke-dasharray="2,2" />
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
      "6v6_221": { category: "6v6", name: "2-2-1", positions: [{ code: "GK", x: 50, y: 91, isGk: true }, { code: "LB", x: 30, y: 72 }, { code: "RB", x: 70, y: 72 }, { code: "LM", x: 30, y: 46 }, { code: "RM", x: 70, y: 46 }, { code: "CF", x: 50, y: 22 }] },
      "6v6_212": { category: "6v6", name: "2-1-2", positions: [{ code: "GK", x: 50, y: 91, isGk: true }, { code: "LB", x: 30, y: 72 }, { code: "RB", x: 70, y: 72 }, { code: "CM", x: 50, y: 48 }, { code: "LW", x: 32, y: 24 }, { code: "RW", x: 68, y: 24 }] },
      "6v6_311": { category: "6v6", name: "3-1-1", positions: [{ code: "GK", x: 50, y: 91, isGk: true }, { code: "LB", x: 22, y: 72 }, { code: "CB", x: 50, y: 74 }, { code: "RB", x: 78, y: 72 }, { code: "CM", x: 50, y: 46 }, { code: "CF", x: 50, y: 22 }] },
      "8v8_331": { category: "8v8", name: "3-3-1", positions: [{ code: "GK", x: 50, y: 91, isGk: true }, { code: "LB", x: 22, y: 72 }, { code: "CB", x: 50, y: 76 }, { code: "RB", x: 78, y: 72 }, { code: "LM", x: 22, y: 48 }, { code: "CM", x: 50, y: 48 }, { code: "RM", x: 78, y: 48 }, { code: "CF", x: 50, y: 22 }] },
      "8v8_322": { category: "8v8", name: "3-2-2", positions: [{ code: "GK", x: 50, y: 91, isGk: true }, { code: "LB", x: 22, y: 72 }, { code: "CB", x: 50, y: 76 }, { code: "RB", x: 78, y: 72 }, { code: "CM", x: 34, y: 48 }, { code: "CM", x: 66, y: 48 }, { code: "LW", x: 34, y: 24 }, { code: "RW", x: 66, y: 24 }] },
      "8v8_232": { category: "8v8", name: "2-3-2", positions: [{ code: "GK", x: 50, y: 91, isGk: true }, { code: "CB", x: 32, y: 74 }, { code: "CB", x: 68, y: 74 }, { code: "LM", x: 20, y: 48 }, { code: "CM", x: 50, y: 48 }, { code: "RM", x: 80, y: 48 }, { code: "LW", x: 34, y: 24 }, { code: "RW", x: 66, y: 24 }] },
      "11v11_433": { category: "11v11", name: "4-3-3", positions: [{ code: "GK", x: 50, y: 91, isGk: true }, { code: "LB", x: 15, y: 72 }, { code: "CB", x: 38, y: 76 }, { code: "CB", x: 62, y: 76 }, { code: "RB", x: 85, y: 72 }, { code: "LM", x: 24, y: 50 }, { code: "CM", x: 50, y: 52 }, { code: "RM", x: 76, y: 50 }, { code: "LW", x: 18, y: 24 }, { code: "CF", x: 50, y: 18 }, { code: "RW", x: 82, y: 24 }] },
      "11v11_343": { category: "11v11", name: "3-4-3", positions: [{ code: "GK", x: 50, y: 91, isGk: true }, { code: "LB", x: 24, y: 76 }, { code: "CB", x: 50, y: 78 }, { code: "RB", x: 76, y: 76 }, { code: "LM", x: 16, y: 50 }, { code: "CM", x: 38, y: 52 }, { code: "CM", x: 62, y: 52 }, { code: "RM", x: 84, y: 50 }, { code: "LW", x: 20, y: 24 }, { code: "CF", x: 50, y: 20 }, { code: "RW", x: 80, y: 24 }] },
      "11v11_3331": { category: "11v11", name: "3-3-3-1", positions: [{ code: "GK", x: 50, y: 91, isGk: true }, { code: "LB", x: 24, y: 76 }, { code: "CB", x: 50, y: 78 }, { code: "RB", x: 76, y: 76 }, { code: "LM", x: 22, y: 58 }, { code: "CM", x: 50, y: 60 }, { code: "RM", x: 78, y: 58 }, { code: "LW", x: 20, y: 38 }, { code: "CAM", x: 50, y: 40 }, { code: "RW", x: 80, y: 38 }, { code: "CF", x: 50, y: 18 }] },
      "11v11_442": { category: "11v11", name: "4-4-2", positions: [{ code: "GK", x: 50, y: 91, isGk: true }, { code: "LB", x: 15, y: 72 }, { code: "CB", x: 38, y: 76 }, { code: "CB", x: 62, y: 76 }, { code: "RB", x: 85, y: 72 }, { code: "LM", x: 16, y: 48 }, { code: "CM", x: 38, y: 52 }, { code: "CM", x: 62, y: 52 }, { code: "RM", x: 84, y: 48 }, { code: "CF", x: 36, y: 22 }, { code: "CF", x: 64, y: 22 }] },
      "11v11_532": { category: "11v11", name: "5-3-2", positions: [{ code: "GK", x: 50, y: 91, isGk: true }, { code: "LWB", x: 14, y: 68 }, { code: "CB", x: 30, y: 76 }, { code: "CB", x: 50, y: 78 }, { code: "CB", x: 70, y: 76 }, { code: "RWB", x: 86, y: 68 }, { code: "CM", x: 30, y: 48 }, { code: "CM", x: 50, y: 52 }, { code: "CM", x: 70, y: 48 }, { code: "CF", x: 36, y: 22 }, { code: "CF", x: 64, y: 22 }] }
    }
  },

  basketball: {
    name: "Basketball",
    bgColor: "#c26d2d",
    cards: { enabled: false, types: [], secondYellowBecomesRed: false, penalties: null },
    hasCategories: true,
    categories: ["4v4", "5v5"],
    defaultFormation: "5v5_5out",
    renderSvg: () => `
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%;">
        <g fill="none" stroke="rgba(255,255,255,0.55)" stroke-width="0.65">
          <rect x="0" y="0" width="100" height="100" />
          <line x1="0" y1="50" x2="100" y2="50" />
          <circle cx="50" cy="50" r="11" />
          <rect x="36" y="0" width="28" height="19" />
          <circle cx="50" cy="19" r="7" />
          <path d="M 14 0 L 14 14 A 36 30 0 0 0 86 14 L 86 0" />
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
      "4v4_4out": {
        category: "4v4",
        name: "4-Out",
        positions: [
          { code: "G", x: 34, y: 64, isGk: false },
          { code: "G", x: 66, y: 64, isGk: false },
          { code: "F", x: 18, y: 30, isGk: false },
          { code: "F", x: 82, y: 30, isGk: false }
        ]
      },
      "4v4_3out1in": {
        category: "4v4",
        name: "3-Out-1-In",
        positions: [
          { code: "PG", x: 50, y: 66, isGk: false },
          { code: "SG", x: 20, y: 48, isGk: false },
          { code: "SF", x: 80, y: 48, isGk: false },
          { code: "C", x: 50, y: 26, isGk: false }
        ]
      },
      "4v4_22": {
        category: "4v4",
        name: "2-2",
        positions: [
          { code: "PG", x: 34, y: 60, isGk: false },
          { code: "SG", x: 66, y: 60, isGk: false },
          { code: "SF", x: 34, y: 28, isGk: false },
          { code: "PF", x: 66, y: 28, isGk: false }
        ]
      },
      "5v5_5out": {
        category: "5v5",
        name: "5-Out",
        positions: [
          { code: "PG", x: 50, y: 74, isGk: false },
          { code: "SG", x: 22, y: 58, isGk: false },
          { code: "SF", x: 78, y: 58, isGk: false },
          { code: "PF", x: 16, y: 26, isGk: false },
          { code: "C", x: 84, y: 26, isGk: false }
        ]
      },
      "5v5_4out1in": {
        category: "5v5",
        name: "4-Out-1-In",
        positions: [
          { code: "PG", x: 50, y: 72, isGk: false },
          { code: "SG", x: 20, y: 54, isGk: false },
          { code: "SF", x: 80, y: 54, isGk: false },
          { code: "PF", x: 16, y: 26, isGk: false },
          { code: "C", x: 56, y: 28, isGk: false }
        ]
      },
      "5v5_14high": {
        category: "5v5",
        name: "1-4 High",
        positions: [
          { code: "PG", x: 50, y: 70, isGk: false },
          { code: "SG", x: 16, y: 46, isGk: false },
          { code: "SF", x: 38, y: 46, isGk: false },
          { code: "PF", x: 62, y: 46, isGk: false },
          { code: "C", x: 84, y: 46, isGk: false }
        ]
      },
      "5v5_horns": {
        category: "5v5",
        name: "Horns",
        positions: [
          { code: "PG", x: 50, y: 70, isGk: false },
          { code: "PF", x: 34, y: 46, isGk: false },
          { code: "C", x: 66, y: 46, isGk: false },
          { code: "SG", x: 14, y: 22, isGk: false },
          { code: "SF", x: 86, y: 22, isGk: false }
        ]
      },
      "5v5_23zone": {
        category: "5v5",
        name: "2-3-Zone",
        positions: [
          { code: "PG", x: 36, y: 56, isGk: false },
          { code: "SG", x: 64, y: 56, isGk: false },
          { code: "SF", x: 20, y: 28, isGk: false },
          { code: "C", x: 50, y: 24, isGk: false },
          { code: "PF", x: 80, y: 28, isGk: false }
        ]
      },
      "5v5_32zone": {
        category: "5v5",
        name: "3-2-Zone",
        positions: [
          { code: "SG", x: 22, y: 52, isGk: false },
          { code: "PG", x: 50, y: 58, isGk: false },
          { code: "SF", x: 78, y: 52, isGk: false },
          { code: "PF", x: 32, y: 26, isGk: false },
          { code: "C", x: 68, y: 26, isGk: false }
        ]
      }
    }
  },

  handball: {
    name: "Handball",
    bgColor: "#2563eb",
    cards: { enabled: true, types: ["yellow", "red"], secondYellowBecomesRed: true, penalties: null },
    hasCategories: false,
    defaultFormation: "handball_60",
    renderSvg: () => `
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%;">
        <g fill="none" stroke="rgba(255,255,255,0.5)" stroke-width="0.65">
          <rect x="0" y="0" width="100" height="100" />
          <line x1="0" y1="50" x2="100" y2="50" />
          <circle cx="50" cy="50" r="8" />
          <path d="M 24 0 A 18 16 0 0 0 42 16 L 58 16 A 18 16 0 0 0 76 0" />
          <path d="M 14 0 A 26 24 0 0 0 42 24 L 58 24 A 26 24 0 0 0 86 0" stroke-dasharray="2,2" />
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
      "handball_60": {
        name: "6-0",
        positions: [
          { code: "GK", x: 50, y: 90, isGk: true },
          { code: "LW", x: 14, y: 66 }, { code: "LB", x: 32, y: 72 }, { code: "CB", x: 50, y: 74 }, { code: "RB", x: 68, y: 72 }, { code: "RW", x: 86, y: 66 },
          { code: "PV", x: 50, y: 34 }
        ]
      },
      "handball_51": {
        name: "5-1",
        positions: [
          { code: "GK", x: 50, y: 90, isGk: true },
          { code: "LW", x: 14, y: 68 }, { code: "LB", x: 32, y: 74 }, { code: "RB", x: 68, y: 74 }, { code: "RW", x: 86, y: 68 },
          { code: "CB", x: 50, y: 54 }, { code: "PV", x: 50, y: 32 }
        ]
      },
      "handball_321": {
        name: "3-2-1",
        positions: [
          { code: "GK", x: 50, y: 90, isGk: true },
          { code: "LW", x: 20, y: 74 }, { code: "CB", x: 50, y: 76 }, { code: "RW", x: 80, y: 74 },
          { code: "LB", x: 32, y: 56 }, { code: "RB", x: 68, y: 56 },
          { code: "PV", x: 50, y: 32 }
        ]
      },
      "handball_42": {
        name: "4-2",
        positions: [
          { code: "GK", x: 50, y: 90, isGk: true },
          { code: "LW", x: 16, y: 72 }, { code: "LB", x: 36, y: 74 }, { code: "RB", x: 64, y: 74 }, { code: "RW", x: 84, y: 72 },
          { code: "CB", x: 36, y: 46 }, { code: "PV", x: 64, y: 46 }
        ]
      },
      "handball_33": {
        name: "3-3",
        positions: [
          { code: "GK", x: 50, y: 90, isGk: true },
          { code: "LB", x: 24, y: 68 }, { code: "CB", x: 50, y: 70 }, { code: "RB", x: 76, y: 68 },
          { code: "LW", x: 18, y: 36 }, { code: "PV", x: 50, y: 30 }, { code: "RW", x: 82, y: 36 }
        ]
      }
    }
  },

  netball: {
    name: "Netball",
    bgColor: "#15803d",
    cards: { enabled: true, types: ["yellow", "red"], secondYellowBecomesRed: true, penalties: null },
    hasCategories: false,
    defaultFormation: "netball_7v7",
    renderSvg: () => `
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%;">
        <g fill="none" stroke="rgba(255,255,255,0.5)" stroke-width="0.65">
          <rect x="0" y="0" width="100" height="100" />
          <line x1="0" y1="33.33" x2="100" y2="33.33" />
          <line x1="0" y1="66.67" x2="100" y2="66.67" />
          <circle cx="50" cy="50" r="6" />
          <path d="M 32 0 A 18 15 0 0 0 68 0" />
          <path d="M 32 100 A 18 15 0 0 1 68 100" />
        </g>
      </svg>`,
    drawCanvas: (ctx, lx, ly, lw, lh) => {
      ctx.strokeRect(lx, ly, lw, lh);
      ctx.beginPath(); ctx.moveTo(lx, ly + lh / 3); ctx.lineTo(lx + lw, ly + lh / 3); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(lx, ly + (lh * 2) / 3); ctx.lineTo(lx + lw, ly + (lh * 2) / 3); ctx.stroke();
      ctx.beginPath(); ctx.arc(lx + lw / 2, ly + lh / 2, lw * 0.06, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(lx + lw / 2, ly, lw * 0.18, 0, Math.PI, false); ctx.stroke();
      ctx.beginPath(); ctx.arc(lx + lw / 2, ly + lh, lw * 0.18, Math.PI, Math.PI * 2, false); ctx.stroke();
    },
    formations: {
      "netball_7v7": {
        name: "7v7 Standard",
        positions: [
          { code: "GS", x: 50, y: 14, isGk: false },
          { code: "GA", x: 34, y: 27, isGk: false },
          { code: "WA", x: 66, y: 27, isGk: false },
          { code: "C",  x: 50, y: 50, isGk: false },
          { code: "WD", x: 34, y: 73, isGk: false },
          { code: "GD", x: 66, y: 73, isGk: false },
          { code: "GK", x: 50, y: 86, isGk: true }
        ]
      }
    }
  }
};
