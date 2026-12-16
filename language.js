const LANG_STORAGE_KEY = "daPitchLangV1";

const SUPPORTED_LANGUAGES = [
  { code: "en", label: "English" },
  { code: "es", label: "Español" },
  { code: "pt", label: "Português" },
  { code: "de", label: "Deutsch" },
  { code: "nl", label: "Nederlands" }
];

const TRANSLATIONS = {
  en: {
// In TRANSLATIONS.en:
sportFootball: "Football",
sportFutsal: "Futsal",
sportHockey: "Hockey",
sportBasketball: "Basketball",
sportHandball: "Handball",
sportNetball: "Netball",
    
    // Navigation & subtabs
    navSetup: "Setup",
    navMatch: "Match",
    navStats: "Stats",
    subtabThisMatch: "This Match",
    subtabSeason: "Season",

    // Match clock & status
    statusReady: "Ready",
    statusLive: "Live",
    statusPaused: "Paused",
    statusFullTime: "Full Time",
    defaultTeamName: "My Team",
    defaultOpponentName: "Opponent",

    // Setup tab
    setupSectionSportFormation: "1. Sport & Formation",
    setupSportLabel: "Sport",
    setupFormatLabel: "Format",
    setupFormationLabel: "Formation",
    setupSectionClubTeam: "2. Club & Team",
    homeLabel: "Home",
    awayLabel: "Away",
    clubLabel: "Club",
    teamLabel: "Team",
    oppClubLabel: "Opponent Club (optional)",
    oppTeamLabel: "Opponent Team (optional)",
    optionalPlaceholder: "Optional",
    setupSectionSquad: "3. Squad & Availability",
    availableLabel: "Available",
    absentLabel: "Absent",
    noAvailablePlayers: "No available players",
    noAbsentPlayers: "No players absent",
    newPlayerPlaceholder: "New player name...",
    addBtn: "Add",
    manageSquadBtn: "Manage Squad",
    simSpeedTitle: "Simulation Speed",
    simSpeedBtn: "⚡ 30x Speed: {state}",
    onLabel: "ON",
    offLabel: "OFF",
    helpTitle: "Help",
    supportBtn: "💬 Support",
    websiteBtn: "🌐 Da Pitch Website",
    privacyBtn: "🔒 Privacy Statement",
    reviewBtn: "⭐ Leave a Review",
    infoTitle: "Info",
    aboutTitlePrefix: "About Da",
    developedBy: "Developed by Daniel van Soest",
    versionPrefix: "Version {version}",
    whatsNewTitle: "What's New",

    // Match & Stats
    matchOverview: "Match Overview",
    scoreProgression: "Score Progression",
    playingTime: "Playing Time",
    shareOverview: "Share Overview",
    saveMatch: "Save Match",
    savedCheck: "Saved ✓",
    noGoalsYet: "No goals recorded yet",
    noPlayers: "No players",
    clockLine: "Clock: {time} · {status}",

    // Season stats
    seasonResultsTitle: "1. Results ({count} {matchWord})",
    matchSingular: "Match",
    matchPlural: "Matches",
    wonLabel: "Won",
    drawLabel: "Draw",
    lostLabel: "Lost",
    seasonTotalGoalsTitle: "2. Total Goals Per Season",
    seasonAvgGoalsTitle: "3. Avg Goals Per Match",
    scoredLabel: "Scored",
    concededLabel: "Conceded",
    diffSuffix: "{val} diff",
    netAverageLabel: "Net average",
    perMatchSuffix: "{val} per match",
    top5ScorersTitle: "4. Top 5 Scorers",
    top5AssistsTitle: "5. Top 5 Assists",
    noAssistsYet: "No assists recorded yet",
    totalPlayingTimeTitle: "6. Total Playing Time",
    noSavedMinutesYet: "No saved match minutes yet",
    savedMatchesTitle: "7. Saved Matches",
    noSavedMatchesYet: "No saved matches yet",

    // Modals & prompts
    selectFormationTitle: "Select Formation",
    closeBtn: "Close",
    saveBtn: "Save",
    goalModalTitle: "Goal {team}",
    opponentScoreTitle: "Opponent Score",
    selectScorerBtn: "Select Scorer",
    selectAssistBtn: "Select Assist",
    assistNone: "None",
    goalPickerStatus: "Scorer: {scorer} · Assist: {assist}",
    saveGoalBtn: "Save Goal",
    savePointsBtn: "+{pts} Save Points",
    removeLastGoalBtn: "Remove Last Goal",
    addOppGoalBtn: "+1 Opponent Goal",
    addLineupBlockTitle: "+ Add Line-Up Block",
    selectMinuteForLineup: "Select minute for this line-up:",
    minuteValue: "{min} min",
    addLineupBlockBtn: "Add Line-Up Block",
    removeLineupBlockTitle: "Remove Line-Up Block",
    deleteSelectedBlockBtn: "Delete Selected Block",
    minuteLabel: "Minute {min}",
    playersCount: "{count} players",
    supportModalTitle: "Support",
    supportMessage: "Do you have a question, feedback, or just want to get in touch?",
    confirmDeleteMatch: "Delete this saved match from season stats?",
    confirmDeleteAllMatches: "Delete all saved matches from season stats?",
    confirmDeleteLineup: "Are you sure you want to delete the line-up at minute {min}?",
    alertKeepOneLineup: "You must keep at least 1 line-up block.",

    //share
    shareLineupSubtitle: "Line-Up • Minute {min}'",
    shareLineupFilePrefix: "LineUp",
    shareMatchTitle: "Match Overview",
    shareMatchFilePrefix: "MatchStats",
    sharePlayingTimeTitle: "Playing Time • {team}",
    sharePlayingTimeFilePrefix: "PlayingTime",

celebrationTitle: "Goal Celebration",
  celebrationBtn: "Celebration: {state}",

 
  },

  nl: {
// In TRANSLATIONS.nl:
sportFootball: "Voetbal",
sportFutsal: "Zaalvoetbal",
sportHockey: "Hockey",
sportBasketball: "Basketbal",
sportHandball: "Handbal",
sportNetball: "Netbal",
    
    // Navigation & subtabs
    navSetup: "Setup",
    navMatch: "Match",
    navStats: "Stats",
    subtabThisMatch: "Deze wedstrijd",
    subtabSeason: "Seizoen",

    // Match clock & status
    statusReady: "Klaar",
    statusLive: "Live",
    statusPaused: "Pauze",
    statusFullTime: "Afgelopen",
    defaultTeamName: "Mijn team",
    defaultOpponentName: "Tegenstander",

    // Setup tab
    setupSectionSportFormation: "1. Sport & Format",
    setupSportLabel: "Sport",
    setupFormatLabel: "Spelvorm",
    setupFormationLabel: "Formatie",
    setupSectionClubTeam: "2. Club & Team",
    homeLabel: "Thuis",
    awayLabel: "Uit",
    clubLabel: "Club",
    teamLabel: "Team",
    oppClubLabel: "Club tegenstander (optioneel)",
    oppTeamLabel: "Team tegenstander (optioneel)",
    optionalPlaceholder: "Optioneel",
    setupSectionSquad: "3. Selectie & Beschikbaarheid",
    availableLabel: "Beschikbaar",
    absentLabel: "Afwezig",
    noAvailablePlayers: "Geen beschikbare spelers",
    noAbsentPlayers: "Geen afwezige spelers",
    newPlayerPlaceholder: "Nieuwe speler...",
    addBtn: "Toevoegen",
    manageSquadBtn: "Selectie beheren",
    simSpeedTitle: "Simulatiesnelheid",
    simSpeedBtn: "⚡ 30x Snelheid: {state}",
    onLabel: "AAN",
    offLabel: "UIT",
    helpTitle: "Help",
    supportBtn: "💬 Support",
    websiteBtn: "🌐 Da Pitch Website",
    privacyBtn: "🔒 Privacyverklaring",
    reviewBtn: "⭐ Laat een review achter",
    infoTitle: "Info",
    aboutTitlePrefix: "Over",
    developedBy: "Ontwikkelt door Daniel van Soest",
    versionPrefix: "Versie {version}",
    whatsNewTitle: "Nieuw",

    // Match & Stats
    matchOverview: "Wedstrijdoverzicht",
    scoreProgression: "Scoreverloop",
    playingTime: "Speeltijd",
    shareOverview: "Deel overzicht",
    saveMatch: "Wedstrijd opslaan",
    savedCheck: "Opgeslagen ✓",
    noGoalsYet: "Nog geen doelpunten genoteerd",
    noPlayers: "Geen spelers",
    clockLine: "Klok: {time} · {status}",

    // Season stats
    seasonResultsTitle: "1. Resultaten ({count} {matchWord})",
    matchSingular: "Wedstrijd",
    matchPlural: "Wedstrijden",
    wonLabel: "Gewonnen",
    drawLabel: "Gelijk",
    lostLabel: "Verloren",
    seasonTotalGoalsTitle: "2. Totaal doelpunten per seizoen",
    seasonAvgGoalsTitle: "3. Gem. doelpunten per wedstrijd",
    scoredLabel: "Voor",
    concededLabel: "Tegen",
    diffSuffix: "{val} saldo",
    netAverageLabel: "Gemiddeld saldo",
    perMatchSuffix: "{val} per wedstrijd",
    top5ScorersTitle: "4. Top 5 scorers",
    top5AssistsTitle: "5. Top 5 assists",
    noAssistsYet: "Nog geen assists genoteerd",
    totalPlayingTimeTitle: "6. Totale speeltijd",
    noSavedMinutesYet: "Nog geen opgeslagen speelminuten",
    savedMatchesTitle: "7. Opgeslagen wedstrijden",
    noSavedMatchesYet: "Nog geen opgeslagen wedstrijden",

    // Modals & prompts
    selectFormationTitle: "Kies formatie",
    closeBtn: "Sluiten",
    saveBtn: "Opslaan",
    goalModalTitle: "Doelpunt {team}",
    opponentScoreTitle: "Score tegenstander",
    selectScorerBtn: "Kies maker",
    selectAssistBtn: "Kies assist",
    assistNone: "Geen",
    goalPickerStatus: "Maker: {scorer} · Assist: {assist}",
    saveGoalBtn: "Doelpunt opslaan",
    savePointsBtn: "+{pts} Punten opslaan",
    removeLastGoalBtn: "Verwijder laatste doelpunt",
    addOppGoalBtn: "+1 Doelpunt tegenstander",
    addLineupBlockTitle: "+ Opstellingsblok toevoegen",
    selectMinuteForLineup: "Kies minuut voor deze opstelling:",
    minuteValue: "{min} min",
    addLineupBlockBtn: "Opstellingsblok toevoegen",
    removeLineupBlockTitle: "Opstellingsblok verwijderen",
    deleteSelectedBlockBtn: "Geselecteerd blok verwijderen",
    minuteLabel: "Minuut {min}",
    playersCount: "{count} spelers",
    supportModalTitle: "Support",
    supportMessage: "Heb je een vraag, feedback of wil je contact opnemen?",
    confirmDeleteMatch: "Deze opgeslagen wedstrijd uit de seizoensstatistieken verwijderen?",
    confirmDeleteAllMatches: "Alle opgeslagen wedstrijden uit de seizoensstatistieken verwijderen?",
    confirmDeleteLineup: "Weet je zeker dat je de opstelling bij minuut {min} wilt verwijderen?",
    alertKeepOneLineup: "Je moet minimaal 1 opstellingsblok behouden.",

    //share
    shareLineupSubtitle: "Opstelling • Minuut {min}'",
    shareLineupFilePrefix: "Opstelling",
    shareMatchTitle: "Wedstrijdoverzicht",
    shareMatchFilePrefix: "WedstrijdStats",
    sharePlayingTimeTitle: "Speeltijd • {team}",
    sharePlayingTimeFilePrefix: "Speeltijd",

celebrationTitle: "Doelpuntviering",
  celebrationBtn: "Doelpuntviering: {state}",

    
  }
};

