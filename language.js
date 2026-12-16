const LANG_STORAGE_KEY = "daPitchLangV1";

const SUPPORTED_LANGUAGES = [
  { code: "en", label: "English" },
  { code: "es", label: "Español" },
  { code: "pt", label: "Português" },
   { code: "fr", label: "Français" },
   { code: "it", label: "Italiano" },
  { code: "de", label: "Deutsch" },
  { code: "nl", label: "Nederlands" },
 
  { code: "id", label: "Bahasa Indonesia" },
 
];

const TRANSLATIONS = {
  en: {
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
    celebrationTitle: "Goal Celebration",
    celebrationBtn: "Celebration: {state}",
    onLabel: "ON",
    offLabel: "OFF",
    helpTitle: "Help",
    supportBtn: "💬 Support",
    websiteBtn: "🌐 Da Pitch Website",
    privacyBtn: "🔒 Privacy Statement",
    reviewBtn: "⭐ Leave a Review",
    infoTitle: "Info",
    aboutTitlePrefix: "About",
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

    // Share
    shareLineupSubtitle: "Line-Up • Minute {min}'",
    shareLineupFilePrefix: "LineUp",
    shareMatchTitle: "Match Overview",
    shareMatchFilePrefix: "MatchStats",
    sharePlayingTimeTitle: "Playing Time • {team}",
    sharePlayingTimeFilePrefix: "PlayingTime"
  },

  es: {
    sportFootball: "Fútbol",
    sportFutsal: "Fútbol sala",
    sportHockey: "Hockey",
    sportBasketball: "Baloncesto",
    sportHandball: "Balonmano",
    sportNetball: "Netball",

    // Navigation & subtabs
    navSetup: "Setup",
    navMatch: "Partido",
    navStats: "Stats",
    subtabThisMatch: "Este partido",
    subtabSeason: "Temporada",

    // Match clock & status
    statusReady: "Listo",
    statusLive: "En juego",
    statusPaused: "Pausado",
    statusFullTime: "Final",
    defaultTeamName: "Mi Equipo",
    defaultOpponentName: "Rival",

    // Setup tab
    setupSectionSportFormation: "1. Deporte y formación",
    setupSportLabel: "Deporte",
    setupFormatLabel: "Formato",
    setupFormationLabel: "Formación",
    setupSectionClubTeam: "2. Club y equipo",
    homeLabel: "Local",
    awayLabel: "Visitante",
    clubLabel: "Club",
    teamLabel: "Equipo",
    oppClubLabel: "Club rival (opcional)",
    oppTeamLabel: "Equipo rival (opcional)",
    optionalPlaceholder: "Opcional",
    setupSectionSquad: "3. Plantilla y disponibilidad",
    availableLabel: "Disponibles",
    absentLabel: "Ausentes",
    noAvailablePlayers: "No hay jugadores disponibles",
    noAbsentPlayers: "No hay jugadores ausentes",
    newPlayerPlaceholder: "Nombre del jugador...",
    addBtn: "Añadir",
    manageSquadBtn: "Gestionar plantilla",
    simSpeedTitle: "Velocidad de simulación",
    simSpeedBtn: "⚡ Velocidad x30: {state}",
    celebrationTitle: "Celebración de gol",
    celebrationBtn: "Celebración: {state}",
    onLabel: "ACTIVADO",
    offLabel: "DESACTIVADO",
    helpTitle: "Ayuda",
    supportBtn: "💬 Soporte",
    websiteBtn: "🌐 Sitio web de Da Pitch",
    privacyBtn: "🔒 Política de privacidad",
    reviewBtn: "⭐ Dejar una reseña",
    infoTitle: "Info",
    aboutTitlePrefix: "Acerca de",
    developedBy: "Desarrollado por Daniel van Soest",
    versionPrefix: "Versión {version}",
    whatsNewTitle: "Novedades",

    // Match & Stats
    matchOverview: "Resumen del partido",
    scoreProgression: "Progresión del marcador",
    playingTime: "Minutos jugados",
    shareOverview: "Compartir resumen",
    saveMatch: "Guardar partido",
    savedCheck: "Guardado ✓",
    noGoalsYet: "Aún no hay goles registrados",
    noPlayers: "Sin jugadores",
    clockLine: "Reloj: {time} · {status}",

    // Season stats
    seasonResultsTitle: "1. Resultados ({count} {matchWord})",
    matchSingular: "Partido",
    matchPlural: "Partidos",
    wonLabel: "Ganados",
    drawLabel: "Empates",
    lostLabel: "Perdidos",
    seasonTotalGoalsTitle: "2. Goles totales por temporada",
    seasonAvgGoalsTitle: "3. Promedio de goles por partido",
    scoredLabel: "A favor",
    concededLabel: "En contra",
    diffSuffix: "Dif: {val}",
    netAverageLabel: "Promedio neto",
    perMatchSuffix: "{val} por partido",
    top5ScorersTitle: "4. Top 5 goleadores",
    top5AssistsTitle: "5. Top 5 asistencias",
    noAssistsYet: "Aún no hay asistencias registradas",
    totalPlayingTimeTitle: "6. Minutos totales jugados",
    noSavedMinutesYet: "Aún no hay minutos guardados",
    savedMatchesTitle: "7. Partidos guardados",
    noSavedMatchesYet: "Aún no hay partidos guardados",

    // Modals & prompts
    selectFormationTitle: "Elegir formación",
    closeBtn: "Cerrar",
    saveBtn: "Guardar",
    goalModalTitle: "Gol {team}",
    opponentScoreTitle: "Marcador rival",
    selectScorerBtn: "Elegir goleador",
    selectAssistBtn: "Elegir asistencia",
    assistNone: "Ninguna",
    goalPickerStatus: "Goleador: {scorer} · Asistencia: {assist}",
    saveGoalBtn: "Guardar gol",
    savePointsBtn: "+{pts} Guardar puntos",
    removeLastGoalBtn: "Eliminar último gol",
    addOppGoalBtn: "+1 Gol rival",
    addLineupBlockTitle: "+ Añadir bloque de alineación",
    selectMinuteForLineup: "Elige el minuto de esta alineación:",
    minuteValue: "{min} min",
    addLineupBlockBtn: "Añadir bloque",
    removeLineupBlockTitle: "Eliminar bloque de alineación",
    deleteSelectedBlockBtn: "Eliminar bloque seleccionado",
    minuteLabel: "Minuto {min}",
    playersCount: "{count} jugadores",
    supportModalTitle: "Soporte",
    supportMessage: "¿Tienes una pregunta, comentarios o quieres ponerte en contacto?",
    confirmDeleteMatch: "¿Eliminar este partido guardado de las estadísticas de temporada?",
    confirmDeleteAllMatches: "¿Eliminar todos los partidos guardados de las estadísticas de temporada?",
    confirmDeleteLineup: "¿Seguro que quieres eliminar la alineación del minuto {min}?",
    alertKeepOneLineup: "Debes conservar al menos 1 bloque de alineación.",

    // Share
    shareLineupSubtitle: "Alineación • Minuto {min}'",
    shareLineupFilePrefix: "Alineacion",
    shareMatchTitle: "Resumen del partido",
    shareMatchFilePrefix: "EstadisticasPartido",
    sharePlayingTimeTitle: "Minutos jugados • {team}",
    sharePlayingTimeFilePrefix: "MinutosJugados"
  },

  pt: {
    sportFootball: "Futebol",
    sportFutsal: "Futsal",
    sportHockey: "Hóquei",
    sportBasketball: "Basquetebol",
    sportHandball: "Andebol",
    sportNetball: "Netball",

    // Navigation & subtabs
    navSetup: "Setup",
    navMatch: "Jogo",
    navStats: "Stats",
    subtabThisMatch: "Este jogo",
    subtabSeason: "Época",

    // Match clock & status
    statusReady: "Pronto",
    statusLive: "A decorrer",
    statusPaused: "Em pausa",
    statusFullTime: "Fim de jogo",
    defaultTeamName: "Minha Equipa",
    defaultOpponentName: "Adversário",

    // Setup tab
    setupSectionSportFormation: "1. Modalidade e formação",
    setupSportLabel: "Modalidade",
    setupFormatLabel: "Formato",
    setupFormationLabel: "Formação",
    setupSectionClubTeam: "2. Clube e equipa",
    homeLabel: "Casa",
    awayLabel: "Fora",
    clubLabel: "Clube",
    teamLabel: "Equipa",
    oppClubLabel: "Clube adversário (opcional)",
    oppTeamLabel: "Equipa adversária (opcional)",
    optionalPlaceholder: "Opcional",
    setupSectionSquad: "3. Plantel e disponibilidade",
    availableLabel: "Disponíveis",
    absentLabel: "Ausentes",
    noAvailablePlayers: "Sem jogadores disponíveis",
    noAbsentPlayers: "Sem jogadores ausentes",
    newPlayerPlaceholder: "Nome do jogador...",
    addBtn: "Adicionar",
    manageSquadBtn: "Gerir plantel",
    simSpeedTitle: "Velocidade de simulação",
    simSpeedBtn: "⚡ Velocidade x30: {state}",
    celebrationTitle: "Festejo de golo",
    celebrationBtn: "Festejo: {state}",
    onLabel: "LIGADO",
    offLabel: "DESLIGADO",
    helpTitle: "Ajuda",
    supportBtn: "💬 Suporte",
    websiteBtn: "🌐 Website Da Pitch",
    privacyBtn: "🔒 Política de privacidade",
    reviewBtn: "⭐ Deixar uma avaliação",
    infoTitle: "Info",
    aboutTitlePrefix: "Sobre",
    developedBy: "Desenvolvido por Daniel van Soest",
    versionPrefix: "Versão {version}",
    whatsNewTitle: "Novidades",

    // Match & Stats
    matchOverview: "Resumo do jogo",
    scoreProgression: "Evolução do resultado",
    playingTime: "Tempo de jogo",
    shareOverview: "Partilhar resumo",
    saveMatch: "Guardar jogo",
    savedCheck: "Guardado ✓",
    noGoalsYet: "Ainda não há golos registados",
    noPlayers: "Sem jogadores",
    clockLine: "Cronómetro: {time} · {status}",

    // Season stats
    seasonResultsTitle: "1. Resultados ({count} {matchWord})",
    matchSingular: "Jogo",
    matchPlural: "Jogos",
    wonLabel: "Vitórias",
    drawLabel: "Empates",
    lostLabel: "Derrotas",
    seasonTotalGoalsTitle: "2. Total de golos por época",
    seasonAvgGoalsTitle: "3. Média de golos por jogo",
    scoredLabel: "Marcados",
    concededLabel: "Sofridos",
    diffSuffix: "Dif: {val}",
    netAverageLabel: "Média líquida",
    perMatchSuffix: "{val} por jogo",
    top5ScorersTitle: "4. Top 5 marcadores",
    top5AssistsTitle: "5. Top 5 assistências",
    noAssistsYet: "Ainda não há assistências registadas",
    totalPlayingTimeTitle: "6. Tempo total de jogo",
    noSavedMinutesYet: "Ainda não há minutos guardados",
    savedMatchesTitle: "7. Jogos guardados",
    noSavedMatchesYet: "Ainda não há jogos guardados",

    // Modals & prompts
    selectFormationTitle: "Selecionar formação",
    closeBtn: "Fechar",
    saveBtn: "Guardar",
    goalModalTitle: "Golo {team}",
    opponentScoreTitle: "Resultado adversário",
    selectScorerBtn: "Escolher marcador",
    selectAssistBtn: "Escolher assistência",
    assistNone: "Nenhuma",
    goalPickerStatus: "Marcador: {scorer} · Assistência: {assist}",
    saveGoalBtn: "Guardar golo",
    savePointsBtn: "+{pts} Guardar pontos",
    removeLastGoalBtn: "Remover último golo",
    addOppGoalBtn: "+1 Golo adversário",
    addLineupBlockTitle: "+ Adicionar bloco de onze",
    selectMinuteForLineup: "Escolhe o minuto deste bloco:",
    minuteValue: "{min} min",
    addLineupBlockBtn: "Adicionar bloco",
    removeLineupBlockTitle: "Remover bloco de onze",
    deleteSelectedBlockBtn: "Eliminar bloco selecionado",
    minuteLabel: "Minuto {min}",
    playersCount: "{count} jogadores",
    supportModalTitle: "Suporte",
    supportMessage: "Tens alguma dúvida, feedback ou queres entrar em contacto?",
    confirmDeleteMatch: "Eliminar este jogo guardado das estatísticas da época?",
    confirmDeleteAllMatches: "Eliminar todos os jogos guardados das estatísticas da época?",
    confirmDeleteLineup: "Tens a certeza de que queres eliminar o bloco do minuto {min}?",
    alertKeepOneLineup: "Tens de manter pelo menos 1 bloco de onze.",

    // Share
    shareLineupSubtitle: "Onze • Minuto {min}'",
    shareLineupFilePrefix: "Onze",
    shareMatchTitle: "Resumo do jogo",
    shareMatchFilePrefix: "EstatisticasJogo",
    sharePlayingTimeTitle: "Tempo de jogo • {team}",
    sharePlayingTimeFilePrefix: "TempoDeJogo"
  },

  de: {
    sportFootball: "Fußball",
    sportFutsal: "Futsal",
    sportHockey: "Hockey",
    sportBasketball: "Basketball",
    sportHandball: "Handball",
    sportNetball: "Netball",

    // Navigation & subtabs
    navSetup: "Setup",
    navMatch: "Spiel",
    navStats: "Stats",
    subtabThisMatch: "Dieses Spiel",
    subtabSeason: "Saison",

    // Match clock & status
    statusReady: "Bereit",
    statusLive: "Live",
    statusPaused: "Pausiert",
    statusFullTime: "Abpfiff",
    defaultTeamName: "Mein Team",
    defaultOpponentName: "Gegner",

    // Setup tab
    setupSectionSportFormation: "1. Sportart & Formation",
    setupSportLabel: "Sportart",
    setupFormatLabel: "Format",
    setupFormationLabel: "Formation",
    setupSectionClubTeam: "2. Verein & Team",
    homeLabel: "Heim",
    awayLabel: "Auswärts",
    clubLabel: "Verein",
    teamLabel: "Team",
    oppClubLabel: "Gegnerverein (optional)",
    oppTeamLabel: "Gegnerteam (optional)",
    optionalPlaceholder: "Optional",
    setupSectionSquad: "3. Kader & Verfügbarkeit",
    availableLabel: "Verfügbar",
    absentLabel: "Abwesend",
    noAvailablePlayers: "Keine verfügbaren Spieler",
    noAbsentPlayers: "Keine abwesenden Spieler",
    newPlayerPlaceholder: "Spielername...",
    addBtn: "Hinzufügen",
    manageSquadBtn: "Kader verwalten",
    simSpeedTitle: "Simulationsgeschwindigkeit",
    simSpeedBtn: "⚡ 30x Tempo: {state}",
    celebrationTitle: "Torjubel",
    celebrationBtn: "Torjubel: {state}",
    onLabel: "AN",
    offLabel: "AUS",
    helpTitle: "Hilfe",
    supportBtn: "💬 Support",
    websiteBtn: "🌐 Da Pitch Webseite",
    privacyBtn: "🔒 Datenschutzerklärung",
    reviewBtn: "⭐ Bewertung abgeben",
    infoTitle: "Info",
    aboutTitlePrefix: "Über",
    developedBy: "Entwickelt von Daniel van Soest",
    versionPrefix: "Version {version}",
    whatsNewTitle: "Neuigkeiten",

    // Match & Stats
    matchOverview: "Spielübersicht",
    scoreProgression: "Spielverlauf",
    playingTime: "Spielzeit",
    shareOverview: "Übersicht teilen",
    saveMatch: "Spiel speichern",
    savedCheck: "Gespeichert ✓",
    noGoalsYet: "Noch keine Tore erfasst",
    noPlayers: "Keine Spieler",
    clockLine: "Uhr: {time} · {status}",

    // Season stats
    seasonResultsTitle: "1. Ergebnisse ({count} {matchWord})",
    matchSingular: "Spiel",
    matchPlural: "Spiele",
    wonLabel: "Siege",
    drawLabel: "Unentschieden",
    lostLabel: "Niederlagen",
    seasonTotalGoalsTitle: "2. Gesamttore pro Saison",
    seasonAvgGoalsTitle: "3. Torschnitt pro Spiel",
    scoredLabel: "Erzielt",
    concededLabel: "Kassiert",
    diffSuffix: "Diff: {val}",
    netAverageLabel: "Nettoschnitt",
    perMatchSuffix: "{val} pro Spiel",
    top5ScorersTitle: "4. Top 5 Torschützen",
    top5AssistsTitle: "5. Top 5 Vorlagengeber",
    noAssistsYet: "Noch keine Vorlagen erfasst",
    totalPlayingTimeTitle: "6. Gesamte Spielzeit",
    noSavedMinutesYet: "Noch keine Spielminuten gespeichert",
    savedMatchesTitle: "7. Gespeicherte Spiele",
    noSavedMatchesYet: "Noch keine Spiele gespeichert",

    // Modals & prompts
    selectFormationTitle: "Formation wählen",
    closeBtn: "Schließen",
    saveBtn: "Speichern",
    goalModalTitle: "Tor {team}",
    opponentScoreTitle: "Gegnerstand",
    selectScorerBtn: "Torschütze wählen",
    selectAssistBtn: "Vorlage wählen",
    assistNone: "Keine",
    goalPickerStatus: "Torschütze: {scorer} · Vorlage: {assist}",
    saveGoalBtn: "Tor speichern",
    savePointsBtn: "+{pts} Punkte speichern",
    removeLastGoalBtn: "Letztes Tor entfernen",
    addOppGoalBtn: "+1 Gegentor",
    addLineupBlockTitle: "+ Aufstellungsblock hinzufügen",
    selectMinuteForLineup: "Minute für diese Aufstellung wählen:",
    minuteValue: "{min} Min.",
    addLineupBlockBtn: "Block hinzufügen",
    removeLineupBlockTitle: "Aufstellungsblock entfernen",
    deleteSelectedBlockBtn: "Ausgewählten Block löschen",
    minuteLabel: "Minute {min}",
    playersCount: "{count} Spieler",
    supportModalTitle: "Support",
    supportMessage: "Hast du eine Frage, Feedback oder möchtest Kontakt aufnehmen?",
    confirmDeleteMatch: "Dieses gespeicherte Spiel aus der Saisonstatistik löschen?",
    confirmDeleteAllMatches: "Alle gespeicherten Spiele aus der Saisonstatistik löschen?",
    confirmDeleteLineup: "Möchtest du die Aufstellung bei Minute {min} wirklich löschen?",
    alertKeepOneLineup: "Mindestens 1 Aufstellungsblock muss erhalten bleiben.",

    // Share
    shareLineupSubtitle: "Aufstellung • Minute {min}'",
    shareLineupFilePrefix: "Aufstellung",
    shareMatchTitle: "Spielübersicht",
    shareMatchFilePrefix: "Spielstatistik",
    sharePlayingTimeTitle: "Spielzeit • {team}",
    sharePlayingTimeFilePrefix: "Spielzeit"
  },

  nl: {
    sportFootball: "Voetbal",
    sportFutsal: "Zaalvoetbal",
    sportHockey: "Hockey",
    sportBasketball: "Basketbal",
    sportHandball: "Handbal",
    sportNetball: "Netbal",

    // Navigation & subtabs
    navSetup: "Setup",
    navMatch: "Wedstrijd",
    navStats: "Stats",
    subtabThisMatch: "Deze wedstrijd",
    subtabSeason: "Seizoen",

    // Match clock & status
    statusReady: "Klaar",
    statusLive: "Live",
    statusPaused: "Gepauzeerd",
    statusFullTime: "Afgelopen",
    defaultTeamName: "Mijn Team",
    defaultOpponentName: "Tegenstander",

    // Setup tab
    setupSectionSportFormation: "1. Sport & Formatie",
    setupSportLabel: "Sport",
    setupFormatLabel: "Vorm",
    setupFormationLabel: "Formatie",
    setupSectionClubTeam: "2. Club & Team",
    homeLabel: "Thuis",
    awayLabel: "Uit",
    clubLabel: "Club",
    teamLabel: "Team",
    oppClubLabel: "Tegenstander club (optioneel)",
    oppTeamLabel: "Tegenstander team (optioneel)",
    optionalPlaceholder: "Optioneel",
    setupSectionSquad: "3. Selectie & Beschikbaarheid",
    availableLabel: "Aanwezig",
    absentLabel: "Afwezig",
    noAvailablePlayers: "Geen beschikbare spelers",
    noAbsentPlayers: "Geen afwezige spelers",
    newPlayerPlaceholder: "Naam nieuwe speler...",
    addBtn: "Toevoegen",
    manageSquadBtn: "Selectie beheren",
    simSpeedTitle: "Simulatiesnelheid",
    simSpeedBtn: "⚡ 30x Snelheid: {state}",
    celebrationTitle: "Doelpuntviering",
    celebrationBtn: "Doelpuntviering: {state}",
    onLabel: "AAN",
    offLabel: "UIT",
    helpTitle: "Hulp",
    supportBtn: "💬 Support",
    websiteBtn: "🌐 Da Pitch Website",
    privacyBtn: "🔒 Privacyverklaring",
    reviewBtn: "⭐ Laat een review achter",
    infoTitle: "Info",
    aboutTitlePrefix: "Over",
    developedBy: "Ontwikkeld door Daniel van Soest",
    versionPrefix: "Versie {version}",
    whatsNewTitle: "Nieuw",

    // Match & Stats
    matchOverview: "Wedstrijdoverzicht",
    scoreProgression: "Scoreverloop",
    playingTime: "Speeltijd",
    shareOverview: "Deel overzicht",
    saveMatch: "Wedstrijd opslaan",
    savedCheck: "Opgeslagen ✓",
    noGoalsYet: "Nog geen doelpunten geregistreerd",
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
    netAverageLabel: "Netto gemiddelde",
    perMatchSuffix: "{val} per wedstrijd",
    top5ScorersTitle: "4. Top 5 topscorers",
    top5AssistsTitle: "5. Top 5 assists",
    noAssistsYet: "Nog geen assists geregistreerd",
    totalPlayingTimeTitle: "6. Totale speeltijd",
    noSavedMinutesYet: "Nog geen opgeslagen wedstrijdminuten",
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
    addLineupBlockBtn: "Blok toevoegen",
    removeLineupBlockTitle: "Opstellingsblok verwijderen",
    deleteSelectedBlockBtn: "Geselecteerd blok verwijderen",
    minuteLabel: "Minuut {min}",
    playersCount: "{count} spelers",
    supportModalTitle: "Support",
    supportMessage: "Heb je een vraag, feedback of wil je gewoon contact opnemen?",
    confirmDeleteMatch: "Deze opgeslagen wedstrijd uit de seizoensstatistieken verwijderen?",
    confirmDeleteAllMatches: "Alle opgeslagen wedstrijden uit de seizoensstatistieken verwijderen?",
    confirmDeleteLineup: "Weet je zeker dat je de opstelling bij minuut {min} wilt verwijderen?",
    alertKeepOneLineup: "Je moet minimaal 1 opstellingsblok behouden.",

    // Share
    shareLineupSubtitle: "Opstelling • Minuut {min}'",
    shareLineupFilePrefix: "Opstelling",
    shareMatchTitle: "Wedstrijdoverzicht",
    shareMatchFilePrefix: "WedstrijdStatistieken",
    sharePlayingTimeTitle: "Speeltijd • {team}",
    sharePlayingTimeFilePrefix: "Speeltijd"
  }

fr: {
    sportFootball: "Football",
    sportFutsal: "Futsal",
    sportHockey: "Hockey",
    sportBasketball: "Basket-ball",
    sportHandball: "Handball",
    sportNetball: "Netball",

    // Navigation & subtabs
    navSetup: "Setup",
    navMatch: "Match",
    navStats: "Stats",
    subtabThisMatch: "Ce match",
    subtabSeason: "Saison",

    // Match clock & status
    statusReady: "Prêt",
    statusLive: "En direct",
    statusPaused: "En pause",
    statusFullTime: "Fin du match",
    defaultTeamName: "Mon équipe",
    defaultOpponentName: "Adversaire",

    // Setup tab
    setupSectionSportFormation: "1. Sport et formation",
    setupSportLabel: "Sport",
    setupFormatLabel: "Format",
    setupFormationLabel: "Formation",
    setupSectionClubTeam: "2. Club et équipe",
    homeLabel: "Domicile",
    awayLabel: "Extérieur",
    clubLabel: "Club",
    teamLabel: "Équipe",
    oppClubLabel: "Club adverse (optionnel)",
    oppTeamLabel: "Équipe adverse (optionnel)",
    optionalPlaceholder: "Optionnel",
    setupSectionSquad: "3. Effectif et disponibilité",
    availableLabel: "Disponibles",
    absentLabel: "Absents",
    noAvailablePlayers: "Aucun joueur disponible",
    noAbsentPlayers: "Aucun joueur absent",
    newPlayerPlaceholder: "Nom du joueur...",
    addBtn: "Ajouter",
    manageSquadBtn: "Gérer l'effectif",
    simSpeedTitle: "Vitesse de simulation",
    simSpeedBtn: "⚡ Vitesse x30 : {state}",
    celebrationTitle: "Célébration de but",
    celebrationBtn: "Célébration : {state}",
    onLabel: "ACTIVÉ",
    offLabel: "DÉSACTIVÉ",
    helpTitle: "Aide",
    supportBtn: "💬 Support",
    websiteBtn: "🌐 Site web Da Pitch",
    privacyBtn: "🔒 Politique de confidentialité",
    reviewBtn: "⭐ Laisser un avis",
    infoTitle: "Infos",
    aboutTitlePrefix: "À propos",
    developedBy: "Développé par Daniel van Soest",
    versionPrefix: "Version {version}",
    whatsNewTitle: "Nouveautés",

    // Match & Stats
    matchOverview: "Aperçu du match",
    scoreProgression: "Évolution du score",
    playingTime: "Temps de jeu",
    shareOverview: "Partager l'aperçu",
    saveMatch: "Enregistrer le match",
    savedCheck: "Enregistré ✓",
    noGoalsYet: "Aucun but enregistré pour l'instant",
    noPlayers: "Aucun joueur",
    clockLine: "Chrono : {time} · {status}",

    // Season stats
    seasonResultsTitle: "1. Résultats ({count} {matchWord})",
    matchSingular: "Match",
    matchPlural: "Matchs",
    wonLabel: "Gagnés",
    drawLabel: "Nuls",
    lostLabel: "Perdus",
    seasonTotalGoalsTitle: "2. Buts totaux par saison",
    seasonAvgGoalsTitle: "3. Moyenne de buts par match",
    scoredLabel: "Marqués",
    concededLabel: "Encaissés",
    diffSuffix: "Diff : {val}",
    netAverageLabel: "Moyenne nette",
    perMatchSuffix: "{val} par match",
    top5ScorersTitle: "4. Top 5 buteurs",
    top5AssistsTitle: "5. Top 5 passes décisives",
    noAssistsYet: "Aucune passe décisive enregistrée",
    totalPlayingTimeTitle: "6. Temps de jeu total",
    noSavedMinutesYet: "Aucune minute enregistrée",
    savedMatchesTitle: "7. Matchs enregistrés",
    noSavedMatchesYet: "Aucun match enregistré",

    // Modals & prompts
    selectFormationTitle: "Choisir la formation",
    closeBtn: "Fermer",
    saveBtn: "Enregistrer",
    goalModalTitle: "But {team}",
    opponentScoreTitle: "Score adverse",
    selectScorerBtn: "Choisir le buteur",
    selectAssistBtn: "Choisir la passe décisive",
    assistNone: "Aucune",
    goalPickerStatus: "Buteur : {scorer} · Passe : {assist}",
    saveGoalBtn: "Enregistrer le but",
    savePointsBtn: "+{pts} Enregistrer points",
    removeLastGoalBtn: "Supprimer le dernier but",
    addOppGoalBtn: "+1 But adverse",
    addLineupBlockTitle: "+ Ajouter un bloc de composition",
    selectMinuteForLineup: "Choisir la minute de cette composition :",
    minuteValue: "{min} min",
    addLineupBlockBtn: "Ajouter le bloc",
    removeLineupBlockTitle: "Supprimer le bloc de composition",
    deleteSelectedBlockBtn: "Supprimer le bloc sélectionné",
    minuteLabel: "Minute {min}",
    playersCount: "{count} joueurs",
    supportModalTitle: "Support",
    supportMessage: "Vous avez une question, un retour ou souhaitez nous contacter ?",
    confirmDeleteMatch: "Supprimer ce match enregistré des statistiques de saison ?",
    confirmDeleteAllMatches: "Supprimer tous les matchs enregistrés des statistiques de saison ?",
    confirmDeleteLineup: "Voulez-vous vraiment supprimer la composition à la minute {min} ?",
    alertKeepOneLineup: "Vous devez conserver au moins 1 bloc de composition.",

    // Share
    shareLineupSubtitle: "Composition • Minute {min}'",
    shareLineupFilePrefix: "Composition",
    shareMatchTitle: "Aperçu du match",
    shareMatchFilePrefix: "StatsMatch",
    sharePlayingTimeTitle: "Temps de jeu • {team}",
    sharePlayingTimeFilePrefix: "TempsDeJeu"
  },

  id: {
    sportFootball: "Sepak bola",
    sportFutsal: "Futsal",
    sportHockey: "Hoki",
    sportBasketball: "Bola basket",
    sportHandball: "Bola tangan",
    sportNetball: "Netball",

    // Navigation & subtabs
    navSetup: "Setup",
    navMatch: "Pertandingan",
    navStats: "Stats",
    subtabThisMatch: "Pertandingan ini",
    subtabSeason: "Musim",

    // Match clock & status
    statusReady: "Siap",
    statusLive: "Berlangsung",
    statusPaused: "Dijeda",
    statusFullTime: "Selesai",
    defaultTeamName: "Tim Saya",
    defaultOpponentName: "Lawan",

    // Setup tab
    setupSectionSportFormation: "1. Olahraga & Formasi",
    setupSportLabel: "Olahraga",
    setupFormatLabel: "Format",
    setupFormationLabel: "Formasi",
    setupSectionClubTeam: "2. Klub & Tim",
    homeLabel: "Kandang",
    awayLabel: "Tandang",
    clubLabel: "Klub",
    teamLabel: "Tim",
    oppClubLabel: "Klub lawan (opsional)",
    oppTeamLabel: "Tim lawan (opsional)",
    optionalPlaceholder: "Opsional",
    setupSectionSquad: "3. Skuad & Ketersediaan",
    availableLabel: "Tersedia",
    absentLabel: "Absen",
    noAvailablePlayers: "Tidak ada pemain tersedia",
    noAbsentPlayers: "Tidak ada pemain absen",
    newPlayerPlaceholder: "Nama pemain baru...",
    addBtn: "Tambah",
    manageSquadBtn: "Kelola skuad",
    simSpeedTitle: "Kecepatan simulasi",
    simSpeedBtn: "⚡ Kecepatan 30x: {state}",
    celebrationTitle: "Selebrasi gol",
    celebrationBtn: "Selebrasi: {state}",
    onLabel: "AKTIF",
    offLabel: "NONAKTIF",
    helpTitle: "Bantuan",
    supportBtn: "💬 Dukungan",
    websiteBtn: "🌐 Situs web Da Pitch",
    privacyBtn: "🔒 Kebijakan privasi",
    reviewBtn: "⭐ Beri ulasan",
    infoTitle: "Info",
    aboutTitlePrefix: "Tentang",
    developedBy: "Dikembangkan oleh Daniel van Soest",
    versionPrefix: "Versi {version}",
    whatsNewTitle: "Yang baru",

    // Match & Stats
    matchOverview: "Ringkasan pertandingan",
    scoreProgression: "Perkembangan skor",
    playingTime: "Waktu bermain",
    shareOverview: "Bagikan ringkasan",
    saveMatch: "Simpan pertandingan",
    savedCheck: "Tersimpan ✓",
    noGoalsYet: "Belum ada gol tercatat",
    noPlayers: "Tidak ada pemain",
    clockLine: "Waktu: {time} · {status}",

    // Season stats
    seasonResultsTitle: "1. Hasil ({count} {matchWord})",
    matchSingular: "Pertandingan",
    matchPlural: "Pertandingan",
    wonLabel: "Menang",
    drawLabel: "Seri",
    lostLabel: "Kalah",
    seasonTotalGoalsTitle: "2. Total gol per musim",
    seasonAvgGoalsTitle: "3. Rata-rata gol per pertandingan",
    scoredLabel: "Memasukkan",
    concededLabel: "Kebobolan",
    diffSuffix: "Selisih: {val}",
    netAverageLabel: "Rata-rata bersih",
    perMatchSuffix: "{val} per laga",
    top5ScorersTitle: "4. Top 5 pencetak gol",
    top5AssistsTitle: "5. Top 5 assist",
    noAssistsYet: "Belum ada assist tercatat",
    totalPlayingTimeTitle: "6. Total waktu bermain",
    noSavedMinutesYet: "Belum ada menit tersimpan",
    savedMatchesTitle: "7. Pertandingan tersimpan",
    noSavedMatchesYet: "Belum ada pertandingan tersimpan",

    // Modals & prompts
    selectFormationTitle: "Pilih formasi",
    closeBtn: "Tutup",
    saveBtn: "Simpan",
    goalModalTitle: "Gol {team}",
    opponentScoreTitle: "Skor lawan",
    selectScorerBtn: "Pilih pencetak gol",
    selectAssistBtn: "Pilih pemberi assist",
    assistNone: "Tidak ada",
    goalPickerStatus: "Pencetak gol: {scorer} · Assist: {assist}",
    saveGoalBtn: "Simpan gol",
    savePointsBtn: "+{pts} Simpan poin",
    removeLastGoalBtn: "Hapus gol terakhir",
    addOppGoalBtn: "+1 Gol lawan",
    addLineupBlockTitle: "+ Tambah blok susunan pemain",
    selectMinuteForLineup: "Pilih menit untuk susunan pemain ini:",
    minuteValue: "{min} mnt",
    addLineupBlockBtn: "Tambah blok",
    removeLineupBlockTitle: "Hapus blok susunan pemain",
    deleteSelectedBlockBtn: "Hapus blok terpilih",
    minuteLabel: "Menit {min}",
    playersCount: "{count} pemain",
    supportModalTitle: "Dukungan",
    supportMessage: "Punya pertanyaan, masukan, atau ingin menghubungi kami?",
    confirmDeleteMatch: "Hapus pertandingan tersimpan ini dari statistik musim?",
    confirmDeleteAllMatches: "Hapus semua pertandingan tersimpan dari statistik musim?",
    confirmDeleteLineup: "Yakin ingin menghapus susunan pemain pada menit ke-{min}?",
    alertKeepOneLineup: "Minimal harus ada 1 blok susunan pemain.",

    // Share
    shareLineupSubtitle: "Susunan pemain • Menit {min}'",
    shareLineupFilePrefix: "SusunanPemain",
    shareMatchTitle: "Ringkasan pertandingan",
    shareMatchFilePrefix: "StatistikPertandingan",
    sharePlayingTimeTitle: "Waktu bermain • {team}",
    sharePlayingTimeFilePrefix: "WaktuBermain"
  },

  it: {
    sportFootball: "Calcio",
    sportFutsal: "Futsal",
    sportHockey: "Hockey",
    sportBasketball: "Pallacanestro",
    sportHandball: "Pallamano",
    sportNetball: "Netball",

    // Navigation & subtabs
    navSetup: "Setup",
    navMatch: "Partita",
    navStats: "Stats",
    subtabThisMatch: "Questa partita",
    subtabSeason: "Stagione",

    // Match clock & status
    statusReady: "Pronto",
    statusLive: "Live",
    statusPaused: "In pausa",
    statusFullTime: "Fine partita",
    defaultTeamName: "La mia squadra",
    defaultOpponentName: "Avversario",

    // Setup tab
    setupSectionSportFormation: "1. Sport e formazione",
    setupSportLabel: "Sport",
    setupFormatLabel: "Formato",
    setupFormationLabel: "Formazione",
    setupSectionClubTeam: "2. Club e squadra",
    homeLabel: "Casa",
    awayLabel: "Trasferta",
    clubLabel: "Club",
    teamLabel: "Squadra",
    oppClubLabel: "Club avversario (opzionale)",
    oppTeamLabel: "Squadra avversaria (opzionale)",
    optionalPlaceholder: "Opzionale",
    setupSectionSquad: "3. Rosa e disponibilità",
    availableLabel: "Disponibili",
    absentLabel: "Assenti",
    noAvailablePlayers: "Nessun giocatore disponibile",
    noAbsentPlayers: "Nessun giocatore assente",
    newPlayerPlaceholder: "Nome giocatore...",
    addBtn: "Aggiungi",
    manageSquadBtn: "Gestisci rosa",
    simSpeedTitle: "Velocità simulazione",
    simSpeedBtn: "⚡ Velocità 30x: {state}",
    celebrationTitle: "Esultanza gol",
    celebrationBtn: "Esultanza: {state}",
    onLabel: "ATTIVO",
    offLabel: "DISATTIVO",
    helpTitle: "Aiuto",
    supportBtn: "💬 Supporto",
    websiteBtn: "🌐 Sito web Da Pitch",
    privacyBtn: "🔒 Informativa sulla privacy",
    reviewBtn: "⭐ Lascia una recensione",
    infoTitle: "Info",
    aboutTitlePrefix: "Informazioni",
    developedBy: "Sviluppato da Daniel van Soest",
    versionPrefix: "Versione {version}",
    whatsNewTitle: "Novità",

    // Match & Stats
    matchOverview: "Riepilogo partita",
    scoreProgression: "Andamento punteggio",
    playingTime: "Minuti giocati",
    shareOverview: "Condividi riepilogo",
    saveMatch: "Salva partita",
    savedCheck: "Salvata ✓",
    noGoalsYet: "Nessun gol registrato finora",
    noPlayers: "Nessun giocatore",
    clockLine: "Cronometro: {time} · {status}",

    // Season stats
    seasonResultsTitle: "1. Risultati ({count} {matchWord})",
    matchSingular: "Partita",
    matchPlural: "Partite",
    wonLabel: "Vinte",
    drawLabel: "Pareggi",
    lostLabel: "Perse",
    seasonTotalGoalsTitle: "2. Gol totali a stagione",
    seasonAvgGoalsTitle: "3. Media gol a partita",
    scoredLabel: "Segnati",
    concededLabel: "Subiti",
    diffSuffix: "Diff: {val}",
    netAverageLabel: "Media netta",
    perMatchSuffix: "{val} a partita",
    top5ScorersTitle: "4. Top 5 marcatori",
    top5AssistsTitle: "5. Top 5 assist",
    noAssistsYet: "Nessun assist registrato finora",
    totalPlayingTimeTitle: "6. Minuti giocati totali",
    noSavedMinutesYet: "Nessun minuto salvato finora",
    savedMatchesTitle: "7. Partite salvate",
    noSavedMatchesYet: "Nessuna partita salvata finora",

    // Modals & prompts
    selectFormationTitle: "Seleziona formazione",
    closeBtn: "Chiudi",
    saveBtn: "Salva",
    goalModalTitle: "Gol {team}",
    opponentScoreTitle: "Punteggio avversario",
    selectScorerBtn: "Seleziona marcatore",
    selectAssistBtn: "Seleziona assist",
    assistNone: "Nessuno",
    goalPickerStatus: "Marcatore: {scorer} · Assist: {assist}",
    saveGoalBtn: "Salva gol",
    savePointsBtn: "+{pts} Salva punti",
    removeLastGoalBtn: "Rimuovi ultimo gol",
    addOppGoalBtn: "+1 Gol avversario",
    addLineupBlockTitle: "+ Aggiungi blocco formazione",
    selectMinuteForLineup: "Seleziona il minuto per questa formazione:",
    minuteValue: "{min} min",
    addLineupBlockBtn: "Aggiungi blocco",
    removeLineupBlockTitle: "Rimuovi blocco formazione",
    deleteSelectedBlockBtn: "Elimina blocco selezionato",
    minuteLabel: "Minuto {min}",
    playersCount: "{count} giocatori",
    supportModalTitle: "Supporto",
    supportMessage: "Hai una domanda, un feedback o vuoi metterti in contatto?",
    confirmDeleteMatch: "Eliminare questa partita salvata dalle statistiche di stagione?",
    confirmDeleteAllMatches: "Eliminare tutte le partite salvate dalle statistiche di stagione?",
    confirmDeleteLineup: "Vuoi davvero eliminare la formazione al minuto {min}?",
    alertKeepOneLineup: "Devi mantenere almeno 1 blocco di formazione.",

    // Share
    shareLineupSubtitle: "Formazione • Minuto {min}'",
    shareLineupFilePrefix: "Formazione",
    shareMatchTitle: "Riepilogo partita",
    shareMatchFilePrefix: "StatistichePartita",
    sharePlayingTimeTitle: "Minuti giocati • {team}",
    sharePlayingTimeFilePrefix: "MinutiGiocati"
  }



  
};

