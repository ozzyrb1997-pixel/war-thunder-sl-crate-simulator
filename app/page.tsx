"use client";

import {
  type CSSProperties,
  type ChangeEvent,
  type MutableRefObject,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  BookOpen,
  CloudDownload,
  Dices,
  Download,
  FileDown,
  Gauge,
  Github,
  MonitorDown,
  Music2,
  PackageOpen,
  Play,
  Plus,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  Trash2,
  Upload,
  Volume2,
  Youtube,
} from "lucide-react";
import {
  defaultPreset,
  eventPresets,
  type EventPreset,
  type RewardCategory,
  type RewardKind,
  type SourceKind,
} from "./simulatorData";
import {
  officialItemPools,
  type DroppableItem,
  type ItemRarity,
} from "./officialItemPools";
import { rewardArtFor } from "./rewardArt";
import { getVehicleProfile, vehicleProfileKey } from "./vehicleProfiles";

type Language = "pt" | "en";
type ViewMode = "simple" | "advanced";
type MemeMoment = "loss" | "weak" | "valuable" | "jackpot";

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
};

type LoadedMemeSound = {
  id: string;
  name: string;
  language: Language;
  moment: MemeMoment;
  url: string;
};

type MemeSoundLibrary = Record<Language, Record<MemeMoment, LoadedMemeSound[]>>;

type SimSettings = {
  initialSl: number;
  openings: number;
  monteCarloSessions: number;
  gjnToSl: number;
  keepSlRewardsInBalance: boolean;
  autoSpendAllBatches: boolean;
  batchSize: number;
  soundEnabled: boolean;
  memeSoundsEnabled: boolean;
  language: Language;
  viewMode: ViewMode;
};

type AttemptResult = {
  attempt: number;
  batch: number;
  categoryId: string;
  category: string;
  kind: RewardKind;
  iconUrl?: string;
  itemId?: string;
  itemName?: string;
  itemRarity?: ItemRarity;
  itemSourceUrl?: string;
  itemEventName?: string;
  itemNote?: string;
  directOnly?: boolean;
  spent: number;
  slReward: number;
  gjnReward: number;
  slEquivalent: number;
  balanceAfter: number;
  vehicleName?: string;
  rareVehicle: boolean;
  couponPossible?: boolean;
};

type SessionSummary = {
  id: number;
  attempts: number;
  batches: number;
  spent: number;
  slReward: number;
  gjnReward: number;
  slEquivalentReturn: number;
  netSlEquivalent: number;
  endingBalance: number;
  vehicles: string[];
  rareVehicles: string[];
  categoryCounts: Record<string, number>;
  itemCounts: Record<string, number>;
  rarityCounts: Record<ItemRarity, number>;
  stoppedBySafetyLimit: boolean;
};

type SingleRun = {
  summary: SessionSummary;
  attempts: AttemptResult[];
};

type MonteCarloResult = {
  sessions: number;
  totalOpenings: number;
  averageNet: number;
  medianNet: number;
  p10Net: number;
  p90Net: number;
  bestNet: number;
  worstNet: number;
  averageSpent: number;
  averageReturn: number;
  averageVehicles: number;
  chanceAtLeastOneVehicle: number;
  chanceAtLeastOneRare: number;
  chanceProfit: number;
  distribution: Array<{ label: string; count: number }>;
  categoryCounts: Record<string, number>;
  itemCounts: Record<string, number>;
  rarityCounts: Record<ItemRarity, number>;
};

type SavedState = {
  version: 1;
  exportedAt: string;
  preset: EventPreset;
  settings: SimSettings;
  itemPool?: DroppableItem[];
  singleRun: SingleRun | null;
  monteCarlo: MonteCarloResult | null;
};

const storageKey = "wt-sl-box-simulator-state-v1";
const probabilityPalette = [
  "#8793a0",
  "#16df78",
  "#10bfff",
  "#786dff",
  "#ffc62f",
  "#ff6259",
  "#1fddd1",
  "#f58f2f",
  "#e55cff",
  "#5f8cff",
  "#b4df45",
  "#ff75a5",
  "#9a6bff",
  "#48d4ff",
  "#ffb449",
  "#cbd6df",
  "#41cf91",
  "#ff496e",
  "#7dd3fc",
  "#a3e635",
  "#f472b6",
];
const quickOpeningOptions = [1, 10, 50, 100, 200] as const;
const builtInVoicesEnabled = false;
const maxMonteCarloOpenings = 1_200_000;
const maxSingleAutoOpenings = 250_000;
const reelSpinDurationMs = 3_100;
const reelWinnerIndex = 40;
const reelItemCount = 48;
const reelCardStepPx = 136;
const reelStripPaddingPx = 14;
const reelCardHalfWidthPx = 64;

const defaultSettings: SimSettings = {
  initialSl: 20_000_000,
  openings: 250,
  monteCarloSessions: 2_000,
  gjnToSl: 60_000,
  keepSlRewardsInBalance: true,
  autoSpendAllBatches: false,
  batchSize: 10,
  soundEnabled: true,
  memeSoundsEnabled: false,
  language: "en",
  viewMode: "advanced",
};

const memeMoments: MemeMoment[] = ["loss", "weak", "valuable", "jackpot"];

function emptyMemeLibrary(): MemeSoundLibrary {
  return {
    pt: { loss: [], weak: [], valuable: [], jackpot: [] },
    en: { loss: [], weak: [], valuable: [], jackpot: [] },
  };
}

const sourceLabels: Record<SourceKind, Record<Language, string>> = {
  confirmed: { pt: "Confirmado", en: "Confirmed" },
  estimated: { pt: "Estimado", en: "Estimated" },
  manual: { pt: "Manual", en: "Manual" },
};

const sourceClasses: Record<SourceKind, string> = {
  confirmed: "badge badge-confirmed",
  estimated: "badge badge-estimated",
  manual: "badge badge-manual",
};

const fallbackLetters: Record<RewardKind, string> = {
  sl: "SL",
  vehicle: "V",
  item: "I",
  consumable: "C",
};

const rarityOrder: ItemRarity[] = ["common", "uncommon", "rare", "epic", "legendary"];

const rarityLabels: Record<ItemRarity, Record<Language, string>> = {
  common: { pt: "Comum", en: "Common" },
  uncommon: { pt: "Incomum", en: "Uncommon" },
  rare: { pt: "Raro", en: "Rare" },
  epic: { pt: "Epico", en: "Epic" },
  legendary: { pt: "Lendario", en: "Legendary" },
};

const itemCategoryLabels: Record<string, Record<Language, string>> = {
  vehicle: { pt: "Veiculo", en: "Vehicle" },
  camouflage: { pt: "Camuflagem", en: "Camouflage" },
  decoration: { pt: "Decoracao", en: "Decoration" },
  decal: { pt: "Decal", en: "Decal" },
  "profile-icon": { pt: "Icone de perfil", en: "Profile icon" },
  "profile-frame": { pt: "Moldura de perfil", en: "Profile frame" },
  "profile-background": { pt: "Fundo de perfil", en: "Profile background" },
  "loading-screen": { pt: "Tela de carregamento", en: "Loading screen" },
  booster: { pt: "Booster", en: "Booster" },
  backup: { pt: "Backup universal", en: "Universal backup" },
  order: { pt: "Ordem", en: "Order" },
  wager: { pt: "Aposta", en: "Wager" },
  award: { pt: "Trofeu / bandeira / extra", en: "Trophy / flag / extra" },
  "rounding-other": { pt: "Outros ajustes", en: "Other adjustments" },
};

const rewardKindLabels: Record<RewardKind, Record<Language, string>> = {
  sl: { pt: "SL", en: "SL" },
  vehicle: { pt: "Veiculo", en: "Vehicle" },
  item: { pt: "Item", en: "Item" },
  consumable: { pt: "Consumivel", en: "Consumable" },
};

