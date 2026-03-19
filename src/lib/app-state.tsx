"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

type User = {
  name: string;
  email: string;
  amc: string;
};

type RegisteredAccount = User & {
  password: string;
  createdAt: string;
};

type DocumentItem = {
  id: string;
  name: string;
  status: "Indexed" | "Indexing...";
  kind: "PDF" | "Excel" | "Word";
};

type AlertItem = {
  id: string;
  level: "HIGH" | "MED" | "LOW";
  message: string;
  route: string;
  acknowledged: boolean;
};

type ResearchBrief = {
  id: string;
  tag: string;
  headline: string;
  meta: string;
};

type ChatMessage = {
  id: string;
  role: "user" | "agent";
  html: string;
};

type SettingsState = {
  notifications: boolean;
  liveMonitoring: boolean;
  weeklyDigest: boolean;
  theme: "classic" | "light";
};

type ComplianceScan = {
  passed: boolean;
  message: string;
  details: string;
  timestamp: string;
} | null;

type AppStateContextValue = {
  hydrated: boolean;
  user: User | null;
  documents: DocumentItem[];
  alerts: AlertItem[];
  researchBriefs: ResearchBrief[];
  researchStatus: string;
  reportReady: boolean;
  selectedTone: string;
  ragMessages: ChatMessage[];
  recommendationVisible: boolean;
  recommendationStatus: string;
  stressResult: string | null;
  complianceScan: ComplianceScan;
  settings: SettingsState;
  isAnnual: boolean;
  login: (email: string, password: string) => { ok: boolean; error?: string };
  signup: (payload: {
    name: string;
    email: string;
    amc: string;
    password: string;
  }) => { ok: boolean; error?: string };
  logout: () => void;
  toggleBilling: () => void;
  setTone: (tone: string) => void;
  generateReport: () => void;
  runSimulation: () => void;
  rejectRecommendation: () => void;
  approveRecommendation: () => void;
  fetchResearch: () => void;
  runStressTest: (scenario: string) => void;
  acknowledgeAlert: (id: string) => void;
  uploadDocument: (fileName: string) => void;
  sendRagMessage: (text: string) => void;
  scanCompliance: (text: string) => void;
  updateSettings: (patch: Partial<SettingsState>) => void;
};

const AppStateContext = createContext<AppStateContextValue | null>(null);

const STORAGE_KEY = "chanakya-app-state";
const ACCOUNTS_STORAGE_KEY = "chanakya-accounts";

const defaultSettings: SettingsState = {
  notifications: true,
  liveMonitoring: true,
  weeklyDigest: true,
  theme: "classic",
};

const initialDocuments: DocumentItem[] = [
  { id: "doc-1", name: "Q3_Annual_Report_2024.pdf", status: "Indexed", kind: "PDF" },
  { id: "doc-2", name: "Portfolio_Statement_Mar25.xlsx", status: "Indexed", kind: "Excel" },
  { id: "doc-3", name: "HDFC_Research_Note.docx", status: "Indexed", kind: "Word" },
];

const initialAlerts: AlertItem[] = [
  {
    id: "alert-1",
    level: "HIGH",
    message:
      "HDFC Bank sector concentration exceeds 18% in Scheme A and B - rebalance recommended.",
    route: "/agents/portfolio",
    acknowledged: false,
  },
  {
    id: "alert-2",
    level: "MED",
    message: "Mid-Cap liquidity ratio below threshold in Small Cap Equity Fund.",
    route: "/agents/risk",
    acknowledged: false,
  },
  {
    id: "alert-3",
    level: "LOW",
    message:
      "Duration mismatch detected in Debt Hybrid Fund - within tolerance but monitor.",
    route: "/agents/risk",
    acknowledged: false,
  },
];

const initialBriefs: ResearchBrief[] = [
  {
    id: "brief-1",
    tag: "Macro",
    headline: "RBI commentary points to stable policy corridor despite inflation noise",
    meta: "RBI Bulletin | 12 min ago | Sentiment +0.48",
  },
  {
    id: "brief-2",
    tag: "Sector",
    headline: "Private banks show stronger deposit momentum into quarter close",
    meta: "NSE Filing | 38 min ago | Sentiment +0.31",
  },
  {
    id: "brief-3",
    tag: "Earnings",
    headline: "Mid-cap IT guidance remains cautious, cost discipline improving",
    meta: "Broker synthesis | 1 hr ago | Sentiment +0.22",
  },
];

const initialChat: ChatMessage[] = [
  {
    id: "chat-1",
    role: "agent",
    html:
      "Hello! I've indexed 3 documents. Ask me anything, for example <strong>What's the debt ratio in Q3?</strong>",
  },
];

type PersistedState = {
  user: User | null;
  documents: DocumentItem[];
  alerts: AlertItem[];
  settings: SettingsState;
  isAnnual: boolean;
};

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function getPersistedState(): PersistedState | null {
  if (typeof window === "undefined") {
    return null;
  }

  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return null;
  }

  return JSON.parse(raw) as PersistedState;
}