let currentLang = "en";
let langMenuOpen = false;

function loadLanguage() {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved && TRANSLATIONS[saved]) {
      currentLang = saved;
    }
  } catch (e) {}
  document.documentElement.lang = currentLang;
}

function setLanguage(langCode) {
  if (!TRANSLATIONS[langCode]) return;
  currentLang = langCode;
  langMenuOpen = false;
  document.documentElement.lang = langCode;
  try {
    localStorage.setItem(LANG_STORAGE_KEY, langCode);
  } catch (e) {}
  if (typeof renderAll === "function") {
    renderAll();
  }
}

function toggleLangMenu(event) {
  if (event) event.stopPropagation();
  langMenuOpen = !langMenuOpen;
  if (typeof renderHeader === "function") {
    renderHeader();
  }
}

function closeLangMenu() {
  if (!langMenuOpen) return;
  langMenuOpen = false;
  if (typeof renderHeader === "function") {
    renderHeader();
  }
}

function t(key, vars = {}) {
  const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
  const fallback = TRANSLATIONS.en[key] ?? key;
  let text = dict[key] ?? fallback;
  Object.entries(vars).forEach(([k, v]) => {
    text = text.replaceAll(`{${k}}`, String(v));
  });
  return text;
}

function getStatusLabel(statusValue) {
  if (statusValue === "Live") return t("statusLive");
  if (statusValue === "Paused") return t("statusPaused");
  if (statusValue === "Full Time") return t("statusFullTime");
  return t("statusReady");
}