const ui = {
  pt: {
    ready: "Pronto para simular.",
    restored: "Estado anterior restaurado deste navegador.",
    restoreFailed: "Nao consegui restaurar o estado salvo; comecei limpo.",
    localSimulator: "Simulador local de caixas SL",
    simulatorTitleTop: "SIMULADOR DE",
    simulatorTitleBottom: "CAIXAS SL",
    quickOpen: "Abertura rapida",
    quickOpenDescription:
      "Quantidade: {count}. Processa automaticamente em lotes de ate 10 caixas.",
    quickOpenInsufficient:
      "O saldo atual nao paga {count} caixas.",
    boxesOpenedLabel: "Caixas abertas",
    totalSpentLabel: "Gasto total",
    officialCostPool: "Oficial: custo e pool",
    generalChanceEstimated: "Chance geral: estimativa",
    everythingEditable: "Tudo editavel",
    eventPool: "Evento / pool",
    eventScope:
      "Seletor historico: caixas compraveis com Silver Lions. Trofeus obtidos por missao ficaram fora para nao misturar mecanicas.",
    language: "Idioma",
    viewMode: "Visualizacao",
    simpleMode: "Simples",
    advancedMode: "Completo",
    simpleModeDescription:
      "Mostra apenas aposta, abertura, resultado e veiculos ganhos.",
    advancedModeDescription:
      "Mostra Monte Carlo, editores, fontes, catalogo e historico detalhado.",
    sound: "Som",
    soundOn: "Ligado",
    soundOff: "Desligado",
    memeSounds: "Reacoes de audio",
    memeSoundsOn: "Ativas",
    memeSoundsOff: "Desativadas",
    installApp: "Instalar",
    installAppDescription:
      "Instala a PWA pelo navegador como um aplicativo independente neste dispositivo.",
    installUnavailable:
      "Use o menu do navegador e escolha Aplicativos > Instalar este site como aplicativo.",
    prepareOffline: "Preparar offline",
    prepareOfflineDescription:
      "Salva a PWA e as artes do evento atual neste dispositivo para uso sem internet. Pode consumir espaco de armazenamento.",
    preparingOffline: "Preparando o evento para uso offline...",
    offlineReady:
      "Modo offline pronto: {cached} arquivos salvos e {failed} indisponiveis.",
    offlineUnavailable:
      "O navegador nao oferece o armazenamento offline necessario.",
    offlineFailed: "Nao foi possivel concluir a preparacao offline.",
    runSession: "Simular sessao",
    runSessionDescription:
      "Executa uma sessao com as configuracoes atuais e mostra cada recompensa.",
    runMonteCarlo: "Rodar Monte Carlo",
    runMonteCarloDescription:
      "Executa muitas sessoes para estimar risco, lucro e chance de veiculos.",
    exportJson: "Exportar JSON",
    exportJsonDescription:
      "Baixa configuracoes, probabilidades e resultados em um arquivo JSON.",
    exportCsv: "Exportar CSV",
    exportCsvDescription:
      "Baixa o historico da ultima sessao em formato de planilha CSV.",
    import: "Importar",
    importDescription:
      "Carrega configuracoes e resultados de um arquivo JSON exportado pelo app.",
    resetApp: "Padroes do app",
    resetAppDescription:
      "Restaura evento, saldo, chances, itens, audios pessoais, filtros e resultados iniciais.",
    inputs: "Entradas",
    resetPreset: "Restaurar preset",
    resetPresetDescription:
      "Restaura apenas o pool e os custos oficiais do evento selecionado.",
    initialBalance: "Saldo total / inicial",
    boxCost: "Custo da caixa",
    keyCost: "Custo da chave",
    manualOpenings: "Aberturas manuais",
    monteCarloSessions: "Sessoes Monte Carlo",
    gjnToSl: "1 GJN em SL",
    autoSpend: "Auto-apostar saldo inteiro em lotes de 10 caixas",
    reinvestSl: "Reinvestir SL recebido durante a sessao",
    costPerOpen: "Custo por abertura",
    withCurrentBalance: "Com o saldo inicial atual, voce compra pelo menos",
    boxesBeforeRewards: "caixa(s) antes de premios de SL.",
    autoNote:
      "O modo automatico vai rodar 10 por lote ate o saldo nao pagar mais nenhuma caixa.",
    calculatedChances: "Chances calculadas",
    vehiclePerBox: "Veiculo por caixa",
    rarePerBox: "Raro por caixa",
    atLeastOneVehicle: ">= 1 veiculo",
    atLeastOneRare: ">= 1 raro",
    probabilityTotal: "Total das probabilidades editadas",
    normalized: "Se nao fechar 100%, a simulacao normaliza os pesos.",
    whatOfficial: "O que e oficial",
    whatEstimated: "O que e estimado",
    sessionSpent: "Gasto da sessao",
    equivalentReturn: "Retorno equivalente",
    netResult: "Resultado liquido",
    vehiclesObtained: "Veiculos obtidos",
    sessionResult: "Resultado da sessao",
    noRun: "Sem rodada",
    openings: "abertura(s)",
    batches: "lote(s)",
    vehicles: "Veiculos",
    rare: "raro",
    noVehicle: "Nenhum veiculo nesta sessao.",
    hoverVehicle: "Passe o mouse ou use Tab para ver a ficha do veiculo.",
    marketValue: "Valor de mercado configurado",
    marketEstimate: "Estimativa editavel",
    noMarketQuote: "Sem cotacao configurada",
    slEquivalentLabel: "Equivalente em SL",
    premiumVehicle: "Veiculo premium",
    nonPremiumVehicle: "Nao premium",
    squadronVehicle: "Veiculo de esquadrao",
    rankLabel: "Posto",
    battleRating: "Classificacao de Batalha",
    researchCountry: "Pais de pesquisa",
    mainRole: "Funcao principal",
    officialWiki: "Abrir Wiki oficial",
    gaijinMarket: "Abrir Gaijin Market",
    jackpot: "JACKPOT",
    distribution: "Distribuicao",
    runSessionForDistribution: "Rode uma sessao para ver a distribuicao.",
    runSessionForResults:
      "Rode uma sessao para ver historico, retorno, veiculos e distribuicao.",
    notRun: "Nao executado",
    chanceProfit: "Lucro equivalente",
    avgVehicles: "Veiculos medios",
    avgNet: "Liquido medio",
    medianNet: "Mediana liquida",
    netDistribution: "Distribuicao do resultado liquido",
    topRewards: "Top recompensas observadas",
    runManyForRisk:
      "Rode muitas sessoes para estimar risco, mediana, extremos e chance de lucro.",
    editors: "Editores",
    probabilities: "Probabilidades",
    vehiclesAndGjn: "Veiculos e GJN",
    sources: "Fontes",
    items: "Itens",
    opening: "Abertura",
    reelReady: "A roleta da caixa aparece aqui depois da simulacao.",
    reelSpinning: "Sorteando itens do pool...",
    reelInProgress: "A roleta ainda esta girando.",
    lastDrop: "Ultimo drop",
    topPrize: "Premio maximo do pool",
    topPrizeChance: "Chance estimada por caixa",
    itemCatalog: "Catalogo completo de drops",
    itemCatalogNote:
      "Extraido das listas oficiais dos eventos. Peso, raridade e GJN sao editaveis no simulador.",
    searchItems: "Buscar item",
    allCategories: "Todas as categorias",
    allRarities: "Todas as raridades",
    rarity: "Raridade",
    event: "Evento",
    itemCount: "itens",
    couponPossible: "Pode vir como cupom",
    directOnly: "Direto na conta",
    sourcePage: "Pagina fonte",
    source: "Fonte",
    noItemsMatch: "Nenhum item combina com o filtro atual.",
    editableProbabilities: "Probabilidades editaveis",
    addReward: "Adicionar recompensa",
    addRewardDescription:
      "Cria uma nova categoria de recompensa com chance e valor editaveis.",
    icon: "Icone",
    reward: "Recompensa",
    type: "Tipo",
    chance: "Chance %",
    origin: "Origem",
    iconUrl: "URL do icone",
    weightsValues: "Veiculos, pesos e valores",
    addVehicle: "Adicionar veiculo",
    addVehicleDescription:
      "Inclui um veiculo manual no pool atual para editar peso e valor.",
    totalWeight: "Peso total do pool",
    rareWeightNote:
      "Se um veiculo raro tem peso pequeno, ele continua dentro da chance geral de veiculo.",
    name: "Nome",
    weight: "Peso",
    officialOrWikiUrl: "URL oficial ou wiki",
    coupon: "Cupom",
    remove: "Remover",
    removeDescription: "Remove este veiculo do pool atual.",
    sourcesUsed: "Fontes usadas no preset",
    attemptHistory: "Historico de tentativas",
    lastShown: "Ultimas",
    shown: "mostradas",
    rewardWord: "Recompensa",
    normal: "normal",
    directAccount: "direto na conta",
    historyEmpty: "O historico aparece aqui depois da primeira sessao.",
    newReward: "Nova recompensa",
    addedManually: "Adicionada manualmente.",
    newVehicle: "Novo veiculo",
    vehicleAddedManually: "Adicionado manualmente.",
    appDefaultsRestored: "Configuracoes padrao do aplicativo restauradas.",
    audio: "Audio",
    audioLibrary: "Pacote de sons pessoais",
    audioLibraryNote:
      "Importe apenas audio. Os arquivos ficam neste navegador e nao entram na exportacao JSON.",
    audioLoss: "Perda forte",
    audioWeak: "Item fraco",
    audioValuable: "Veiculo valioso",
    audioJackpot: "Jackpot",
    chooseAudio: "Escolher audios",
    chooseAudioDescription:
      "Adiciona clipes de audio pessoais para este tipo de resultado e idioma.",
    clearAudio: "Limpar audios",
    clearAudioDescription:
      "Remove deste navegador os clipes pessoais desta categoria.",
    audioLoaded: "audios carregados",
    audioImported: "Clipes de audio importados neste navegador.",
    audioCleared: "Clipes de audio removidos desta categoria.",
    tabProbabilitiesDescription: "Abre o editor de chances por categoria.",
    tabVehiclesDescription: "Abre o editor de veiculos, pesos e valores GJN.",
    tabItemsDescription: "Abre o catalogo completo de itens do evento.",
    tabAudioDescription: "Abre o gerenciador de reacoes de audio pessoais.",
    tabSourcesDescription: "Mostra as fontes oficiais e estimativas usadas.",
    creatorProfiles: "Perfis do criador",
    unofficialProject: "Projeto comunitario nao oficial",
    sessionSimulated: "Sessao simulada",
    stoppedSafety:
      "Parou no limite local de seguranca; exporte/reduza o historico para rodadas maiores.",
    monteCarloDone: "Monte Carlo concluido",
    sessionsSimulated: "sessoes simuladas.",
    reductionNeeded: "Reducao necessaria",
    openingsRequested: "aberturas pedidas.",
    localLimit: "O limite local e",
    keepResponsive: "para manter o navegador responsivo.",
    presetRestored: "Pool restaurado para o preset original.",
    runBeforeCsv: "Rode uma sessao unica antes de exportar o historico CSV.",
    importDone: "Importacao concluida.",
    importFailed: "Falha ao importar.",
    badFile: "Arquivo fora do formato esperado.",
  },
  en: {
    ready: "Ready to simulate.",
    restored: "Previous state restored from this browser.",
    restoreFailed: "Could not restore saved state; started clean.",
    localSimulator: "Local SL box simulator",
    simulatorTitleTop: "SL CRATE",
    simulatorTitleBottom: "SIMULATOR",
    quickOpen: "Quick open",
    quickOpenDescription:
      "Quantity: {count}. Processes automatically in batches of up to 10 boxes.",
    quickOpenInsufficient:
      "The current balance cannot pay for {count} boxes.",
    boxesOpenedLabel: "Boxes opened",
    totalSpentLabel: "Total spent",
    officialCostPool: "Official: cost and pool",
    generalChanceEstimated: "Overall chance: estimated",
    everythingEditable: "Everything editable",
    eventPool: "Event / pool",
    eventScope:
      "Historical selector: Silver Lions purchasable boxes. Mission-earned trophies are excluded to avoid mixing mechanics.",
    language: "Language",
    viewMode: "View",
    simpleMode: "Simple",
    advancedMode: "Full",
    simpleModeDescription:
      "Shows only betting, opening, essential results, and won vehicles.",
    advancedModeDescription:
      "Shows Monte Carlo, editors, sources, catalog, and detailed history.",
    sound: "Sound",
    soundOn: "On",
    soundOff: "Off",
    memeSounds: "Audio reactions",
    memeSoundsOn: "Enabled",
    memeSoundsOff: "Disabled",
    installApp: "Install",
    installAppDescription:
      "Installs the PWA from the browser as a standalone app on this device.",
    installUnavailable:
      "Use the browser menu and choose Apps > Install this site as an app.",
    prepareOffline: "Prepare offline",
    prepareOfflineDescription:
      "Saves the PWA and current event artwork on this device for use without internet. This may use storage space.",
    preparingOffline: "Preparing this event for offline use...",
    offlineReady:
      "Offline mode ready: {cached} files saved and {failed} unavailable.",
    offlineUnavailable:
      "This browser does not provide the required offline storage.",
    offlineFailed: "Could not finish offline preparation.",
    runSession: "Simulate session",
    runSessionDescription:
      "Runs one session with the current settings and shows every reward.",
    runMonteCarlo: "Run Monte Carlo",
    runMonteCarloDescription:
      "Runs many sessions to estimate risk, profit, and vehicle odds.",
    exportJson: "Export JSON",
    exportJsonDescription:
      "Downloads settings, probabilities, and results as a JSON file.",
    exportCsv: "Export CSV",
    exportCsvDescription:
      "Downloads the latest session history as a spreadsheet-friendly CSV.",
    import: "Import",
    importDescription:
      "Loads settings and results from a JSON file exported by the app.",
    resetApp: "App defaults",
    resetAppDescription:
      "Restores the initial event, balance, odds, items, personal audio, filters, and results.",
    inputs: "Inputs",
    resetPreset: "Reset preset",
    resetPresetDescription:
      "Restores only the selected event pool and its official costs.",
    initialBalance: "Total / initial balance",
    boxCost: "Box cost",
    keyCost: "Key cost",
    manualOpenings: "Manual openings",
    monteCarloSessions: "Monte Carlo sessions",
    gjnToSl: "1 GJN in SL",
    autoSpend: "Auto-bet full balance in batches of 10 boxes",
    reinvestSl: "Reinvest SL rewards during the session",
    costPerOpen: "Cost per opening",
    withCurrentBalance: "With the current initial balance, you can buy at least",
    boxesBeforeRewards: "box(es) before SL rewards.",
    autoNote:
      "Auto mode runs 10 per batch until the balance cannot pay for another box.",
    calculatedChances: "Calculated odds",
    vehiclePerBox: "Vehicle per box",
    rarePerBox: "Rare per box",
    atLeastOneVehicle: ">= 1 vehicle",
    atLeastOneRare: ">= 1 rare",
    probabilityTotal: "Total edited probabilities",
    normalized: "If it does not total 100%, the simulator normalizes the weights.",
    whatOfficial: "What is official",
    whatEstimated: "What is estimated",
    sessionSpent: "Session spent",
    equivalentReturn: "Equivalent return",
    netResult: "Net result",
    vehiclesObtained: "Vehicles obtained",
    sessionResult: "Session result",
    noRun: "No run",
    openings: "opening(s)",
    batches: "batch(es)",
    vehicles: "Vehicles",
    rare: "rare",
    noVehicle: "No vehicle in this session.",
    hoverVehicle: "Hover or use Tab to see the vehicle stat card.",
    marketValue: "Configured market value",
    marketEstimate: "Editable estimate",
    noMarketQuote: "No quote configured",
    slEquivalentLabel: "SL equivalent",
    premiumVehicle: "Premium vehicle",
    nonPremiumVehicle: "Not premium",
    squadronVehicle: "Squadron vehicle",
    rankLabel: "Rank",
    battleRating: "Battle Rating",
    researchCountry: "Research country",
    mainRole: "Main role",
    officialWiki: "Open official Wiki",
    gaijinMarket: "Open Gaijin Market",
    jackpot: "JACKPOT",
    distribution: "Distribution",
    runSessionForDistribution: "Run a session to see the distribution.",
    runSessionForResults:
      "Run a session to see history, return, vehicles, and distribution.",
    notRun: "Not run",
    chanceProfit: "Equivalent profit",
    avgVehicles: "Average vehicles",
    avgNet: "Average net",
    medianNet: "Median net",
    netDistribution: "Net result distribution",
    topRewards: "Top observed rewards",
    runManyForRisk:
      "Run many sessions to estimate risk, median, extremes, and profit chance.",
    editors: "Editors",
    probabilities: "Probabilities",
    vehiclesAndGjn: "Vehicles and GJN",
    sources: "Sources",
    items: "Items",
    opening: "Opening",
    reelReady: "The box reel appears here after a simulation.",
    reelSpinning: "Drawing items from the pool...",
    reelInProgress: "The item reel is still spinning.",
    lastDrop: "Last drop",
    topPrize: "Top prize in this pool",
    topPrizeChance: "Estimated chance per box",
    itemCatalog: "Full drop catalog",
    itemCatalogNote:
      "Extracted from official event lists. Weight, rarity, and GJN are editable in the simulator.",
    searchItems: "Search item",
    allCategories: "All categories",
    allRarities: "All rarities",
    rarity: "Rarity",
    event: "Event",
    itemCount: "items",
    couponPossible: "Can drop as coupon",
    directOnly: "Direct to account",
    sourcePage: "Source page",
    source: "Source",
    noItemsMatch: "No item matches the current filter.",
    editableProbabilities: "Editable probabilities",
    addReward: "Add reward",
    addRewardDescription:
      "Creates a new reward category with editable chance and value.",
    icon: "Icon",
    reward: "Reward",
    type: "Type",
    chance: "Chance %",
    origin: "Source",
    iconUrl: "Icon URL",
    weightsValues: "Vehicles, weights, and values",
    addVehicle: "Add vehicle",
    addVehicleDescription:
      "Adds a manual vehicle to the current pool for weight and value editing.",
    totalWeight: "Total pool weight",
    rareWeightNote:
      "If a rare vehicle has a tiny weight, it still remains inside the overall vehicle chance.",
    name: "Name",
    weight: "Weight",
    officialOrWikiUrl: "Official or wiki URL",
    coupon: "Coupon",
    remove: "Remove",
    removeDescription: "Removes this vehicle from the current pool.",
    sourcesUsed: "Sources used in this preset",
    attemptHistory: "Attempt history",
    lastShown: "Last",
    shown: "shown",
    rewardWord: "Reward",
    normal: "normal",
    directAccount: "direct to account",
    historyEmpty: "History appears here after the first session.",
    newReward: "New reward",
    addedManually: "Added manually.",
    newVehicle: "New vehicle",
    vehicleAddedManually: "Added manually.",
    appDefaultsRestored: "Default application settings restored.",
    audio: "Audio",
    audioLibrary: "Personal sound pack",
    audioLibraryNote:
      "Import audio only. Files stay in this browser and are not included in JSON exports.",
    audioLoss: "Heavy loss",
    audioWeak: "Weak item",
    audioValuable: "Valuable vehicle",
    audioJackpot: "Jackpot",
    chooseAudio: "Choose audio",
    chooseAudioDescription:
      "Adds personal audio clips for this result type and language.",
    clearAudio: "Clear audio",
    clearAudioDescription:
      "Removes this category's personal clips from the current browser.",
    audioLoaded: "audio clips loaded",
    audioImported: "Audio clips imported into this browser.",
    audioCleared: "Audio clips removed from this category.",
    tabProbabilitiesDescription: "Opens the category probability editor.",
    tabVehiclesDescription: "Opens the vehicle, weight, and GJN value editor.",
    tabItemsDescription: "Opens the complete event item catalog.",
    tabAudioDescription: "Opens the personal audio reaction manager.",
    tabSourcesDescription: "Shows the official and estimated sources used.",
    creatorProfiles: "Creator profiles",
    unofficialProject: "Unofficial community project",
    sessionSimulated: "Session simulated",
    stoppedSafety:
      "Stopped at the local safety limit; export/reduce history for larger runs.",
    monteCarloDone: "Monte Carlo complete",
    sessionsSimulated: "sessions simulated.",
    reductionNeeded: "Reduction needed",
    openingsRequested: "requested openings.",
    localLimit: "The local limit is",
    keepResponsive: "to keep the browser responsive.",
    presetRestored: "Pool reset to the original preset.",
    runBeforeCsv: "Run a single session before exporting CSV history.",
    importDone: "Import complete.",
    importFailed: "Import failed.",
    badFile: "File is not in the expected format.",
  },
} as const;

const numberFormat = new Intl.NumberFormat("pt-BR");
function clonePreset(preset: EventPreset): EventPreset {
  return JSON.parse(JSON.stringify(preset)) as EventPreset;
}

function vehicleDataKey(name: string) {
  return getVehicleProfile(name)?.gameId ?? vehicleProfileKey(name);
}

const configuredVehicleValues = new Map<string, number>();
for (const event of eventPresets) {
  for (const vehicle of event.vehicles) {
    const key = vehicleDataKey(vehicle.name);
    configuredVehicleValues.set(
      key,
      Math.max(configuredVehicleValues.get(key) ?? 0, vehicle.gjnValue),
    );
  }
}
configuredVehicleValues.set("ussr_su_76m_5st_kav_corps", 30);

function hydrateItemPool(preset: EventPreset, pool: DroppableItem[]) {
  const vehicleByName = new Map(
    preset.vehicles.map((vehicle) => [vehicleDataKey(vehicle.name), vehicle]),
  );

  return pool.map((item) => {
    const key = vehicleDataKey(item.name);
    const matchingVehicle = vehicleByName.get(key);
    const profile = item.kind === "vehicle" ? getVehicleProfile(item.name) : undefined;
    const configuredValue = matchingVehicle?.gjnValue ?? configuredVehicleValues.get(key) ?? 0;

    return {
      ...item,
      weight: matchingVehicle?.weight ?? item.weight,
      gjnValue: item.gjnValue || configuredValue,
      iconUrl:
        item.iconUrl ??
        matchingVehicle?.iconUrl ??
        profile?.imageUrl ??
        rewardArtFor(item.categoryId),
      rarity: matchingVehicle?.rare ? ("legendary" as ItemRarity) : item.rarity,
      couponPossible: matchingVehicle?.couponPossible ?? item.couponPossible,
      directOnly: matchingVehicle ? !matchingVehicle.couponPossible : item.directOnly,
    };
  });
}

function cloneOfficialItemPool(preset: EventPreset) {
  const official = (officialItemPools[preset.id] ?? []).map((item) => ({ ...item }));
  return hydrateItemPool(preset, official);
}