let currentLang = "en";
let langMenuOpen = false;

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
 
  case "fr":
      return `<svg viewBox="0 0 24 24" aria-hidden="true"><rect width="8" height="24" x="0" fill="#0055a4"/><rect width="8" height="24" x="8" fill="#ffffff"/><rect width="8" height="24" x="16" fill="#ef4135"/></svg>`;
    case "id":
      return `<svg viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="12" y="0" fill="#ce1126"/><rect width="24" height="12" y="12" fill="#ffffff"/></svg>`;
    case "it":
      return `<svg viewBox="0 0 24 24" aria-hidden="true"><rect width="8" height="24" x="0" fill="#009246"/><rect width="8" height="24" x="8" fill="#ffffff"/><rect width="8" height="24" x="16" fill="#ce2b37"/></svg>`;
  
  
  }
}

function loadLanguage() {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    const valid = SUPPORTED_LANGUAGES.some(l => l.code === saved);
    currentLang = valid ? saved : "en";
  } catch (e) {
    currentLang = "en";
  }
  document.documentElement.lang = currentLang;
}

function setLanguage(langCode) {
  const valid = SUPPORTED_LANGUAGES.some(l => l.code === langCode);
  currentLang = valid ? langCode : "en";
  document.documentElement.lang = currentLang;
  langMenuOpen = false;
  try {
    localStorage.setItem(LANG_STORAGE_KEY, currentLang);
  } catch (e) {}
  if (typeof renderAll === "function") renderAll();
}

function toggleLangMenu(e) {
  if (e) e.stopPropagation();
  langMenuOpen = !langMenuOpen;
  if (typeof renderHeader === "function") renderHeader();
}

function closeLangMenu() {
  if (!langMenuOpen) return;
  langMenuOpen = false;
  if (typeof renderHeader === "function") renderHeader();
}

function t(key, vars = {}) {
  const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en || {};
  const fallback = TRANSLATIONS.en || {};
  let str = dict[key] !== undefined ? dict[key] : (fallback[key] !== undefined ? fallback[key] : key);
  Object.keys(vars).forEach(k => {
    str = str.replace(new RegExp(`\\{${k}\\}`, "g"), vars[k]);
  });
  return str;
}

function getSportName(sportKey) {
  const map = {
    football: "sportFootball",
    futsal: "sportFutsal",
    hockey: "sportHockey",
    basketball: "sportBasketball",
    handball: "sportHandball",
    netball: "sportNetball"
  };
  return t(map[sportKey] || "sportFootball");
}

function getStatusLabel(statusKey) {
  const map = {
    Ready: "statusReady",
    Live: "statusLive",
    Paused: "statusPaused",
    "Full Time": "statusFullTime"
  };
  return t(map[statusKey] || "statusReady");
}