function getSportName(sportKey) {
  const keyMap = {
    football: "sportFootball",
    futsal: "sportFutsal",
    hockey: "sportHockey",
    basketball: "sportBasketball",
    handball: "sportHandball",
    netball: "sportNetball"
  };
  const fallbackName =
    (typeof SPORTS_CONFIG !== "undefined" && SPORTS_CONFIG[sportKey] && SPORTS_CONFIG[sportKey].name) ||
    sportKey;
  const i18nKey = keyMap[sportKey];
  if (!i18nKey) return fallbackName;
  const translated = t(i18nKey);
  return translated === i18nKey ? fallbackName : translated;
}


function getFlagSvg(code) {
  switch (code) {
    case "es":
      return `<svg viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="6" y="0" fill="#aa151b"/><rect width="24" height="12" y="6" fill="#f1bf00"/><rect width="24" height="6" y="18" fill="#aa151b"/></svg>`;
    case "pt":
      return `<svg viewBox="0 0 24 24" aria-hidden="true"><rect width="9" height="24" x="0" fill="#006600"/><rect width="15" height="24" x="9" fill="#ff0000"/><circle cx="9" cy="12" r="4.5" fill="#ffcc00"/></svg>`;
    case "de":
      return `<svg viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="8" y="0" fill="#000000"/><rect width="24" height="8" y="8" fill="#dd0000"/><rect width="24" height="8" y="16" fill="#ffce00"/></svg>`;
    case "nl":
      return `<svg viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="8" y="0" fill="#ae1c28"/><rect width="24" height="8" y="8" fill="#ffffff"/><rect width="24" height="8" y="16" fill="#21468b"/></svg>`;
    case "en":
    default:
      return `<svg viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" fill="#012169"/><path d="M0,0 L24,24 M24,0 L0,24" stroke="#ffffff" stroke-width="4"/><path d="M0,0 L24,24 M24,0 L0,24" stroke="#c8102e" stroke-width="2"/><path d="M12,0 V24 M0,12 H24" stroke="#ffffff" stroke-width="6"/><path d="M12,0 V24 M0,12 H24" stroke="#c8102e" stroke-width="3.5"/></svg>`;
  }
}