function itemCategoryLabel(categoryId: string, language: Language) {
  return itemCategoryLabels[categoryId]?.[language] ?? categoryId;
}

function formatSl(value: number) {
  return `${numberFormat.format(Math.round(value))} SL`;
}

function formatPercent(value: number) {
  if (!Number.isFinite(value)) return "0%";
  return `${value.toLocaleString("pt-BR", {
    minimumFractionDigits: value < 1 && value > 0 ? 3 : 1,
    maximumFractionDigits: value < 1 && value > 0 ? 3 : 1,
  })}%`;
}

function numericValue(value: string, fallback = 0) {
  const parsed = Number(value.replace(",", "."));
  return Number.isFinite(parsed) ? parsed : fallback;
}

function totalProbability(categories: RewardCategory[]) {
  return categories.reduce((sum, item) => sum + Math.max(0, item.probability), 0);
}

function weightedPick<T>(
  items: T[],
  getWeight: (item: T) => number,
  random = Math.random,
) {
  const total = items.reduce((sum, item) => sum + Math.max(0, getWeight(item)), 0);
  if (total <= 0) return items[0];
  let roll = random() * total;
  for (const item of items) {
    roll -= Math.max(0, getWeight(item));
    if (roll <= 0) return item;
  }
  return items[items.length - 1];
}

function calculateAnalyticChance(
  preset: EventPreset,
  itemPool: DroppableItem[],
  openings: number,
) {
  const probabilityTotal = totalProbability(preset.categories);
  const vehicleCategory = preset.categories.find((item) => item.kind === "vehicle");
  const vehicleProbability =
    probabilityTotal > 0 && vehicleCategory
      ? Math.max(0, vehicleCategory.probability) / probabilityTotal
      : 0;
  const vehicleItems = itemPool.filter((item) => item.categoryId === "vehicle");
  const vehicleWeightTotal = vehicleItems.reduce(
    (sum, item) => sum + Math.max(0, item.weight),
    0,
  );
  const rareWeight = vehicleItems.reduce(
    (sum, item) =>
      sum + (item.rarity === "legendary" ? Math.max(0, item.weight) : 0),
    0,
  );
  const rareProbability =
    vehicleWeightTotal > 0 ? vehicleProbability * (rareWeight / vehicleWeightTotal) : 0;
  const atLeastOneVehicle = 1 - (1 - vehicleProbability) ** openings;
  const atLeastOneRare = 1 - (1 - rareProbability) ** openings;

  return {
    vehiclePerOpen: vehicleProbability * 100,
    rarePerOpen: rareProbability * 100,
    atLeastOneVehicle: Math.max(0, Math.min(1, atLeastOneVehicle)) * 100,
    atLeastOneRare: Math.max(0, Math.min(1, atLeastOneRare)) * 100,
  };
}

function simulateSession(
  preset: EventPreset,
  itemPool: DroppableItem[],
  settings: SimSettings,
  sessionId: number,
  keepAttempts: boolean,
): SingleRun {
  const costPerOpen = Math.max(0, preset.costBox + preset.costKey);
  const categoryCounts: Record<string, number> = {};
  const itemCounts: Record<string, number> = {};
  const rarityCounts = {
    common: 0,
    uncommon: 0,
    rare: 0,
    epic: 0,
    legendary: 0,
  } satisfies Record<ItemRarity, number>;
  const vehicles: string[] = [];
  const rareVehicles: string[] = [];
  const attempts: AttemptResult[] = [];
  const batchSize = Math.max(1, Math.floor(settings.batchSize || 10));
  const manualTargetOpenings = Math.max(1, Math.floor(settings.openings));
  const autoMode = settings.autoSpendAllBatches;
  const safetyLimit = keepAttempts && autoMode ? maxSingleAutoOpenings : Number.MAX_SAFE_INTEGER;

  let balance = settings.initialSl;
  let spent = 0;
  let slReward = 0;
  let gjnReward = 0;
  let slEquivalentReturn = 0;
  let attemptIndex = 0;
  let batchNumber = 0;
  let stoppedBySafetyLimit = false;

  while (true) {
    if (!autoMode && attemptIndex >= manualTargetOpenings) break;
    if (costPerOpen > 0 && balance < costPerOpen) break;
    if (costPerOpen <= 0 && autoMode) break;
    if (attemptIndex >= safetyLimit) {
      stoppedBySafetyLimit = true;
      break;
    }

    const remainingManual = autoMode
      ? Number.MAX_SAFE_INTEGER
      : manualTargetOpenings - attemptIndex;
    const affordableNow =
      costPerOpen > 0 ? Math.floor(balance / costPerOpen) : remainingManual;
    const currentBatchSize = autoMode
      ? Math.min(batchSize, affordableNow, safetyLimit - attemptIndex)
      : Math.min(batchSize, remainingManual, affordableNow);

    if (currentBatchSize <= 0) break;
    batchNumber += 1;

    for (let j = 0; j < currentBatchSize; j += 1) {
      attemptIndex += 1;
      balance -= costPerOpen;
      spent += costPerOpen;

      const category = weightedPick(preset.categories, (item) => item.probability);
      if (!category) break;
      categoryCounts[category.id] = (categoryCounts[category.id] ?? 0) + 1;

      const candidates = itemPool.filter((item) => item.categoryId === category.id);
      const droppedItem = candidates.length
        ? weightedPick(candidates, (item) => item.weight)
        : undefined;

      if (droppedItem) {
        itemCounts[droppedItem.id] = (itemCounts[droppedItem.id] ?? 0) + 1;
        rarityCounts[droppedItem.rarity] += 1;
        if (droppedItem.kind === "vehicle") {
          vehicles.push(droppedItem.name);
          if (droppedItem.rarity === "legendary") rareVehicles.push(droppedItem.name);
        }
      }

      const attemptSl = category.slValue;
      const attemptGjn = category.gjnValue + (droppedItem?.gjnValue ?? 0);
      const attemptSlEquivalent = attemptSl + attemptGjn * settings.gjnToSl;

      slReward += attemptSl;
      gjnReward += attemptGjn;
      slEquivalentReturn += attemptSlEquivalent;
      if (settings.keepSlRewardsInBalance) balance += attemptSl;

      if (keepAttempts) {
        attempts.push({
          attempt: attemptIndex,
          batch: batchNumber,
          categoryId: category.id,
          category: category.label,
          kind: droppedItem?.kind ?? category.kind,
          iconUrl: droppedItem?.iconUrl ?? category.iconUrl,
          itemId: droppedItem?.id,
          itemName: droppedItem?.name,
          itemRarity: droppedItem?.rarity,
          itemSourceUrl: droppedItem?.sourceUrl,
          itemEventName: droppedItem?.eventName,
          itemNote: droppedItem?.note,
          directOnly: droppedItem?.directOnly,
          spent: costPerOpen,
          slReward: attemptSl,
          gjnReward: attemptGjn,
          slEquivalent: attemptSlEquivalent,
          balanceAfter: balance,
          vehicleName: droppedItem?.kind === "vehicle" ? droppedItem.name : undefined,
          rareVehicle: droppedItem?.rarity === "legendary",
          couponPossible: droppedItem?.couponPossible,
        });
      }
    }
  }

  return {
    attempts,
    summary: {
      id: sessionId,
      attempts: attemptIndex,
      batches: batchNumber,
      spent,
      slReward,
      gjnReward,
      slEquivalentReturn,
      netSlEquivalent: slEquivalentReturn - spent,
      endingBalance: balance,
      vehicles,
      rareVehicles,
      categoryCounts,
      itemCounts,
      rarityCounts,
      stoppedBySafetyLimit,
    },
  };
}

function percentile(values: number[], p: number) {
  if (values.length === 0) return 0;
  const index = (values.length - 1) * p;
  const lower = Math.floor(index);
  const upper = Math.ceil(index);
  if (lower === upper) return values[lower];
  return values[lower] + (values[upper] - values[lower]) * (index - lower);
}

function buildDistribution(values: number[], formatter = formatSl) {
  if (values.length === 0) return [];
  const min = Math.min(...values);
  const max = Math.max(...values);
  if (min === max) return [{ label: formatter(min), count: values.length }];

  const binCount = 14;
  const width = (max - min) / binCount;
  const bins = Array.from({ length: binCount }, (_, index) => {
    const start = min + width * index;
    const end = index === binCount - 1 ? max : start + width;
    return { label: `${formatter(start)} a ${formatter(end)}`, count: 0 };
  });

  for (const value of values) {
    const index = Math.min(binCount - 1, Math.floor((value - min) / width));
    bins[index].count += 1;
  }

  return bins;
}

function runMonteCarlo(
  preset: EventPreset,
  itemPool: DroppableItem[],
  settings: SimSettings,
  formatter = formatSl,
) {
  const sessions = Math.max(1, Math.floor(settings.monteCarloSessions));
  const summaries: SessionSummary[] = [];
  const categoryCounts: Record<string, number> = {};
  const itemCounts: Record<string, number> = {};
  const rarityCounts = {
    common: 0,
    uncommon: 0,
    rare: 0,
    epic: 0,
    legendary: 0,
  } satisfies Record<ItemRarity, number>;

  for (let i = 0; i < sessions; i += 1) {
    const result = simulateSession(preset, itemPool, settings, i + 1, false);
    summaries.push(result.summary);
    for (const [categoryId, count] of Object.entries(result.summary.categoryCounts)) {
      categoryCounts[categoryId] = (categoryCounts[categoryId] ?? 0) + count;
    }
    for (const [itemId, count] of Object.entries(result.summary.itemCounts)) {
      itemCounts[itemId] = (itemCounts[itemId] ?? 0) + count;
    }
    for (const rarity of rarityOrder) {
      rarityCounts[rarity] += result.summary.rarityCounts[rarity];
    }
  }

  const nets = summaries.map((summary) => summary.netSlEquivalent).sort((a, b) => a - b);
  const totalSpent = summaries.reduce((sum, item) => sum + item.spent, 0);
  const totalReturn = summaries.reduce((sum, item) => sum + item.slEquivalentReturn, 0);
  const totalVehicles = summaries.reduce((sum, item) => sum + item.vehicles.length, 0);
  const withVehicles = summaries.filter((item) => item.vehicles.length > 0).length;
  const withRare = summaries.filter((item) => item.rareVehicles.length > 0).length;
  const withProfit = summaries.filter((item) => item.netSlEquivalent > 0).length;

  return {
    sessions,
    totalOpenings: summaries.reduce((sum, item) => sum + item.attempts, 0),
    averageNet: nets.reduce((sum, item) => sum + item, 0) / sessions,
    medianNet: percentile(nets, 0.5),
    p10Net: percentile(nets, 0.1),
    p90Net: percentile(nets, 0.9),
    bestNet: Math.max(...nets),
    worstNet: Math.min(...nets),
    averageSpent: totalSpent / sessions,
    averageReturn: totalReturn / sessions,
    averageVehicles: totalVehicles / sessions,
    chanceAtLeastOneVehicle: (withVehicles / sessions) * 100,
    chanceAtLeastOneRare: (withRare / sessions) * 100,
    chanceProfit: (withProfit / sessions) * 100,
    distribution: buildDistribution(nets, formatter),
    categoryCounts,
    itemCounts,
    rarityCounts,
  } satisfies MonteCarloResult;
}

function calculateItemProbability(
  preset: EventPreset,
  itemPool: DroppableItem[],
  item: DroppableItem,
) {
  const categoryTotal = totalProbability(preset.categories);
  const category = preset.categories.find((entry) => entry.id === item.categoryId);
  const sameCategory = itemPool.filter((entry) => entry.categoryId === item.categoryId);
  const itemWeightTotal = sameCategory.reduce(
    (sum, entry) => sum + Math.max(0, entry.weight),
    0,
  );
  if (!category || categoryTotal <= 0 || itemWeightTotal <= 0) return 0;
  return (
    (Math.max(0, category.probability) / categoryTotal) *
    (Math.max(0, item.weight) / itemWeightTotal) *
    100
  );
}

const memeAudioDbName = "wt-sl-simulator-personal-audio";
const memeAudioStoreName = "clips";