function getRegisteredAccounts(): RegisteredAccount[] {
  if (typeof window === "undefined") {
    return [];
  }

  const raw = window.localStorage.getItem(ACCOUNTS_STORAGE_KEY);
  if (!raw) {
    return [];
  }

  return JSON.parse(raw) as RegisteredAccount[];
}

function saveRegisteredAccounts(accounts: RegisteredAccount[]) {
  window.localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify(accounts));
}

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [documents, setDocuments] = useState<DocumentItem[]>(initialDocuments);
  const [alerts, setAlerts] = useState<AlertItem[]>(initialAlerts);
  const [researchBriefs, setResearchBriefs] = useState<ResearchBrief[]>(initialBriefs);
  const [researchStatus, setResearchStatus] = useState("Updated 8 mins ago");
  const [reportReady, setReportReady] = useState(false);
  const [selectedTone, setSelectedTone] = useState("Professional");
  const [ragMessages, setRagMessages] = useState<ChatMessage[]>(initialChat);
  const [recommendationVisible, setRecommendationVisible] = useState(false);
  const [recommendationStatus, setRecommendationStatus] = useState(
    "Run a simulation to view recommendation output.",
  );
  const [stressResult, setStressResult] = useState<string | null>(null);
  const [complianceScan, setComplianceScan] = useState<ComplianceScan>(null);
  const [settings, setSettings] = useState<SettingsState>(defaultSettings);
  const [isAnnual, setIsAnnual] = useState(false);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      const persisted = getPersistedState();
      if (persisted) {
        setUser(persisted.user);
        setDocuments(persisted.documents);
        setAlerts(persisted.alerts);
        setSettings(persisted.settings);
        setIsAnnual(persisted.isAnnual);
      }
      setHydrated(true);
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, []);

  useEffect(() => {
    if (!hydrated) {
      return;
    }
    const value: PersistedState = {
      user,
      documents,
      alerts,
      settings,
      isAnnual,
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
  }, [alerts, documents, hydrated, isAnnual, settings, user]);

  function login(email: string, password: string) {
    const normalizedEmail = email.trim().toLowerCase();
    if (!isValidEmail(normalizedEmail)) {
      return { ok: false, error: "Please enter a valid email address." };
    }
    if (!password.trim()) {
      return { ok: false, error: "Password is required." };
    }

    const accounts = getRegisteredAccounts();
    const account = accounts.find((item) => item.email === normalizedEmail);
    if (!account) {
      return {
        ok: false,
        error: "No account found with this email. Please sign up first.",
      };
    }
    if (account.password !== password) {
      return { ok: false, error: "Incorrect password. Please try again." };
    }

    setUser({
      name: account.name,
      email: account.email,
      amc: account.amc,
    });
    return { ok: true };
  }

  function signup(payload: {
    name: string;
    email: string;
    amc: string;
    password: string;
  }) {
    const normalizedEmail = payload.email.trim().toLowerCase();
    if (!payload.name.trim()) {
      return { ok: false, error: "Please enter your full name." };
    }
    if (!isValidEmail(normalizedEmail)) {
      return { ok: false, error: "Please enter a valid email address." };
    }
    if (!payload.amc.trim()) {
      return { ok: false, error: "Please enter your AMC / fund house name." };
    }
    if (payload.password.length < 8) {
      return { ok: false, error: "Password must be at least 8 characters." };
    }

    const accounts = getRegisteredAccounts();
    const existing = accounts.find((item) => item.email === normalizedEmail);
    if (existing) {
      return {
        ok: false,
        error: "An account with this email already exists. Please log in.",
      };
    }

    const account: RegisteredAccount = {
      name: payload.name,
      email: normalizedEmail,
      amc: payload.amc,
      password: payload.password,
      createdAt: new Date().toISOString(),
    };

    saveRegisteredAccounts([...accounts, account]);

    setUser({
      name: account.name,
      email: account.email,
      amc: account.amc,
    });
    return { ok: true };
  }

  function logout() {
    setUser(null);
  }

  function toggleBilling() {
    setIsAnnual((current) => !current);
  }

  function generateReport() {
    setReportReady(false);
    window.setTimeout(() => {
      setReportReady(true);
    }, 1200);
  }

  function runSimulation() {
    setRecommendationVisible(false);
    setRecommendationStatus("Simulation running. Preparing a fresh recommendation...");
    window.setTimeout(() => {
      setRecommendationVisible(true);
      setRecommendationStatus(
        "Recommendation ready. Review the proposed rebalance before approving.",
      );
    }, 1400);
  }

  function rejectRecommendation() {
    setRecommendationVisible(false);
    setRecommendationStatus(
      "Recommendation dismissed. Adjust your inputs and rerun the simulation for a new proposal.",
    );
  }

  function approveRecommendation() {
    setRecommendationVisible(false);
    setRecommendationStatus(
      "Rebalancing approved and queued for execution. Compliance review has been scheduled.",
    );
  }

  function fetchResearch() {
    setResearchStatus("Fetching...");
    window.setTimeout(() => {
      setResearchStatus("Updated just now");
      setResearchBriefs((current) => [
        {
          id: "brief-" + Date.now(),
          tag: "New",
          headline:
            "Infosys Q4 preview: Revenue growth expected at 3-5% YoY, analyst consensus bullish",
          meta: "NSE Filing | Just now | Sentiment +0.76",
        },
        ...current,
      ]);
    }, 1400);
  }

  function runStressTest(scenario: string) {
    const drawdowns: Record<string, string> = {
      "Market Crash (-20%)": "-14.2%",
      "Rate Hike (+200bps)": "-6.8%",
      "Geopolitical Event": "-9.1%",
      "Currency Depreciation (-10%)": "-5.4%",
      "Liquidity Crisis": "-11.7%",
    };
    setStressResult(null);
    window.setTimeout(() => {
      setStressResult(drawdowns[scenario] ?? "-10.0%");
    }, 1100);
  }

  function acknowledgeAlert(id: string) {
    setAlerts((current) =>
      current.map((alert) =>
        alert.id === id ? { ...alert, acknowledged: true } : alert,
      ),
    );
  }

  function uploadDocument(fileName: string) {
    const kind = fileName.endsWith(".xlsx")
      ? "Excel"
      : fileName.endsWith(".docx")
        ? "Word"
        : "PDF";
    const id = "doc-" + Date.now();
    setDocuments((current) => [
      { id, name: fileName, status: "Indexing...", kind },
      ...current,
    ]);
    window.setTimeout(() => {
      setDocuments((current) =>
        current.map((doc) =>
          doc.id === id ? { ...doc, status: "Indexed" } : doc,
        ),
      );
    }, 1500);
  }

  function sendRagMessage(text: string) {
    if (!text.trim()) {
      return;
    }
    setRagMessages((current) => [
      ...current,
      { id: "user-" + Date.now(), role: "user", html: text },
      {
        id: "typing-" + Date.now(),
        role: "agent",
        html: "Searching indexed documents...",
      },
    ]);
    window.setTimeout(() => {
      setRagMessages((current) => {
        const trimmed = current.filter(
          (message) => message.html !== "Searching indexed documents...",
        );
        const responses = [
          "Source: <strong>Q3_Annual_Report_2024.pdf, Page 42</strong><br /><br />The analysis shows strong performance metrics across the reviewed period.",
          "Per <strong>Portfolio_Statement_Mar25.xlsx, Sheet 2</strong>: Total AUM grew by 12.4% compared to the previous quarter.",
          "I found relevant information in your uploaded documents. <strong>Debt-to-equity ratio stood at 0.42 as of Q3 2024.</strong>",
        ];
        return [
          ...trimmed,
          {
            id: "agent-" + Date.now(),
            role: "agent",
            html: responses[Math.floor(Math.random() * responses.length)],
          },
        ];
      });
    }, 1200);
  }

  function scanCompliance(text: string) {
    const lowered = text.toLowerCase();
    const hasIssue = ["guaranteed", "promise", "definitely"].some((term) =>
      lowered.includes(term),
    );
    const timestamp = new Date().toLocaleTimeString("en-IN");
    setComplianceScan({
      passed: !hasIssue,
      message: hasIssue
        ? "1 Violation Found - Review Required"
        : "Passed - No violations found",
      details: hasIssue
        ? "Flag: text may imply guaranteed returns or promises. Please revise before sending."
        : "All SEBI/RBI guidelines satisfied. Risk disclosure present, no unauthorised promises found.",
      timestamp,
    });
  }

  function updateSettings(patch: Partial<SettingsState>) {
    setSettings((current) => ({ ...current, ...patch }));
  }

  const value = useMemo<AppStateContextValue>(
    () => ({
      hydrated,
      user,
      documents,
      alerts,
      researchBriefs,
      researchStatus,
      reportReady,
      selectedTone,
      ragMessages,
      recommendationVisible,
      recommendationStatus,
      stressResult,
      complianceScan,
      settings,
      isAnnual,
      login,
      signup,
      logout,
      toggleBilling,
      setTone: setSelectedTone,
      generateReport,
      runSimulation,
      rejectRecommendation,
      approveRecommendation,
      fetchResearch,
      runStressTest,
      acknowledgeAlert,
      uploadDocument,
      sendRagMessage,
      scanCompliance,
      updateSettings,
    }),
    [
      alerts,
      complianceScan,
      documents,
      hydrated,
      isAnnual,
      ragMessages,
      recommendationVisible,
      recommendationStatus,
      reportReady,
      researchBriefs,
      researchStatus,
      selectedTone,
      settings,
      stressResult,
      user,
    ],
  );

  return (
    <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>
  );
}

export function useAppState() {
  const context = useContext(AppStateContext);
  if (!context) {
    throw new Error("useAppState must be used inside AppStateProvider");
  }
  return context;
}