function openMemeAudioDb() {
  return new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open(memeAudioDbName, 1);
    request.onupgradeneeded = () => {
      const database = request.result;
      if (!database.objectStoreNames.contains(memeAudioStoreName)) {
        database.createObjectStore(memeAudioStoreName, { keyPath: "id" });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function readPersonalMemeSounds() {
  const database = await openMemeAudioDb();
  const records = await new Promise<
    Array<{ id: string; name: string; language: Language; moment: MemeMoment; blob: Blob }>
  >((resolve, reject) => {
    const request = database.transaction(memeAudioStoreName).objectStore(memeAudioStoreName).getAll();
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
  database.close();
  const library = emptyMemeLibrary();
  for (const record of records) {
    library[record.language][record.moment].push({
      id: record.id,
      name: record.name,
      language: record.language,
      moment: record.moment,
      url: URL.createObjectURL(record.blob),
    });
  }
  return library;
}

async function storePersonalMemeSounds(
  language: Language,
  moment: MemeMoment,
  files: File[],
) {
  const database = await openMemeAudioDb();
  const transaction = database.transaction(memeAudioStoreName, "readwrite");
  const store = transaction.objectStore(memeAudioStoreName);
  for (const file of files) {
    store.put({
      id: `${language}-${moment}-${Date.now()}-${crypto.randomUUID()}`,
      name: file.name,
      language,
      moment,
      blob: file,
    });
  }
  await new Promise<void>((resolve, reject) => {
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error);
  });
  database.close();
}

async function clearPersonalMemeSounds(language: Language, moment: MemeMoment) {
  const database = await openMemeAudioDb();
  const transaction = database.transaction(memeAudioStoreName, "readwrite");
  const store = transaction.objectStore(memeAudioStoreName);
  const records = await new Promise<
    Array<{ id: string; language: Language; moment: MemeMoment }>
  >((resolve, reject) => {
    const request = store.getAll();
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
  records
    .filter((record) => record.language === language && record.moment === moment)
    .forEach((record) => store.delete(record.id));
  await new Promise<void>((resolve, reject) => {
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error);
  });
  database.close();
}

async function clearAllPersonalMemeSounds() {
  const database = await openMemeAudioDb();
  const transaction = database.transaction(memeAudioStoreName, "readwrite");
  transaction.objectStore(memeAudioStoreName).clear();
  await new Promise<void>((resolve, reject) => {
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error);
  });
  database.close();
}

function AssetIcon({
  src,
  label,
  kind = "item",
}: {
  src?: string;
  label: string;
  kind?: RewardKind;
}) {
  return (
    <span className={`asset-icon asset-${kind}`}>
      {src ? (
        <img src={src} alt="" loading="lazy" />
      ) : (
        <span aria-hidden="true">{fallbackLetters[kind]}</span>
      )}
      <span className="sr-only">{label}</span>
    </span>
  );
}

function VehicleRewardCard({
  item,
  language,
  gjnToSl,
  compact = false,
}: {
  item: DroppableItem;
  language: Language;
  gjnToSl: number;
  compact?: boolean;
}) {
  const t = ui[language];
  const profile = getVehicleProfile(item.name);
  const imageUrl = profile?.imageUrl ?? item.iconUrl;
  const marketPrice = Math.max(0, item.gjnValue);
  const premiumLabel = profile?.premium
    ? t.premiumVehicle
    : profile?.status === "squadron"
      ? t.squadronVehicle
      : t.nonPremiumVehicle;
  const marketLink = `https://trade.gaijin.net/?q=${encodeURIComponent(item.name)}`;

  return (
    <article
      className={`vehicle-reward-card ${compact ? "is-compact" : ""}`}
      tabIndex={0}
      aria-label={`${item.name}. ${t.hoverVehicle}`}
    >
      <div className="vehicle-reward-summary">
        <AssetIcon src={imageUrl} label={item.name} kind="vehicle" />
        <span>
          <strong>{item.name}</strong>
          <small>
            {profile?.rank ? `${t.rankLabel} ${profile.rank}` : t.marketEstimate}
          </small>
        </span>
        {item.rarity === "legendary" ? <b>{t.jackpot}</b> : null}
      </div>
      <div className="vehicle-stat-popover" role="tooltip">
        <div className="vehicle-stat-hero">
          {imageUrl ? <img src={imageUrl} alt="" loading="lazy" /> : null}
          <div className="vehicle-stat-shade" />
          <div className="vehicle-stat-title">
            <span>{profile?.country ?? item.eventName}</span>
            <strong>{item.name}</strong>
            <small>{premiumLabel}</small>
          </div>
        </div>
        <div className="vehicle-stat-body">
          <div className="vehicle-stat-grid">
            <span>
              <small>{t.rankLabel}</small>
              <strong>{profile?.rank ?? "-"}</strong>
            </span>
            <span>
              <small>{t.mainRole}</small>
              <strong>{profile?.role ?? rewardKindLabels.vehicle[language]}</strong>
            </span>
            <span>
              <small>{t.researchCountry}</small>
              <strong>{profile?.country ?? "-"}</strong>
            </span>
          </div>
          <div className="vehicle-br-row">
            <small>{t.battleRating}</small>
            <span><b>AB</b> {profile?.battleRating.arcade ?? "-"}</span>
            <span><b>RB</b> {profile?.battleRating.realistic ?? "-"}</span>
            <span><b>SB</b> {profile?.battleRating.simulator ?? "-"}</span>
          </div>
          <div className="vehicle-market-row">
            <span>
              <small>{t.marketValue}</small>
              <strong>
                {marketPrice > 0 ? `${marketPrice.toLocaleString(language === "pt" ? "pt-BR" : "en-US", { maximumFractionDigits: 2 })} GJN` : t.noMarketQuote}
              </strong>
            </span>
            <span>
              <small>{t.slEquivalentLabel}</small>
              <strong>{formatSl(marketPrice * gjnToSl)}</strong>
            </span>
          </div>
          <small className="market-disclaimer">{t.marketEstimate}</small>
          <div className="vehicle-stat-links">
            {profile?.wikiUrl ? (
              <a href={profile.wikiUrl} target="_blank" rel="noreferrer">
                {t.officialWiki}
              </a>
            ) : null}
            <a href={marketLink} target="_blank" rel="noreferrer">
              {t.gaijinMarket}
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

function StatCard({
  label,
  value,
  tone = "neutral",
}: {
  label: string;
  value: string;
  tone?: "neutral" | "good" | "bad";
}) {
  return (
    <div className={`stat-card stat-${tone}`}>
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function BarList({
  rows,
  total,
  percentFormatter = formatPercent,
}: {
  rows: Array<{ label: string; value: number; iconUrl?: string; kind?: RewardKind }>;
  total: number;
  percentFormatter?: (value: number) => string;
}) {
  const maxValue = Math.max(...rows.map((row) => row.value), 1);
  return (
    <div className="bar-list">
      {rows.map((row) => (
        <div className="bar-row" key={row.label}>
          <div className="bar-label">
            <AssetIcon src={row.iconUrl} label={row.label} kind={row.kind ?? "item"} />
            <span>{row.label}</span>
          </div>
          <div className="bar-track" aria-hidden="true">
            <span style={{ width: `${Math.max(2, (row.value / maxValue) * 100)}%` }} />
          </div>
          <strong>{percentFormatter(total > 0 ? (row.value / total) * 100 : 0)}</strong>
        </div>
      ))}
    </div>
  );
}

function getAudioContext(ref: MutableRefObject<AudioContext | null>) {
  if (typeof window === "undefined") return null;
  if (!ref.current) {
    const AudioContextCtor =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioContextCtor) return null;
    ref.current = new AudioContextCtor();
  }
  return ref.current;
}

function beep(
  context: AudioContext,
  time: number,
  frequency: number,
  duration: number,
  gainValue: number,
  type: OscillatorType = "square",
) {
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, time);
  gain.gain.setValueAtTime(0.0001, time);
  gain.gain.exponentialRampToValueAtTime(gainValue, time + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);
  oscillator.connect(gain);
  gain.connect(context.destination);
  oscillator.start(time);
  oscillator.stop(time + duration + 0.02);
}

function playSlotSound(
  ref: MutableRefObject<AudioContext | null>,
  enabled: boolean,
  summary?: SessionSummary,
) {
  if (!enabled) return;
  const context = getAudioContext(ref);
  if (!context) return;
  void context.resume();

  const start = context.currentTime + 0.015;
  const ticks = 30;
  let tickTime = start;
  for (let i = 0; i < ticks; i += 1) {
    const progress = i / (ticks - 1);
    beep(context, tickTime, 310 + (i % 4) * 34, 0.026, 0.028, "square");
    tickTime += 0.035 + progress ** 3 * 0.23;
  }

  const finish = tickTime + 0.04;
  const hasRare = (summary?.rareVehicles.length ?? 0) > 0;
  const hasVehicle = (summary?.vehicles.length ?? 0) > 0;
  const hasSlReturn = (summary?.slReward ?? 0) > 0;

  if (hasSlReturn) {
    [740, 930, 1180].forEach((frequency, index) => {
      beep(context, finish + index * 0.06, frequency, 0.045, 0.05, "triangle");
    });
  }

  if (hasVehicle) {
    [392, 523, 659, 784].forEach((frequency, index) => {
      beep(context, finish + 0.12 + index * 0.08, frequency, 0.11, 0.055, "sawtooth");
    });
  }

  if (hasRare) {
    [523, 659, 784, 1046, 1318].forEach((frequency, index) => {
      beep(context, finish + 0.16 + index * 0.07, frequency, 0.16, 0.07, "triangle");
    });
  }

  if (!hasSlReturn && !hasVehicle) {
    beep(context, finish, 190, 0.08, 0.035, "sine");
    beep(context, finish + 0.09, 145, 0.12, 0.025, "sine");
  }
}

const memeReactionLines: Record<Language, Record<MemeMoment, string[]>> = {
  pt: {
    loss: [
      "O saldo pediu baixa do servico.",
      "Foi quase. Quase nada.",
      "A caixa ganhou de lavada.",
    ],
    weak: [
      "Isso nao paga nem a chave.",
      "Premio de participacao desbloqueado.",
      "Parabens pelo item. Eu acho.",
    ],
    valuable: [
      "Veiculo na conta. Agora ficou serio.",
      "Esse drop pagou o cafe do hangar.",
      "A sorte finalmente entrou na partida.",
    ],
    jackpot: [
      "O hangar inteiro ouviu essa.",
      "Agora sim, comandante. Jackpot.",
      "Isso aqui virou patrimonio.",
    ],
  },
  en: {
    loss: [
      "The balance has left the battle.",
      "That was almost something.",
      "The box won by a landslide.",
    ],
    weak: [
      "That does not even pay for the key.",
      "Participation reward unlocked.",
      "Congratulations on the item. Probably.",
    ],
    valuable: [
      "Vehicle secured. Now we are talking.",
      "That drop paid the hangar bill.",
      "Luck has finally joined the match.",
    ],
    jackpot: [
      "The whole hangar heard that one.",
      "Now that is a jackpot, commander.",
      "This drop belongs in a museum.",
    ],
  },
};

function getMemeMoment(summary: SessionSummary, itemPool: DroppableItem[]): MemeMoment {
  const wonItems = Object.keys(summary.itemCounts)
    .map((id) => itemPool.find((item) => item.id === id))
    .filter((item): item is DroppableItem => Boolean(item));
  const bestVehicleValue = Math.max(
    0,
    ...wonItems.filter((item) => item.kind === "vehicle").map((item) => item.gjnValue),
  );
  if (summary.rareVehicles.length || bestVehicleValue >= 500) return "jackpot";
  if (bestVehicleValue >= 75) return "valuable";
  if (summary.spent > 0 && summary.slEquivalentReturn / summary.spent < 0.35) return "loss";
  return "weak";
}

function playMemeReaction(
  settings: SimSettings,
  summary: SessionSummary,
  itemPool: DroppableItem[],
  library: MemeSoundLibrary,
) {
  if (!settings.soundEnabled || !settings.memeSoundsEnabled || typeof window === "undefined") {
    return;
  }
  const moment = getMemeMoment(summary, itemPool);
  const customClips = library[settings.language][moment];
  window.setTimeout(() => {
    if (customClips.length) {
      const clip = customClips[Math.floor(Math.random() * customClips.length)];
      const audio = new Audio(clip.url);
      audio.volume = 0.82;
      void audio.play().catch(() => undefined);
      return;
    }
    if (!builtInVoicesEnabled || !("speechSynthesis" in window)) return;
    const lines = memeReactionLines[settings.language][moment];
    const utterance = new SpeechSynthesisUtterance(
      lines[Math.floor(Math.random() * lines.length)],
    );
    utterance.lang = settings.language === "pt" ? "pt-BR" : "en-US";
    utterance.rate = moment === "jackpot" ? 0.92 : 1.04;
    utterance.pitch = moment === "loss" ? 0.78 : moment === "jackpot" ? 1.18 : 1;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  }, reelSpinDurationMs + 120);
}

export default function Home() {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const reelTimerRef = useRef<number | null>(null);
  const [preset, setPreset] = useState<EventPreset>(() => clonePreset(defaultPreset));
  const [itemPool, setItemPool] = useState<DroppableItem[]>(() =>
    cloneOfficialItemPool(defaultPreset),
  );
  const [settings, setSettings] = useState<SimSettings>(defaultSettings);
  const [singleRun, setSingleRun] = useState<SingleRun | null>(null);
  const [monteCarlo, setMonteCarlo] = useState<MonteCarloResult | null>(null);
  const [activePanel, setActivePanel] = useState<
    "probabilities" | "vehicles" | "items" | "audio" | "sources"
  >("probabilities");
  const [itemSearch, setItemSearch] = useState("");
  const [itemCategoryFilter, setItemCategoryFilter] = useState("all");
  const [itemRarityFilter, setItemRarityFilter] = useState<"all" | ItemRarity>("all");
  const [statusMessage, setStatusMessage] = useState(ui[defaultSettings.language].ready);
  const [importError, setImportError] = useState("");
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isPreparingOffline, setIsPreparingOffline] = useState(false);
  const [memeLibrary, setMemeLibrary] = useState<MemeSoundLibrary>(emptyMemeLibrary);
  const [selectedQuickOpening, setSelectedQuickOpening] = useState<number>(10);
  const [reelAttempt, setReelAttempt] = useState<AttemptResult | null>(null);
  const [revealedAttempt, setRevealedAttempt] = useState<AttemptResult | null>(null);
  const [isReelSpinning, setIsReelSpinning] = useState(false);
  const [reelSpinKey, setReelSpinKey] = useState(0);
  const language = settings.language;
  const t = ui[language];
  const memeMomentLabels: Record<MemeMoment, string> = {
    loss: t.audioLoss,
    weak: t.audioWeak,
    valuable: t.audioValuable,
    jackpot: t.audioJackpot,
  };
  const localizedNumber = useMemo(() => {
    return new Intl.NumberFormat(language === "pt" ? "pt-BR" : "en-US");
  }, [language]);
  const localizedGjn = useMemo(() => {
    return new Intl.NumberFormat(language === "pt" ? "pt-BR" : "en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  }, [language]);
  const showSl = (value: number) => `${localizedNumber.format(Math.round(value))} SL`;
  const showPercent = (value: number) => {
    if (!Number.isFinite(value)) return "0%";
    return `${value.toLocaleString(language === "pt" ? "pt-BR" : "en-US", {
      minimumFractionDigits: value < 1 && value > 0 ? 3 : 1,
      maximumFractionDigits: value < 1 && value > 0 ? 3 : 1,
    })}%`;
  };
  const officialText =
    language === "en" ? (preset.officialStatusEn ?? preset.officialStatus) : preset.officialStatus;
  const estimatedText =
    language === "en"
      ? (preset.probabilityStatusEn ?? preset.probabilityStatus)
      : preset.probabilityStatus;

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (!raw) return;
      const parsed = JSON.parse(raw) as SavedState;
      if (parsed.version === 1 && parsed.preset && parsed.settings) {
        const restoredLanguage = parsed.settings.language ?? defaultSettings.language;
        window.setTimeout(() => {
          setPreset(parsed.preset);
          setItemPool(
            parsed.itemPool
              ? hydrateItemPool(parsed.preset, parsed.itemPool)
              : cloneOfficialItemPool(parsed.preset),
          );
          setSettings({
            ...defaultSettings,
            ...parsed.settings,
            batchSize: parsed.settings.batchSize ?? 10,
            memeSoundsEnabled: false,
          });
          setSingleRun(parsed.singleRun);
          setMonteCarlo(parsed.monteCarlo);
          const restoredAttempt = parsed.singleRun?.attempts.at(-1) ?? null;
          setReelAttempt(restoredAttempt);
          setRevealedAttempt(restoredAttempt);
          setStatusMessage(ui[restoredLanguage].restored);
        });
      }
    } catch {
      window.setTimeout(() => setStatusMessage(ui[defaultSettings.language].restoreFailed));
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = language === "pt" ? "pt-BR" : "en";
  }, [language]);

  useEffect(() => {
    window.speechSynthesis?.cancel();
  }, []);

  useEffect(() => {
    return () => {
      if (reelTimerRef.current !== null) window.clearTimeout(reelTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if ("serviceWorker" in navigator) {
      void navigator.serviceWorker
        .register("/sw.js", { updateViaCache: "none" })
        .then((registration) => registration.update())
        .catch(() => undefined);
    }
    const installed = window.matchMedia("(display-mode: standalone)").matches;
    window.setTimeout(() => setIsInstalled(installed));
    const captureInstallPrompt = (event: Event) => {
      event.preventDefault();
      setInstallPrompt(event as BeforeInstallPromptEvent);
    };
    const markInstalled = () => {
      setIsInstalled(true);
      setInstallPrompt(null);
    };
    window.addEventListener("beforeinstallprompt", captureInstallPrompt);
    window.addEventListener("appinstalled", markInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", captureInstallPrompt);
      window.removeEventListener("appinstalled", markInstalled);
    };
  }, []);

  useEffect(() => {
    let active = true;
    void readPersonalMemeSounds()
      .then((library) => {
        if (active) setMemeLibrary(library);
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const state: SavedState = {
      version: 1,
      exportedAt: new Date().toISOString(),
      preset,
      settings,
      itemPool,
      singleRun,
      monteCarlo,
    };
    window.localStorage.setItem(storageKey, JSON.stringify(state));
  }, [preset, settings, itemPool, singleRun, monteCarlo]);

  const probabilityTotal = useMemo(() => totalProbability(preset.categories), [preset]);
  const probabilityLegend = useMemo(
    () =>
      preset.categories
        .map((category, index) => ({
          category,
          color: probabilityPalette[index % probabilityPalette.length],
        }))
        .sort((a, b) => b.category.probability - a.category.probability),
    [preset.categories],
  );
  const probabilityDonutBackground = useMemo(() => {
    const total = totalProbability(preset.categories);
    if (total <= 0) return "conic-gradient(#243545 0 100%)";
    let cursor = 0;
    const stops = preset.categories.map((category, index) => {
      const start = cursor;
      cursor += (Math.max(0, category.probability) / total) * 100;
      return `${probabilityPalette[index % probabilityPalette.length]} ${start}% ${cursor}%`;
    });
    return `conic-gradient(${stops.join(", ")})`;
  }, [preset.categories]);
  const costPerOpen = preset.costBox + preset.costKey;
  const maxAffordableOpenings =
    costPerOpen > 0 ? Math.floor(settings.initialSl / costPerOpen) : settings.openings;
  const analyticOpenings = settings.autoSpendAllBatches
    ? Math.max(0, maxAffordableOpenings)
    : settings.openings;
  const analytic = useMemo(
    () => calculateAnalyticChance(preset, itemPool, analyticOpenings),
    [preset, itemPool, analyticOpenings],
  );
  const vehicleItems = useMemo(
    () => itemPool.filter((item) => item.categoryId === "vehicle"),
    [itemPool],
  );
  const totalVehicleWeight = vehicleItems.reduce(
    (sum, item) => sum + Math.max(0, item.weight),
    0,
  );
  const availableItemCategories = useMemo(() => {
    return Array.from(new Set(itemPool.map((item) => item.categoryId))).sort();
  }, [itemPool]);
  const filteredItemPool = useMemo(() => {
    const query = itemSearch.trim().toLowerCase();
    return itemPool
      .filter((item) => itemCategoryFilter === "all" || item.categoryId === itemCategoryFilter)
      .filter((item) => itemRarityFilter === "all" || item.rarity === itemRarityFilter)
      .filter(
        (item) =>
          !query ||
          item.name.toLowerCase().includes(query) ||
          item.eventName.toLowerCase().includes(query) ||
          item.categoryId.toLowerCase().includes(query),
      )
      .sort((a, b) => {
        const rarityDiff = rarityOrder.indexOf(b.rarity) - rarityOrder.indexOf(a.rarity);
        if (rarityDiff) return rarityDiff;
        return a.name.localeCompare(b.name);
      });
  }, [itemPool, itemCategoryFilter, itemRarityFilter, itemSearch]);
  const itemById = useMemo(() => {
    return new Map(itemPool.map((item) => [item.id, item]));
  }, [itemPool]);
  const featuredJackpotItem = useMemo(() => {
    return itemPool.reduce<DroppableItem | null>((best, item) => {
      if (!best) return item;
      const itemValue = (item.slValue ?? 0) + item.gjnValue * settings.gjnToSl;
      const bestValue = (best.slValue ?? 0) + best.gjnValue * settings.gjnToSl;
      return itemValue > bestValue ? item : best;
    }, null);
  }, [itemPool, settings.gjnToSl]);
  const featuredJackpotChance = featuredJackpotItem
    ? calculateItemProbability(preset, itemPool, featuredJackpotItem)
    : 0;
  const lastAttempt = singleRun?.attempts.at(-1) ?? null;
  const reelWinnerAttempt = reelAttempt ?? lastAttempt;
  const reelItems = useMemo(() => {
    const base = itemPool.length ? itemPool : cloneOfficialItemPool(preset);
    const categoryChance = new Map(
      preset.categories.map((category) => [category.id, Math.max(0, category.probability)]),
    );
    const categoryWeightTotals = new Map<string, number>();
    for (const item of base) {
      categoryWeightTotals.set(
        item.categoryId,
        (categoryWeightTotals.get(item.categoryId) ?? 0) + Math.max(0, item.weight),
      );
    }

    const weightedItems = base.map((item) => {
      const itemWeightTotal = categoryWeightTotals.get(item.categoryId) ?? 0;
      const withinCategory = itemWeightTotal > 0 ? Math.max(0, item.weight) / itemWeightTotal : 1;
      return {
        item,
        weight: (categoryChance.get(item.categoryId) ?? 0.0001) * withinCategory,
      };
    });
    const totalWeight = weightedItems.reduce((sum, entry) => sum + entry.weight, 0);
    let seed = `${preset.id}:${reelWinnerAttempt?.attempt ?? 0}:${reelWinnerAttempt?.itemId ?? "ready"}`
      .split("")
      .reduce((value, character) => Math.imul(value ^ character.charCodeAt(0), 16777619), 2166136261) >>> 0;
    const random = () => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    const pickWeightedItem = () => {
      if (!weightedItems.length) return base[0];
      let target = random() * Math.max(totalWeight, 1);
      for (const entry of weightedItems) {
        target -= entry.weight;
        if (target <= 0) return entry.item;
      }
      return weightedItems.at(-1)?.item ?? base[0];
    };

    const picks = Array.from({ length: reelItemCount }, pickWeightedItem);
    const dropped = reelWinnerAttempt?.itemId
      ? base.find((item) => item.id === reelWinnerAttempt.itemId)
      : base.find((item) => item.name === reelWinnerAttempt?.itemName);
    if (dropped) picks[reelWinnerIndex] = dropped;
    return picks;
  }, [itemPool, preset, reelWinnerAttempt]);
  const reelStripStyle = {
    "--reel-target": `${-(
      reelStripPaddingPx +
      reelWinnerIndex * reelCardStepPx +
      reelCardHalfWidthPx
    )}px`,
  } as CSSProperties;

  const categoryRows = useMemo(() => {
    return preset.categories
      .map((category) => ({
        label: category.label,
        value: singleRun?.summary.categoryCounts[category.id] ?? 0,
        iconUrl: category.iconUrl,
        kind: category.kind,
      }))
      .filter((row) => row.value > 0)
      .sort((a, b) => b.value - a.value);
  }, [preset.categories, singleRun]);

  const monteCarloCategoryRows = useMemo(() => {
    return preset.categories
      .map((category) => ({
        label: category.label,
        value: monteCarlo?.categoryCounts[category.id] ?? 0,
        iconUrl: category.iconUrl,
        kind: category.kind,
      }))
      .filter((row) => row.value > 0)
      .sort((a, b) => b.value - a.value)
      .slice(0, 10);
  }, [preset.categories, monteCarlo]);
  const monteCarloItemRows = useMemo(() => {
    if (!monteCarlo) return [];
    return Object.entries(monteCarlo.itemCounts)
      .map(([itemId, value]) => {
        const item = itemById.get(itemId);
        return {
          label: item?.name ?? itemId,
          value,
          iconUrl: item?.iconUrl,
          kind: item?.kind ?? "item",
        };
      })
      .filter((row) => row.value > 0)
      .sort((a, b) => b.value - a.value)
      .slice(0, 10);
  }, [itemById, monteCarlo]);

  function clearReel(nextAttempt: AttemptResult | null = null) {
    if (reelTimerRef.current !== null) {
      window.clearTimeout(reelTimerRef.current);
      reelTimerRef.current = null;
    }
    setIsReelSpinning(false);
    setReelAttempt(nextAttempt);
    setRevealedAttempt(nextAttempt);
  }

  function startReel(nextAttempt: AttemptResult | null) {
    if (!nextAttempt) {
      clearReel();
      return;
    }
    if (reelTimerRef.current !== null) window.clearTimeout(reelTimerRef.current);
    setReelAttempt(nextAttempt);
    setRevealedAttempt(null);
    setIsReelSpinning(true);
    setReelSpinKey((value) => value + 1);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    reelTimerRef.current = window.setTimeout(
      () => {
        setIsReelSpinning(false);
        setRevealedAttempt(nextAttempt);
        reelTimerRef.current = null;
      },
      reduceMotion ? 60 : reelSpinDurationMs,
    );
  }

  function updatePreset(nextPreset: EventPreset, nextItemPool = cloneOfficialItemPool(nextPreset)) {
    setPreset(nextPreset);
    setItemPool(nextItemPool);
    setItemSearch("");
    setItemCategoryFilter("all");
    setItemRarityFilter("all");
    setSingleRun(null);
    setMonteCarlo(null);
    clearReel();
  }

  function selectPreset(presetId: string) {
    const selected = eventPresets.find((item) => item.id === presetId) ?? defaultPreset;
    updatePreset(clonePreset(selected));
    setStatusMessage(
      language === "pt"
        ? `Pool alterado para ${selected.name}.`
        : `Pool changed to ${selected.name}.`,
    );
  }

  function updateSettings<K extends keyof SimSettings>(key: K, value: SimSettings[K]) {
    setSettings((current) => ({ ...current, [key]: value }));
  }

  async function installApplication() {
    if (isInstalled) {
      setStatusMessage(
        language === "pt" ? "O aplicativo ja esta instalado." : "The app is already installed.",
      );
      return;
    }
    if (!installPrompt) {
      setStatusMessage(t.installUnavailable);
      return;
    }
    await installPrompt.prompt();
    const choice = await installPrompt.userChoice;
    if (choice.outcome === "accepted") setIsInstalled(true);
    setInstallPrompt(null);
  }

  async function prepareOfflineMode() {
    if (!("serviceWorker" in navigator) || !("caches" in window)) {
      setStatusMessage(t.offlineUnavailable);
      return;
    }

    setIsPreparingOffline(true);
    setStatusMessage(t.preparingOffline);
    try {
      const registration = await navigator.serviceWorker.ready;
      const worker = registration.active ?? navigator.serviceWorker.controller;
      if (!worker) throw new Error("No active service worker");

      const documentAssets = Array.from(
        document.querySelectorAll<HTMLScriptElement | HTMLLinkElement>("script[src], link[href]"),
      ).map((element) =>
        element instanceof HTMLScriptElement ? element.src : element.href,
      );
      const eventAssets = itemPool
        .map((item) => item.iconUrl)
        .filter((url): url is string => Boolean(url));
      const urls = Array.from(
        new Set([
          window.location.href,
          "/manifest.webmanifest",
          "/favicon.svg",
          "/icon-192.png",
          "/icon-512.png",
          "/simulator-hangar.png",
          "/og.png",
          preset.heroImageUrl,
          preset.boxIconUrl,
          ...documentAssets,
          ...eventAssets,
        ]),
      ).map((url) => new URL(url, window.location.href).href);

      const result = await new Promise<{ cached: number; failed: number }>((resolve, reject) => {
        const channel = new MessageChannel();
        const timeout = window.setTimeout(() => reject(new Error("Offline cache timeout")), 180_000);
        channel.port1.onmessage = (event: MessageEvent<{ cached?: number; failed?: number }>) => {
          window.clearTimeout(timeout);
          resolve({ cached: event.data.cached ?? 0, failed: event.data.failed ?? 0 });
        };
        worker.postMessage({ type: "PREPARE_OFFLINE", urls }, [channel.port2]);
      });
      setStatusMessage(
        t.offlineReady
          .replace("{cached}", localizedNumber.format(result.cached))
          .replace("{failed}", localizedNumber.format(result.failed)),
      );
    } catch {
      setStatusMessage(t.offlineFailed);
    } finally {
      setIsPreparingOffline(false);
    }
  }

  async function refreshMemeLibrary() {
    const next = await readPersonalMemeSounds();
    setMemeLibrary((current) => {
      for (const currentLanguage of ["pt", "en"] as const) {
        for (const moment of memeMoments) {
          current[currentLanguage][moment].forEach((clip) => URL.revokeObjectURL(clip.url));
        }
      }
      return next;
    });
  }

  async function importMemeAudio(
    event: ChangeEvent<HTMLInputElement>,
    moment: MemeMoment,
  ) {
    const files = Array.from(event.target.files ?? []).filter((file) =>
      file.type.startsWith("audio/"),
    );
    if (!files.length) return;
    await storePersonalMemeSounds(language, moment, files);
    await refreshMemeLibrary();
    event.target.value = "";
    setStatusMessage(t.audioImported);
  }

  async function clearMemeAudio(moment: MemeMoment) {
    await clearPersonalMemeSounds(language, moment);
    await refreshMemeLibrary();
    setStatusMessage(t.audioCleared);
  }

  function updateCategory(
    categoryId: string,
    key: keyof RewardCategory,
    value: string | number,
  ) {
    setPreset((current) => ({
      ...current,
      categories: current.categories.map((category) =>
        category.id === categoryId
          ? {
              ...category,
              [key]:
                key === "probability" || key === "slValue" || key === "gjnValue"
                  ? Number(value)
                  : value,
              source: key === "source" ? (value as SourceKind) : "manual",
            }
          : category,
      ),
    }));
  }

  function updateItem(
    itemId: string,
    key: keyof DroppableItem,
    value: string | number | boolean,
  ) {
    setItemPool((current) =>
      current.map((item) =>
        item.id === itemId
          ? {
              ...item,
              [key]:
                key === "weight" || key === "gjnValue"
                  ? Number(value)
                  : key === "couponPossible" || key === "directOnly"
                    ? Boolean(value)
                    : value,
              source: key === "source" ? (value as SourceKind) : "manual",
            }
          : item,
      ),
    );
  }

  function addVehicle() {
    const id = `manual-${Date.now()}`;
    const manualVehicleName = t.newVehicle;
    setPreset((current) => ({
      ...current,
      vehicles: [
        {
          id,
          name: manualVehicleName,
          weight: 1,
          gjnValue: 0,
          rare: false,
          couponPossible: true,
          source: "manual",
          note: t.vehicleAddedManually,
        },
        ...current.vehicles,
      ],
    }));
    setItemPool((current) => [
      {
        id,
        name: manualVehicleName,
        categoryId: "vehicle",
        kind: "vehicle",
        rarity: "epic",
        weight: 1,
        gjnValue: 0,
        source: "manual",
        couponPossible: true,
        directOnly: false,
        sourceUrl: "",
        eventName: preset.name,
        note: t.vehicleAddedManually,
      },
      ...current,
    ]);
  }

  function removeVehicle(vehicleId: string) {
    setPreset((current) => ({
      ...current,
      vehicles: current.vehicles.filter((vehicle) => vehicle.id !== vehicleId),
    }));
    setItemPool((current) => current.filter((item) => item.id !== vehicleId));
  }

  function addCategory() {
    const id = `manual-category-${Date.now()}`;
    setPreset((current) => ({
      ...current,
      categories: [
        ...current.categories,
        {
          id,
          label: t.newReward,
          kind: "item",
          probability: 0,
          slValue: 0,
          gjnValue: 0,
          source: "manual",
          note: t.addedManually,
        },
      ],
    }));
  }

  function executeSingleSimulation(sessionSettings: SimSettings) {
    const result = simulateSession(preset, itemPool, sessionSettings, 1, true);
    setSingleRun(result);
    startReel(result.attempts.at(-1) ?? null);
    playSlotSound(audioContextRef, sessionSettings.soundEnabled, result.summary);
    playMemeReaction(sessionSettings, result.summary, itemPool, memeLibrary);
    setStatusMessage(
      `${t.sessionSimulated}: ${result.summary.attempts} ${t.openings} ${language === "pt" ? "em" : "in"} ${result.summary.batches} ${t.batches}, ${result.summary.vehicles.length} ${t.vehicles.toLowerCase()}.${
        result.summary.stoppedBySafetyLimit ? ` ${t.stoppedSafety}` : ""
      }`,
    );
  }

  function runSingleSimulation() {
    executeSingleSimulation(settings);
  }

  function runQuickOpenings(count: number) {
    if (maxAffordableOpenings < count) {
      setStatusMessage(t.quickOpenInsufficient.replace("{count}", String(count)));
      return;
    }
    setSelectedQuickOpening(count);
    executeSingleSimulation({
      ...settings,
      openings: count,
      autoSpendAllBatches: false,
      batchSize: 10,
    });
  }

  function runManySimulations() {
    const totalRequested =
      Math.max(1, Math.floor(settings.autoSpendAllBatches ? maxAffordableOpenings : settings.openings)) *
      Math.max(1, Math.floor(settings.monteCarloSessions));
    if (totalRequested > maxMonteCarloOpenings) {
      setStatusMessage(
        `${t.reductionNeeded}: ${localizedNumber.format(totalRequested)} ${t.openingsRequested} ${t.localLimit} ${localizedNumber.format(maxMonteCarloOpenings)} ${t.keepResponsive}`,
      );
      return;
    }
    const result = runMonteCarlo(preset, itemPool, settings, showSl);
    setMonteCarlo(result);
    playSlotSound(audioContextRef, settings.soundEnabled, {
      id: 0,
      attempts: result.totalOpenings,
      batches: result.sessions,
      spent: result.averageSpent,
      slReward: 0,
      gjnReward: 0,
      slEquivalentReturn: result.averageReturn,
      netSlEquivalent: result.averageNet,
      endingBalance: settings.initialSl,
      vehicles: result.averageVehicles > 0 ? ["Monte Carlo"] : [],
      rareVehicles: result.chanceAtLeastOneRare > 0 ? ["Rare"] : [],
      categoryCounts: result.categoryCounts,
      itemCounts: result.itemCounts,
      rarityCounts: result.rarityCounts,
      stoppedBySafetyLimit: false,
    });
    setStatusMessage(
      `${t.monteCarloDone}: ${localizedNumber.format(result.sessions)} ${t.sessionsSimulated}`,
    );
  }

  function resetToPreset() {
    const selected = eventPresets.find((item) => item.id === preset.id) ?? defaultPreset;
    updatePreset(clonePreset(selected));
    setStatusMessage(t.presetRestored);
  }

  function resetAppDefaults() {
    const nextPreset = clonePreset(defaultPreset);
    setPreset(nextPreset);
    setItemPool(cloneOfficialItemPool(nextPreset));
    setSettings(defaultSettings);
    setSingleRun(null);
    setMonteCarlo(null);
    clearReel();
    setSelectedQuickOpening(10);
    setActivePanel("probabilities");
    setItemSearch("");
    setItemCategoryFilter("all");
    setItemRarityFilter("all");
    setImportError("");
    for (const languageLibrary of Object.values(memeLibrary)) {
      for (const clips of Object.values(languageLibrary)) {
        for (const clip of clips) URL.revokeObjectURL(clip.url);
      }
    }
    setMemeLibrary(emptyMemeLibrary());
    void clearAllPersonalMemeSounds().catch(() => undefined);
    window.localStorage.removeItem(storageKey);
    window.speechSynthesis?.cancel();
    setStatusMessage(ui[defaultSettings.language].appDefaultsRestored);
  }

  function buildExportState(): SavedState {
    return {
      version: 1,
      exportedAt: new Date().toISOString(),
      preset,
      settings,
      itemPool,
      singleRun,
      monteCarlo,
    };
  }

  function exportJson() {
    const blob = new Blob([JSON.stringify(buildExportState(), null, 2)], {
      type: "application/json",
    });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `war-thunder-sl-simulador-${new Date()
      .toISOString()
      .slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(link.href);
  }

  function exportAttemptsCsv() {
    if (!singleRun) {
      setStatusMessage(t.runBeforeCsv);
      return;
    }
    const header = [
      "tentativa",
      "lote",
      "categoria",
      "item",
      "raridade",
      "evento_origem",
      "veiculo",
      "raro",
      "cupom_possivel",
      "direto_na_conta",
      "gasto_sl",
      "retorno_sl",
      "retorno_gjn",
      "equivalente_sl",
      "saldo_apos",
    ];
    const rows = singleRun.attempts.map((attempt) => [
      attempt.attempt,
      attempt.batch,
      attempt.category,
      attempt.itemName ?? attempt.category,
      attempt.itemRarity ?? "",
      attempt.itemEventName ?? "",
      attempt.vehicleName ?? "",
      attempt.rareVehicle
        ? language === "pt"
          ? "sim"
          : "yes"
        : language === "pt"
          ? "nao"
          : "no",
      attempt.couponPossible ? "yes" : "no",
      attempt.directOnly ? "yes" : "no",
      attempt.spent,
      attempt.slReward,
      attempt.gjnReward,
      attempt.slEquivalent,
      attempt.balanceAfter,
    ]);
    const csv = [header, ...rows]
      .map((row) =>
        row
          .map((cell) => `"${String(cell).replaceAll('"', '""')}"`)
          .join(","),
      )
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `historico-aberturas-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(link.href);
  }

  function importJson(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as SavedState;
        if (parsed.version !== 1 || !parsed.preset || !parsed.settings) {
          throw new Error(t.badFile);
        }
        setPreset(parsed.preset);
        setItemPool(
          parsed.itemPool
            ? hydrateItemPool(parsed.preset, parsed.itemPool)
            : cloneOfficialItemPool(parsed.preset),
        );
        setSettings({
          ...defaultSettings,
          ...parsed.settings,
          batchSize: parsed.settings.batchSize ?? 10,
          memeSoundsEnabled: false,
        });
        const importedRun = parsed.singleRun ?? null;
        const importedAttempt = importedRun?.attempts.at(-1) ?? null;
        setSingleRun(importedRun);
        setMonteCarlo(parsed.monteCarlo ?? null);
        clearReel(importedAttempt);
        setImportError("");
        setStatusMessage(t.importDone);
      } catch (error) {
        setImportError(error instanceof Error ? error.message : t.importFailed);
      } finally {
        if (fileInputRef.current) fileInputRef.current.value = "";
      }
    };
    reader.readAsText(file);
  }

  const recentAttempts = singleRun?.attempts.slice(-80).reverse() ?? [];
  const totalSingleAttempts = singleRun?.summary.attempts ?? 0;

  return (
    <main className={`app-shell ${settings.viewMode === "simple" ? "simple-mode" : "advanced-mode"}`}>
      <section className="simulator-console">
        <header className="hero-panel console-header">
          <div className="hero-media" aria-hidden="true">
            <img src="/simulator-hangar.png" alt="" />
          </div>
          <div className="hero-content console-brand">
            <p className="eyebrow">{t.localSimulator}</p>
            <h1 className="console-title">
              <span>{t.simulatorTitleTop}</span>
              <strong>{t.simulatorTitleBottom}</strong>
            </h1>
            <div className="console-event">
              <AssetIcon src={preset.boxIconUrl} label={preset.name} kind="item" />
              <div>
                <strong>{preset.name}</strong>
                <span>{language === "en" ? (preset.periodEn ?? preset.period) : preset.period}</span>
              </div>
            </div>
            <div className="source-strip">
              <span className="badge badge-confirmed">{t.officialCostPool}</span>
              <span className="badge badge-estimated">{t.generalChanceEstimated}</span>
              <span className="badge badge-manual">{t.everythingEditable}</span>
            </div>
          </div>
          <section className="odds-console" aria-label={t.probabilities}>
            <div className="odds-heading">
              <h2>{t.probabilities}</h2>
              <span>{showPercent(probabilityTotal)}</span>
            </div>
            <div className="odds-content">
              <div className="odds-list">
                {probabilityLegend.map(({ category, color }) => (
                  <div className="odds-row" key={category.id}>
                    <i style={{ background: color, color }} aria-hidden="true" />
                    <span>
                      {category.id.startsWith("sl-")
                        ? `${localizedNumber.format(Number(category.id.slice(3)))} SL`
                        : itemCategoryLabel(category.id, language)}
                    </span>
                    <strong>{showPercent(category.probability)}</strong>
                  </div>
                ))}
              </div>
              <div
                className="odds-donut"
                style={{ background: probabilityDonutBackground }}
                aria-label={`${t.topPrizeChance}: ${showPercent(featuredJackpotChance)}`}
              >
                <div>
                  <strong>{showPercent(featuredJackpotChance)}</strong>
                  <span>{t.topPrize}</span>
                </div>
              </div>
            </div>
          </section>
          <span className="tank-label">
            {language === "pt" ? "IS-7 | URSS" : "IS-7 | USSR"}
          </span>
        </header>

      <section className="toolbar console-toolbar">
        <div className="console-metric">
          <span>{t.boxesOpenedLabel}</span>
          <strong>{localizedNumber.format(totalSingleAttempts)}</strong>
        </div>
        <div className="console-metric">
          <span>{t.totalSpentLabel}</span>
          <strong>{showSl(singleRun?.summary.spent ?? 0)}</strong>
        </div>
        <label>
          {t.eventPool}
          <select value={preset.id} onChange={(event) => selectPreset(event.target.value)}>
            {eventPresets.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>
          <small className="field-note">{t.eventScope}</small>
        </label>
        <label>
          {t.language}
          <select
            value={language}
            onChange={(event) => updateSettings("language", event.target.value as Language)}
          >
            <option value="pt">Português</option>
            <option value="en">English</option>
          </select>
        </label>
        <div className="mode-control">
          <span>{t.viewMode}</span>
          <div className="segmented-control" role="group" aria-label={t.viewMode}>
            <button
              type="button"
              className={settings.viewMode === "simple" ? "active" : ""}
              onClick={() => updateSettings("viewMode", "simple")}
              title={t.simpleModeDescription}
              data-tooltip={t.simpleModeDescription}
              aria-label={`${t.simpleMode}. ${t.simpleModeDescription}`}
            >
              <Gauge size={16} aria-hidden="true" />
              {t.simpleMode}
            </button>
            <button
              type="button"
              className={settings.viewMode === "advanced" ? "active" : ""}
              onClick={() => updateSettings("viewMode", "advanced")}
              title={t.advancedModeDescription}
              data-tooltip={t.advancedModeDescription}
              aria-label={`${t.advancedMode}. ${t.advancedModeDescription}`}
            >
              <SlidersHorizontal size={16} aria-hidden="true" />
              {t.advancedMode}
            </button>
          </div>
        </div>
        <label>
          {t.sound}
          <select
            value={settings.soundEnabled ? "on" : "off"}
            onChange={(event) => updateSettings("soundEnabled", event.target.value === "on")}
          >
            <option value="on">{t.soundOn}</option>
            <option value="off">{t.soundOff}</option>
          </select>
        </label>
        <label className="advanced-only">
          {t.memeSounds}
          <select
            value={settings.memeSoundsEnabled ? "on" : "off"}
            onChange={(event) =>
              updateSettings("memeSoundsEnabled", event.target.value === "on")
            }
          >
            <option value="on">{t.memeSoundsOn}</option>
            <option value="off">{t.memeSoundsOff}</option>
          </select>
        </label>
        <button
          type="button"
          onClick={runSingleSimulation}
          disabled={isReelSpinning}
          title={isReelSpinning ? t.reelInProgress : t.runSessionDescription}
          data-tooltip={isReelSpinning ? t.reelInProgress : t.runSessionDescription}
          aria-label={`${t.runSession}. ${isReelSpinning ? t.reelInProgress : t.runSessionDescription}`}
        >
          <Play size={17} aria-hidden="true" />
          {t.runSession}
        </button>
        <div className="quick-open-toolbar" aria-label={t.quickOpen}>
          {quickOpeningOptions.map((count) => {
            const description =
              isReelSpinning
                ? t.reelInProgress
                : maxAffordableOpenings < count
                  ? t.quickOpenInsufficient.replace("{count}", String(count))
                  : t.quickOpenDescription.replace("{count}", String(count));
            return (
              <button
                type="button"
                className={count === selectedQuickOpening ? "primary-quick-open" : ""}
                key={count}
                onClick={() => runQuickOpenings(count)}
                disabled={isReelSpinning || maxAffordableOpenings < count}
                title={description}
                data-tooltip={description}
                aria-label={`${t.quickOpen} x${count}. ${description}`}
                aria-pressed={count === selectedQuickOpening}
              >
                <PackageOpen size={17} aria-hidden="true" />
                x{count}
              </button>
            );
          })}
        </div>
        <button
          type="button"
          className="advanced-only"
          onClick={runManySimulations}
          title={t.runMonteCarloDescription}
          data-tooltip={t.runMonteCarloDescription}
          aria-label={`${t.runMonteCarlo}. ${t.runMonteCarloDescription}`}
        >
          <Dices size={17} aria-hidden="true" />
          {t.runMonteCarlo}
        </button>
        <button
          type="button"
          className="ghost-button advanced-only"
          onClick={exportJson}
          title={t.exportJsonDescription}
          data-tooltip={t.exportJsonDescription}
          aria-label={`${t.exportJson}. ${t.exportJsonDescription}`}
        >
          <Download size={17} aria-hidden="true" />
          {t.exportJson}
        </button>
        <button
          type="button"
          className="ghost-button advanced-only"
          onClick={exportAttemptsCsv}
          title={t.exportCsvDescription}
          data-tooltip={t.exportCsvDescription}
          aria-label={`${t.exportCsv}. ${t.exportCsvDescription}`}
        >
          <FileDown size={17} aria-hidden="true" />
          {t.exportCsv}
        </button>
        <button
          type="button"
          className="ghost-button advanced-only"
          onClick={() => fileInputRef.current?.click()}
          title={t.importDescription}
          data-tooltip={t.importDescription}
          aria-label={`${t.import}. ${t.importDescription}`}
        >
          <Upload size={17} aria-hidden="true" />
          {t.import}
        </button>
        <button
          type="button"
          className="ghost-button"
          onClick={prepareOfflineMode}
          disabled={isPreparingOffline}
          title={t.prepareOfflineDescription}
          data-tooltip={t.prepareOfflineDescription}
          aria-label={`${t.prepareOffline}. ${t.prepareOfflineDescription}`}
        >
          <CloudDownload size={17} aria-hidden="true" />
          {isPreparingOffline ? t.preparingOffline : t.prepareOffline}
        </button>
        <button
          type="button"
          className="ghost-button"
          onClick={installApplication}
          title={t.installAppDescription}
          data-tooltip={t.installAppDescription}
          aria-label={`${t.installApp}. ${t.installAppDescription}`}
        >
          <MonitorDown size={17} aria-hidden="true" />
          {t.installApp}
        </button>
        <button
          type="button"
          className="danger-button"
          onClick={resetAppDefaults}
          title={t.resetAppDescription}
          data-tooltip={t.resetAppDescription}
          aria-label={`${t.resetApp}. ${t.resetAppDescription}`}
        >
          <RotateCcw size={17} aria-hidden="true" />
          {t.resetApp}
        </button>
        <input
          ref={fileInputRef}
          className="hidden-file"
          type="file"
          accept="application/json,.json"
          onChange={importJson}
        />
      </section>

      <div className="status-line" role="status">
        {statusMessage}
        {importError ? <strong>{importError}</strong> : null}
      </div>

      <section className="opening-panel console-opening">
        <div className="panel-heading">
          <h2>{t.opening}</h2>
          <span>{isReelSpinning ? t.reelSpinning : revealedAttempt ? t.lastDrop : t.reelReady}</span>
        </div>
        <div className="slot-stage">
          <div className="slot-box">
            <AssetIcon src={preset.boxIconUrl} label={preset.name} kind="item" />
            <strong>{preset.name}</strong>
          </div>
          <div className="reel-window">
            <div className="reel-pointer" aria-hidden="true" />
            <div
              className={`reel-strip ${isReelSpinning ? "is-spinning" : ""}`}
              key={reelSpinKey}
              style={reelStripStyle}
              aria-label={isReelSpinning ? t.reelSpinning : undefined}
            >
              {reelItems.map((item, index) => (
                <div
                  className={`reel-card rarity-${item.rarity} ${
                    index === reelWinnerIndex && !isReelSpinning && revealedAttempt
                      ? "is-winner"
                      : ""
                  }`}
                  key={`${item.id}-${index}`}
                >
                  <AssetIcon src={item.iconUrl} label={item.name} kind={item.kind} />
                  <strong>{item.name}</strong>
                  <span>{rarityLabels[item.rarity][language]}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="prize-rail">
            <div
              className={`drop-card rarity-${revealedAttempt?.itemRarity ?? "common"} ${revealedAttempt?.rareVehicle ? "jackpot-pulse" : ""}`}
              aria-live="polite"
            >
            {revealedAttempt ? (
              <>
                <AssetIcon
                  src={revealedAttempt.iconUrl}
                  label={revealedAttempt.itemName ?? revealedAttempt.category}
                  kind={revealedAttempt.kind}
                />
                <div>
                  <span>{revealedAttempt.rareVehicle ? t.jackpot : t.lastDrop}</span>
                  <strong>{revealedAttempt.itemName ?? revealedAttempt.category}</strong>
                  <small>
                    {revealedAttempt.itemRarity
                      ? rarityLabels[revealedAttempt.itemRarity][language]
                      : itemCategoryLabel(revealedAttempt.categoryId, language)}
                    {revealedAttempt.itemEventName ? ` · ${revealedAttempt.itemEventName}` : ""}
                  </small>
                </div>
              </>
            ) : (
              <>
                <AssetIcon src={preset.boxIconUrl} label={preset.name} kind="item" />
                <div>
                  <span>{t.lastDrop}</span>
                  <strong>-</strong>
                  <small>{isReelSpinning ? t.reelSpinning : t.runSession}</small>
                </div>
              </>
            )}
            </div>
            {featuredJackpotItem ? (
              <article className="jackpot-showcase">
                <div className="jackpot-kicker">
                  <Sparkles size={16} aria-hidden="true" />
                  {t.topPrize}
                </div>
                {featuredJackpotItem.kind === "vehicle" ? (
                  <VehicleRewardCard
                    item={featuredJackpotItem}
                    language={language}
                    gjnToSl={settings.gjnToSl}
                    compact
                  />
                ) : (
                  <div className="jackpot-item-summary">
                    <AssetIcon
                      src={featuredJackpotItem.iconUrl}
                      label={featuredJackpotItem.name}
                      kind={featuredJackpotItem.kind}
                    />
                    <strong>{featuredJackpotItem.name}</strong>
                  </div>
                )}
                <div className="jackpot-metrics">
                  <span>
                    <small>{t.topPrizeChance}</small>
                    <strong>{showPercent(featuredJackpotChance)}</strong>
                  </span>
                  <span>
                    <small>{t.marketValue}</small>
                    <strong>
                      {featuredJackpotItem.gjnValue > 0
                        ? `${localizedGjn.format(featuredJackpotItem.gjnValue)} GJN`
                        : showSl(featuredJackpotItem.slValue ?? 0)}
                    </strong>
                  </span>
                </div>
              </article>
            ) : null}
          </div>
        </div>
      </section>
      </section>

      <section className="workbench">
        <aside className="control-column">
          <section className="panel">
            <div className="panel-heading">
              <h2>{t.inputs}</h2>
              <button
                type="button"
                className="link-button"
                onClick={resetToPreset}
                title={t.resetPresetDescription}
                data-tooltip={t.resetPresetDescription}
                aria-label={`${t.resetPreset}. ${t.resetPresetDescription}`}
              >
                <RotateCcw size={15} aria-hidden="true" />
                {t.resetPreset}
              </button>
            </div>
            <div className="input-grid">
              <label>
                {t.initialBalance}
                <input
                  type="number"
                  min="0"
                  value={settings.initialSl}
                  onChange={(event) =>
                    updateSettings("initialSl", Math.max(0, Math.floor(Number(event.target.value))))
                  }
                />
              </label>
              <label className="advanced-only">
                {t.boxCost}
                <input
                  type="number"
                  min="0"
                  value={preset.costBox}
                  onChange={(event) =>
                    setPreset((current) => ({
                      ...current,
                      costBox: Math.max(0, Math.floor(Number(event.target.value))),
                    }))
                  }
                />
              </label>
              <label className="advanced-only">
                {t.keyCost}
                <input
                  type="number"
                  min="0"
                  value={preset.costKey}
                  onChange={(event) =>
                    setPreset((current) => ({
                      ...current,
                      costKey: Math.max(0, Math.floor(Number(event.target.value))),
                    }))
                  }
                />
              </label>
              <label>
                {t.manualOpenings}
                <input
                  type="number"
                  min="1"
                  value={settings.openings}
                  disabled={settings.autoSpendAllBatches}
                  onChange={(event) =>
                    updateSettings("openings", Math.max(1, Math.floor(Number(event.target.value))))
                  }
                />
              </label>
              <label className="advanced-only">
                {t.monteCarloSessions}
                <input
                  type="number"
                  min="1"
                  value={settings.monteCarloSessions}
                  onChange={(event) =>
                    updateSettings(
                      "monteCarloSessions",
                      Math.max(1, Math.floor(Number(event.target.value))),
                    )
                  }
                />
              </label>
              <label className="advanced-only">
                {t.gjnToSl}
                <input
                  type="number"
                  min="0"
                  value={settings.gjnToSl}
                  onChange={(event) =>
                    updateSettings("gjnToSl", Math.max(0, Number(event.target.value)))
                  }
                />
              </label>
            </div>
            <label className="check-row auto-row">
              <input
                type="checkbox"
                checked={settings.autoSpendAllBatches}
                onChange={(event) =>
                  updateSettings("autoSpendAllBatches", event.target.checked)
                }
              />
              {t.autoSpend}
            </label>
            <label className="check-row advanced-only">
              <input
                type="checkbox"
                checked={settings.keepSlRewardsInBalance}
                onChange={(event) =>
                  updateSettings("keepSlRewardsInBalance", event.target.checked)
                }
              />
              {t.reinvestSl}
            </label>
            <div className="small-note">
              {t.costPerOpen}: <strong>{showSl(costPerOpen)}</strong>.{" "}
              {t.withCurrentBalance}{" "}
              <strong>{localizedNumber.format(maxAffordableOpenings)}</strong>{" "}
              {t.boxesBeforeRewards}
              {settings.autoSpendAllBatches ? ` ${t.autoNote}` : ""}
            </div>
          </section>

          <section className="panel advanced-only">
            <h2>{t.calculatedChances}</h2>
            <div className="mini-grid">
              <StatCard label={t.vehiclePerBox} value={showPercent(analytic.vehiclePerOpen)} />
              <StatCard label={t.rarePerBox} value={showPercent(analytic.rarePerOpen)} />
              <StatCard
                label={t.atLeastOneVehicle}
                value={showPercent(analytic.atLeastOneVehicle)}
                tone="good"
              />
              <StatCard
                label={t.atLeastOneRare}
                value={showPercent(analytic.atLeastOneRare)}
                tone={analytic.atLeastOneRare > 20 ? "good" : "bad"}
              />
            </div>
            <div className="small-note">
              {t.probabilityTotal}:{" "}
              <strong className={Math.abs(probabilityTotal - 100) > 0.2 ? "warn" : ""}>
                {showPercent(probabilityTotal)}
              </strong>
              . {t.normalized}
            </div>
          </section>

          <section className="panel source-panel advanced-only">
            <h2>{t.whatOfficial}</h2>
            <p>{officialText}</p>
            <h2>{t.whatEstimated}</h2>
            <p>{estimatedText}</p>
          </section>
        </aside>

        <section className="results-column">
          <div className="results-grid">
            <StatCard
              label={t.sessionSpent}
              value={singleRun ? showSl(singleRun.summary.spent) : "-"}
              tone="bad"
            />
            <StatCard
              label={t.equivalentReturn}
              value={singleRun ? showSl(singleRun.summary.slEquivalentReturn) : "-"}
              tone="good"
            />
            <StatCard
              label={t.netResult}
              value={singleRun ? showSl(singleRun.summary.netSlEquivalent) : "-"}
              tone={(singleRun?.summary.netSlEquivalent ?? 0) >= 0 ? "good" : "bad"}
            />
            <StatCard
              label={t.vehiclesObtained}
              value={singleRun ? localizedNumber.format(singleRun.summary.vehicles.length) : "-"}
            />
          </div>

          <section className="panel">
            <div className="panel-heading">
              <h2>{t.sessionResult}</h2>
              <span>
                {totalSingleAttempts
                  ? `${localizedNumber.format(totalSingleAttempts)} ${t.openings}, ${localizedNumber.format(singleRun?.summary.batches ?? 0)} ${t.batches}`
                  : t.noRun}
              </span>
            </div>
            {singleRun ? (
              <div className="session-layout">
                <div className="vehicle-output">
                  <h3>{t.vehicles}</h3>
                  <p className="vehicle-help">{t.hoverVehicle}</p>
                  {singleRun.summary.vehicles.length ? (
                    <div className="vehicle-chip-list">
                      {singleRun.summary.vehicles.map((name, index) => {
                        const vehicleData = itemPool.find(
                          (item) => item.kind === "vehicle" && item.name === name,
                        );
                        return vehicleData ? (
                          <VehicleRewardCard
                            key={`${name}-${index}`}
                            item={vehicleData}
                            language={language}
                            gjnToSl={settings.gjnToSl}
                          />
                        ) : null;
                      })}
                    </div>
                  ) : (
                    <p className="empty">{t.noVehicle}</p>
                  )}
                </div>
                <div>
                  <h3>{t.distribution}</h3>
                  {categoryRows.length ? (
                    <BarList
                      rows={categoryRows}
                      total={singleRun.summary.attempts}
                      percentFormatter={showPercent}
                    />
                  ) : (
                    <p className="empty">{t.runSessionForDistribution}</p>
                  )}
                </div>
              </div>
            ) : (
              <p className="empty">
                {t.runSessionForResults}
              </p>
            )}
          </section>

          <section className="panel advanced-only">
            <div className="panel-heading">
              <h2>Monte Carlo</h2>
              <span>
                {monteCarlo
                  ? `${localizedNumber.format(monteCarlo.sessions)} ${t.monteCarloSessions.toLowerCase()}`
                  : t.notRun}
              </span>
            </div>
            {monteCarlo ? (
              <>
                <div className="monte-grid">
                  <StatCard label={t.atLeastOneVehicle} value={showPercent(monteCarlo.chanceAtLeastOneVehicle)} />
                  <StatCard label={t.atLeastOneRare} value={showPercent(monteCarlo.chanceAtLeastOneRare)} />
                  <StatCard label={t.chanceProfit} value={showPercent(monteCarlo.chanceProfit)} />
                  <StatCard label={t.avgVehicles} value={localizedGjn.format(monteCarlo.averageVehicles)} />
                  <StatCard label={t.avgNet} value={showSl(monteCarlo.averageNet)} tone={monteCarlo.averageNet >= 0 ? "good" : "bad"} />
                  <StatCard label={t.medianNet} value={showSl(monteCarlo.medianNet)} />
                  <StatCard label="P10" value={showSl(monteCarlo.p10Net)} tone="bad" />
                  <StatCard label="P90" value={showSl(monteCarlo.p90Net)} tone="good" />
                </div>
                <div className="chart-grid">
                  <div>
                    <h3>{t.netDistribution}</h3>
                    <div className="histogram">
                      {monteCarlo.distribution.map((bin) => {
                        const maxCount = Math.max(
                          ...monteCarlo.distribution.map((item) => item.count),
                          1,
                        );
                        return (
                          <div className="hist-row" key={bin.label}>
                            <span>{bin.label}</span>
                            <div className="hist-track">
                              <strong style={{ width: `${(bin.count / maxCount) * 100}%` }} />
                            </div>
                            <em>{localizedNumber.format(bin.count)}</em>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                  <div>
                    <h3>{t.topRewards}</h3>
                    <BarList
                      rows={monteCarloItemRows.length ? monteCarloItemRows : monteCarloCategoryRows}
                      total={monteCarlo.totalOpenings}
                      percentFormatter={showPercent}
                    />
                  </div>
                </div>
              </>
            ) : (
              <p className="empty">
                {t.runManyForRisk}
              </p>
            )}
          </section>
        </section>
      </section>

      <section className="editor-shell advanced-only">
        <div className="tabs" role="tablist" aria-label={t.editors}>
          <button
            type="button"
            className={activePanel === "probabilities" ? "active" : ""}
            onClick={() => setActivePanel("probabilities")}
            title={t.tabProbabilitiesDescription}
            data-tooltip={t.tabProbabilitiesDescription}
            aria-label={`${t.probabilities}. ${t.tabProbabilitiesDescription}`}
            aria-selected={activePanel === "probabilities"}
            role="tab"
          >
            <Gauge size={17} aria-hidden="true" />
            {t.probabilities}
          </button>
          <button
            type="button"
            className={activePanel === "vehicles" ? "active" : ""}
            onClick={() => setActivePanel("vehicles")}
            title={t.tabVehiclesDescription}
            data-tooltip={t.tabVehiclesDescription}
            aria-label={`${t.vehiclesAndGjn}. ${t.tabVehiclesDescription}`}
            aria-selected={activePanel === "vehicles"}
            role="tab"
          >
            <SlidersHorizontal size={17} aria-hidden="true" />
            {t.vehiclesAndGjn}
          </button>
          <button
            type="button"
            className={activePanel === "items" ? "active" : ""}
            onClick={() => setActivePanel("items")}
            title={t.tabItemsDescription}
            data-tooltip={t.tabItemsDescription}
            aria-label={`${t.items}. ${t.tabItemsDescription}`}
            aria-selected={activePanel === "items"}
            role="tab"
          >
            <PackageOpen size={17} aria-hidden="true" />
            {t.items}
          </button>
          <button
            type="button"
            className={activePanel === "audio" ? "active" : ""}
            onClick={() => setActivePanel("audio")}
            title={t.tabAudioDescription}
            data-tooltip={t.tabAudioDescription}
            aria-label={`${t.audio}. ${t.tabAudioDescription}`}
            aria-selected={activePanel === "audio"}
            role="tab"
          >
            <Volume2 size={17} aria-hidden="true" />
            {t.audio}
          </button>
          <button
            type="button"
            className={activePanel === "sources" ? "active" : ""}
            onClick={() => setActivePanel("sources")}
            title={t.tabSourcesDescription}
            data-tooltip={t.tabSourcesDescription}
            aria-label={`${t.sources}. ${t.tabSourcesDescription}`}
            aria-selected={activePanel === "sources"}
            role="tab"
          >
            <BookOpen size={17} aria-hidden="true" />
            {t.sources}
          </button>
        </div>

        {activePanel === "probabilities" ? (
          <section className="panel editor-panel">
            <div className="panel-heading">
              <h2>{t.editableProbabilities}</h2>
              <button
                type="button"
                className="ghost-button"
                onClick={addCategory}
                title={t.addRewardDescription}
                data-tooltip={t.addRewardDescription}
                aria-label={`${t.addReward}. ${t.addRewardDescription}`}
              >
                <Plus size={17} aria-hidden="true" />
                {t.addReward}
              </button>
            </div>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>{t.icon}</th>
                    <th>{t.reward}</th>
                    <th>{t.type}</th>
                    <th>{t.chance}</th>
                    <th>SL</th>
                    <th>GJN</th>
                    <th>{t.origin}</th>
                  </tr>
                </thead>
                <tbody>
                  {preset.categories.map((category) => (
                    <tr key={category.id}>
                      <td>
                        <AssetIcon src={category.iconUrl} label={category.label} kind={category.kind} />
                      </td>
                      <td>
                        <input
                          value={category.label}
                          onChange={(event) =>
                            updateCategory(category.id, "label", event.target.value)
                          }
                        />
                        <input
                          className="url-input"
                          placeholder={t.iconUrl}
                          value={category.iconUrl ?? ""}
                          onChange={(event) =>
                            updateCategory(category.id, "iconUrl", event.target.value)
                          }
                        />
                      </td>
                      <td>
                        <select
                          value={category.kind}
                          onChange={(event) =>
                            updateCategory(category.id, "kind", event.target.value)
                          }
                        >
                          <option value="sl">SL</option>
                          <option value="vehicle">{rewardKindLabels.vehicle[language]}</option>
                          <option value="item">{rewardKindLabels.item[language]}</option>
                          <option value="consumable">{rewardKindLabels.consumable[language]}</option>
                        </select>
                      </td>
                      <td>
                        <input
                          type="number"
                          step="0.001"
                          min="0"
                          value={category.probability}
                          onChange={(event) =>
                            updateCategory(
                              category.id,
                              "probability",
                              Math.max(0, numericValue(event.target.value)),
                            )
                          }
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          min="0"
                          value={category.slValue}
                          onChange={(event) =>
                            updateCategory(
                              category.id,
                              "slValue",
                              Math.max(0, numericValue(event.target.value)),
                            )
                          }
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          min="0"
                          step="0.01"
                          value={category.gjnValue}
                          onChange={(event) =>
                            updateCategory(
                              category.id,
                              "gjnValue",
                              Math.max(0, numericValue(event.target.value)),
                            )
                          }
                        />
                      </td>
                      <td>
                        <span className={sourceClasses[category.source]}>
                          {sourceLabels[category.source][language]}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ) : null}

        {activePanel === "vehicles" ? (
          <section className="panel editor-panel">
            <div className="panel-heading">
              <h2>{t.weightsValues}</h2>
              <button
                type="button"
                className="ghost-button"
                onClick={addVehicle}
                title={t.addVehicleDescription}
                data-tooltip={t.addVehicleDescription}
                aria-label={`${t.addVehicle}. ${t.addVehicleDescription}`}
              >
                <Plus size={17} aria-hidden="true" />
                {t.addVehicle}
              </button>
            </div>
            <div className="small-note">
              {t.totalWeight}: <strong>{localizedGjn.format(totalVehicleWeight)}</strong>.{" "}
              {t.rareWeightNote}
            </div>
            <div className="vehicle-editor-list">
              {vehicleItems.map((vehicleItem) => (
                <div className="vehicle-editor-row" key={vehicleItem.id}>
                  <AssetIcon src={vehicleItem.iconUrl} label={vehicleItem.name} kind="vehicle" />
                  <label>
                    {t.name}
                    <input
                      value={vehicleItem.name}
                      onChange={(event) =>
                        updateItem(vehicleItem.id, "name", event.target.value)
                      }
                    />
                  </label>
                  <label>
                    {t.weight}
                    <input
                      type="number"
                      min="0"
                      step="0.0001"
                      value={vehicleItem.weight}
                      onChange={(event) =>
                        updateItem(vehicleItem.id, "weight", numericValue(event.target.value))
                      }
                    />
                  </label>
                  <label>
                    GJN
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={vehicleItem.gjnValue}
                      onChange={(event) =>
                        updateItem(vehicleItem.id, "gjnValue", numericValue(event.target.value))
                      }
                    />
                  </label>
                  <label className="url-label">
                    {t.icon}
                    <input
                      placeholder={t.officialOrWikiUrl}
                      value={vehicleItem.iconUrl ?? ""}
                      onChange={(event) =>
                        updateItem(vehicleItem.id, "iconUrl", event.target.value)
                      }
                    />
                  </label>
                  <label className="inline-check">
                    <input
                      type="checkbox"
                      checked={vehicleItem.rarity === "legendary"}
                      onChange={(event) =>
                        updateItem(
                          vehicleItem.id,
                          "rarity",
                          event.target.checked ? "legendary" : "epic",
                        )
                      }
                    />
                    {t.rare}
                  </label>
                  <label className="inline-check">
                    <input
                      type="checkbox"
                      checked={vehicleItem.couponPossible}
                      onChange={(event) =>
                        updateItem(vehicleItem.id, "couponPossible", event.target.checked)
                      }
                    />
                    {t.coupon}
                  </label>
                  <span className={sourceClasses[vehicleItem.source]}>
                    {sourceLabels[vehicleItem.source][language]}
                  </span>
                  <button
                    type="button"
                    className="danger-button"
                    onClick={() => removeVehicle(vehicleItem.id)}
                    title={`${t.remove} ${vehicleItem.name}. ${t.removeDescription}`}
                    data-tooltip={t.removeDescription}
                    aria-label={`${t.remove} ${vehicleItem.name}. ${t.removeDescription}`}
                  >
                    <Trash2 size={16} aria-hidden="true" />
                    {t.remove}
                  </button>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {activePanel === "items" ? (
          <section className="panel editor-panel item-catalog-panel">
            <div className="panel-heading">
              <div>
                <h2>{t.itemCatalog}</h2>
                <p className="muted-copy">{t.itemCatalogNote}</p>
              </div>
              <span>
                {localizedNumber.format(filteredItemPool.length)} /{" "}
                {localizedNumber.format(itemPool.length)} {t.itemCount}
              </span>
            </div>
            <div className="item-filters">
              <label>
                {t.searchItems}
                <input
                  value={itemSearch}
                  onChange={(event) => setItemSearch(event.target.value)}
                  placeholder={t.searchItems}
                />
              </label>
              <label>
                {t.type}
                <select
                  value={itemCategoryFilter}
                  onChange={(event) => setItemCategoryFilter(event.target.value)}
                >
                  <option value="all">{t.allCategories}</option>
                  {availableItemCategories.map((categoryId) => (
                    <option key={categoryId} value={categoryId}>
                      {itemCategoryLabel(categoryId, language)}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                {t.rarity}
                <select
                  value={itemRarityFilter}
                  onChange={(event) =>
                    setItemRarityFilter(event.target.value as "all" | ItemRarity)
                  }
                >
                  <option value="all">{t.allRarities}</option>
                  {rarityOrder.map((rarity) => (
                    <option key={rarity} value={rarity}>
                      {rarityLabels[rarity][language]}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            {filteredItemPool.length ? (
              <div className="table-wrap item-table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>{t.icon}</th>
                      <th>{t.name}</th>
                      <th>{t.type}</th>
                      <th>{t.rarity}</th>
                      <th>{t.weight}</th>
                      <th>GJN</th>
                      <th>{t.event}</th>
                      <th>{t.coupon}</th>
                      <th>{t.source}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredItemPool.map((item) => (
                      <tr key={item.id}>
                        <td>
                          <AssetIcon src={item.iconUrl} label={item.name} kind={item.kind} />
                        </td>
                        <td>
                          <input
                            value={item.name}
                            onChange={(event) =>
                              updateItem(item.id, "name", event.target.value)
                            }
                          />
                          <input
                            className="url-input"
                            placeholder={t.iconUrl}
                            value={item.iconUrl ?? ""}
                            onChange={(event) =>
                              updateItem(item.id, "iconUrl", event.target.value)
                            }
                          />
                        </td>
                        <td>{itemCategoryLabel(item.categoryId, language)}</td>
                        <td>
                          <select
                            value={item.rarity}
                            onChange={(event) =>
                              updateItem(item.id, "rarity", event.target.value as ItemRarity)
                            }
                          >
                            {rarityOrder.map((rarity) => (
                              <option key={rarity} value={rarity}>
                                {rarityLabels[rarity][language]}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td>
                          <input
                            type="number"
                            min="0"
                            step="0.0001"
                            value={item.weight}
                            onChange={(event) =>
                              updateItem(item.id, "weight", numericValue(event.target.value))
                            }
                          />
                        </td>
                        <td>
                          <input
                            type="number"
                            min="0"
                            step="0.01"
                            value={item.gjnValue}
                            onChange={(event) =>
                              updateItem(item.id, "gjnValue", numericValue(event.target.value))
                            }
                          />
                        </td>
                        <td>{item.eventName}</td>
                        <td>
                          <div className="stacked-checks">
                            <label className="inline-check">
                              <input
                                type="checkbox"
                                checked={item.couponPossible}
                                onChange={(event) =>
                                  updateItem(item.id, "couponPossible", event.target.checked)
                                }
                              />
                              {t.couponPossible}
                            </label>
                            <label className="inline-check">
                              <input
                                type="checkbox"
                                checked={item.directOnly}
                                onChange={(event) =>
                                  updateItem(item.id, "directOnly", event.target.checked)
                                }
                              />
                              {t.directOnly}
                            </label>
                          </div>
                        </td>
                        <td>
                          <span className={sourceClasses[item.source]}>
                            {sourceLabels[item.source][language]}
                          </span>
                          {item.sourceUrl ? (
                            <a
                              className="source-link"
                              href={item.sourceUrl}
                              target="_blank"
                              rel="noreferrer"
                            >
                              {t.sourcePage}
                            </a>
                          ) : null}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="empty item-empty">{t.noItemsMatch}</p>
            )}
          </section>
        ) : null}

        {activePanel === "audio" ? (
          <section className="panel audio-panel">
            <div className="panel-heading">
              <div>
                <h2>{t.audioLibrary}</h2>
                <p className="muted-copy">{t.audioLibraryNote}</p>
              </div>
              <span className="language-pill">
                {language === "pt" ? "PT-BR" : "EN-US"}
              </span>
            </div>
            <div className="audio-library-grid">
              {memeMoments.map((moment) => {
                const clips = memeLibrary[language][moment];
                return (
                  <article className="audio-library-row" key={moment}>
                    <Volume2 size={22} aria-hidden="true" />
                    <div>
                      <strong>{memeMomentLabels[moment]}</strong>
                      <small>
                        {localizedNumber.format(clips.length)} {t.audioLoaded}
                      </small>
                    </div>
                    <label
                      className="file-picker-button"
                      title={t.chooseAudioDescription}
                    >
                      <Upload size={16} aria-hidden="true" />
                      {t.chooseAudio}
                      <input
                        type="file"
                        accept="audio/*"
                        multiple
                        onChange={(event) => void importMemeAudio(event, moment)}
                      />
                    </label>
                    <button
                      type="button"
                      className="danger-button"
                      disabled={!clips.length}
                      onClick={() => void clearMemeAudio(moment)}
                      title={t.clearAudioDescription}
                      data-tooltip={t.clearAudioDescription}
                      aria-label={`${t.clearAudio} ${memeMomentLabels[moment]}. ${t.clearAudioDescription}`}
                    >
                      <Trash2 size={16} aria-hidden="true" />
                      {t.clearAudio}
                    </button>
                  </article>
                );
              })}
            </div>
          </section>
        ) : null}

        {activePanel === "sources" ? (
          <section className="panel source-list-panel">
            <h2>{t.sourcesUsed}</h2>
            <div className="source-list">
              {preset.sources.map((source) => (
                <a href={source.url} target="_blank" rel="noreferrer" key={source.url}>
                  <span className={sourceClasses[source.kind]}>
                    {sourceLabels[source.kind][language]}
                  </span>
                  <strong>{language === "en" ? (source.labelEn ?? source.label) : source.label}</strong>
                  <p>{language === "en" ? (source.summaryEn ?? source.summary) : source.summary}</p>
                </a>
              ))}
            </div>
          </section>
        ) : null}
      </section>

      <section className="panel history-panel advanced-only">
        <div className="panel-heading">
          <h2>{t.attemptHistory}</h2>
          <span>
            {t.lastShown} {localizedNumber.format(recentAttempts.length)} {t.shown}
          </span>
        </div>
        {recentAttempts.length ? (
          <div className="attempt-list">
            {recentAttempts.map((attempt) => (
              <div className="attempt-row" key={attempt.attempt}>
                <span className="attempt-number">
                  #{attempt.attempt}
                  <small>L{attempt.batch}</small>
                </span>
                <AssetIcon src={attempt.iconUrl} label={attempt.category} kind={attempt.kind} />
                <div>
                  <strong>{attempt.itemName ?? attempt.vehicleName ?? attempt.category}</strong>
                  <small>
                    {attempt.vehicleName ? attempt.category : t.rewardWord} ·{" "}
                    {attempt.itemRarity
                      ? rarityLabels[attempt.itemRarity][language]
                      : attempt.rareVehicle
                        ? t.rare
                        : t.normal}
                    {attempt.couponPossible === false ? ` · ${t.directAccount}` : ""}
                  </small>
                </div>
                <span>{showSl(attempt.slReward)}</span>
                <span>{localizedGjn.format(attempt.gjnReward)} GJN</span>
                <span>{showSl(attempt.slEquivalent)}</span>
                <strong>{showSl(attempt.balanceAfter)}</strong>
              </div>
            ))}
          </div>
        ) : (
          <p className="empty">{t.historyEmpty}</p>
        )}
      </section>

      <footer className="social-footer">
        <div>
          <strong>{t.creatorProfiles}</strong>
          <span>{t.unofficialProject}</span>
        </div>
        <nav aria-label={t.creatorProfiles}>
          <a
            href="https://www.youtube.com/@OpFor473"
            target="_blank"
            rel="noreferrer"
            title="YouTube: @OpFor473"
          >
            <Youtube size={18} aria-hidden="true" />
            YouTube
          </a>
          <a
            href="https://www.tiktok.com/@opfor197"
            target="_blank"
            rel="noreferrer"
            title="TikTok: @opfor197"
          >
            <Music2 size={18} aria-hidden="true" />
            TikTok
          </a>
          <a
            href="https://github.com/ozzyrb1997-pixel"
            target="_blank"
            rel="noreferrer"
            title="GitHub: ozzyrb1997-pixel"
          >
            <Github size={18} aria-hidden="true" />
            GitHub
          </a>
        </nav>
      </footer>
    </main>
  );
}
