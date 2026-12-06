import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import {
  Plus,
  Search,
  SlidersHorizontal,
  Settings,
  Sun,
  Moon,
  Trash2,
  Edit3,
  Check,
  X,
  Download,
  Upload,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Layers,
  PieChart as PieChartIcon,
  ShoppingBag,
  ArrowUpDown,
  Info,
  AlertTriangle,
  Coffee,
  ChevronRight,
  RotateCcw,
} from 'lucide-react';

// ============================================================================
// CONSTANTS & CONFIGURATION
// ============================================================================

const STORAGE_KEYS = {
  EXPENSES: 'costlens_expenses_v1',
  COMPARISONS: 'costlens_comparisons_v1',
  SETTINGS: 'costlens_settings_v1',
};

const HORIZONS = [
  { years: 1, label: '1 Year', shortLabel: '1Y' },
  { years: 5, label: '5 Years', shortLabel: '5Y' },
  { years: 10, label: '10 Years', shortLabel: '10Y' },
  { years: 20, label: '20 Years', shortLabel: '20Y' },
];

const FREQUENCIES = [
  { id: 'daily', label: 'Daily', shortLabel: '/day' },
  { id: 'weekly', label: 'Weekly', shortLabel: '/wk' },
  { id: 'multiple_weekly', label: 'Multiple times per week', shortLabel: 'x/wk' },
  { id: 'monthly', label: 'Monthly', shortLabel: '/mo' },
  { id: 'yearly', label: 'Yearly', shortLabel: '/yr' },
];

const CATEGORIES = [
  { id: 'Food & Drinks', color: '#10B981', badgeBgDark: 'rgba(16, 185, 129, 0.14)', badgeBgLight: 'rgba(16, 185, 129, 0.12)' },
  { id: 'Entertainment', color: '#8B5CF6', badgeBgDark: 'rgba(139, 92, 246, 0.14)', badgeBgLight: 'rgba(139, 92, 246, 0.12)' },
  { id: 'Subscriptions', color: '#3B82F6', badgeBgDark: 'rgba(59, 130, 246, 0.14)', badgeBgLight: 'rgba(59, 130, 246, 0.12)' },
  { id: 'Transportation', color: '#F59E0B', badgeBgDark: 'rgba(245, 158, 11, 0.14)', badgeBgLight: 'rgba(245, 158, 11, 0.12)' },
  { id: 'Shopping', color: '#F43F5E', badgeBgDark: 'rgba(244, 63, 94, 0.14)', badgeBgLight: 'rgba(244, 63, 94, 0.12)' },
  { id: 'Fitness', color: '#06B6D4', badgeBgDark: 'rgba(6, 182, 212, 0.14)', badgeBgLight: 'rgba(6, 182, 212, 0.12)' },
  { id: 'Technology', color: '#6366F1', badgeBgDark: 'rgba(99, 102, 241, 0.14)', badgeBgLight: 'rgba(99, 102, 241, 0.12)' },
  { id: 'Other', color: '#71717A', badgeBgDark: 'rgba(113, 113, 122, 0.18)', badgeBgLight: 'rgba(113, 113, 122, 0.12)' },
];

const COMPARE_COLORS = ['#10B981', '#3B82F6', '#8B5CF6', '#F59E0B', '#F43F5E', '#06B6D4'];

const CURRENCIES = [
  { code: 'USD', locale: 'en-US', name: 'US Dollar ($)' },
  { code: 'EUR', locale: 'de-DE', name: 'Euro (€)' },
  { code: 'GBP', locale: 'en-GB', name: 'British Pound (£)' },
  { code: 'INR', locale: 'en-IN', name: 'Indian Rupee (₹)' },
  { code: 'CAD', locale: 'en-CA', name: 'Canadian Dollar (CA$)' },
  { code: 'AUD', locale: 'en-AU', name: 'Australian Dollar (A$)' },
];

const SAMPLE_EXPENSES = [
  {
    id: 'sample-1',
    name: 'Specialty Coffee',
    amount: 6,
    frequency: 'multiple_weekly',
    occurrencesPerWeek: 4,
    category: 'Food & Drinks',
  },
  {
    id: 'sample-2',
    name: 'Streaming Bundle',
    amount: 18,
    frequency: 'monthly',
    occurrencesPerWeek: 1,
    category: 'Subscriptions',
  },
  {
    id: 'sample-3',
    name: 'Midday Snacks & Drinks',
    amount: 15,
    frequency: 'weekly',
    occurrencesPerWeek: 1,
    category: 'Food & Drinks',
  },
  {
    id: 'sample-4',
    name: 'Fitness Studio Membership',
    amount: 45,
    frequency: 'monthly',
    occurrencesPerWeek: 1,
    category: 'Fitness',
  },
  {
    id: 'sample-5',
    name: 'Cloud Storage & Apps',
    amount: 9.99,
    frequency: 'monthly',
    occurrencesPerWeek: 1,
    category: 'Technology',
  },
];

const DEFAULT_COMPARISONS = [
  { id: 'comp-1', name: 'Noise-Canceling Headphones', price: 350, unitSingular: 'pair', unitPlural: 'pairs' },
  { id: 'comp-2', name: 'Concert or Festival Tickets', price: 180, unitSingular: 'ticket', unitPlural: 'tickets' },
  { id: 'comp-3', name: 'Next-Gen Game Console', price: 500, unitSingular: 'console', unitPlural: 'consoles' },
  { id: 'comp-4', name: 'Flagship Smartphone', price: 1000, unitSingular: 'phone', unitPlural: 'phones' },
  { id: 'comp-5', name: 'Commuter / Road Bike', price: 1200, unitSingular: 'bike', unitPlural: 'bikes' },
  { id: 'comp-6', name: 'Round-Trip International Flight', price: 1400, unitSingular: 'trip', unitPlural: 'trips' },
  { id: 'comp-7', name: 'High-End Gaming / Work Laptop', price: 2000, unitSingular: 'laptop', unitPlural: 'laptops' },
];

const DEFAULT_SETTINGS = {
  theme: 'dark',
  currency: 'USD',
  defaultHorizon: 10,
};

// ============================================================================
// CALCULATION ENGINE (Exact unrounded intermediate math)
// ============================================================================

/**
 * Computes exact unrounded annual, monthly, weekly, and N-year costs for a single expense.
 */
function calculateExpenseMetrics(expense) {
  const amount = Number(expense.amount) || 0;
  const occ = Number(expense.occurrencesPerWeek) || 1;

  let yearly = 0;
  switch (expense.frequency) {
    case 'daily':
      yearly = amount * 365;
      break;
    case 'weekly':
      yearly = amount * 52;
      break;
    case 'multiple_weekly':
      yearly = amount * occ * 52;
      break;
    case 'monthly':
      yearly = amount * 12;
      break;
    case 'yearly':
      yearly = amount;
      break;
    default:
      yearly = 0;
  }

  const monthly = yearly / 12;
  const weekly = yearly / 52;

  return {
    yearly,
    monthly,
    weekly,
    forYears: (years) => yearly * years,
  };
}

/**
 * Formats a numeric value into the selected currency using Intl.NumberFormat.
 * Rounds only at display time.
 */
function formatCurrency(value, currencyCode = 'USD', options = {}) {
  const currencyObj = CURRENCIES.find((c) => c.code === currencyCode) || CURRENCIES[0];
  const { compact = false, decimals = 2 } = options;

  try {
    if (compact && Math.abs(value) >= 10000) {
      return new Intl.NumberFormat(currencyObj.locale, {
        style: 'currency',
        currency: currencyObj.code,
        notation: 'compact',
        maximumFractionDigits: 1,
      }).format(value);
    }

    return new Intl.NumberFormat(currencyObj.locale, {
      style: 'currency',
      currency: currencyObj.code,
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }).format(value);
  } catch {
    return `${currencyObj.code} ${value.toFixed(decimals)}`;
  }
}

function getFrequencyDisplay(expense, currencyCode) {
  const formattedAmt = formatCurrency(expense.amount, currencyCode);
  switch (expense.frequency) {
    case 'daily':
      return `${formattedAmt} / day`;
    case 'weekly':
      return `${formattedAmt} / wk`;
    case 'multiple_weekly':
      return `${formattedAmt} × ${expense.occurrencesPerWeek}/wk`;
    case 'monthly':
      return `${formattedAmt} / mo`;
    case 'yearly':
      return `${formattedAmt} / yr`;
    default:
      return formattedAmt;
  }
}

function getCategoryMeta(categoryName) {
  return CATEGORIES.find((c) => c.id === categoryName) || CATEGORIES[CATEGORIES.length - 1];
}

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  // --- Persistent State Initialization ---
  const [settings, setSettings] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.SETTINGS);
      return saved ? { ...DEFAULT_SETTINGS, ...JSON.parse(saved) } : DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  });

  const [expenses, setExpenses] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.EXPENSES);
      return saved ? JSON.parse(saved) : SAMPLE_EXPENSES;
    } catch {
      return SAMPLE_EXPENSES;
    }
  });

  const [comparisons, setComparisons] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.COMPARISONS);
      return saved ? JSON.parse(saved) : DEFAULT_COMPARISONS;
    } catch {
      return DEFAULT_COMPARISONS;
    }
  });

  // --- Interactive UI State ---
  const [selectedHorizon, setSelectedHorizon] = useState(() => settings.defaultHorizon || 10);
  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'timeline' | 'purchases' | 'compare' | 'categories'

  // Expense list filters
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState('All');
  const [sortBy, setSortBy] = useState('highest'); // 'highest' | 'lowest' | 'name'

  // Modals & Drawers
  const [isExpenseModalOpen, setIsExpenseModalOpen] = useState(false);
  const [editingExpense, setEditingExpense] = useState(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // Chart & Comparison states
  const [timelineExpenseId, setTimelineExpenseId] = useState('all');
  const [selectedCompareIds, setSelectedCompareIds] = useState([]);
  const [expandedCategory, setExpandedCategory] = useState(null);

  // Toast notification banner
  const [toast, setToast] = useState(null);

  const isDark = settings.theme === 'dark';

  // --- Sync to localStorage ---
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
    } catch (e) {
      console.error('Failed saving settings', e);
    }
  }, [settings]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.EXPENSES, JSON.stringify(expenses));
    } catch (e) {
      console.error('Failed saving expenses', e);
    }
  }, [expenses]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.COMPARISONS, JSON.stringify(comparisons));
    } catch (e) {
      console.error('Failed saving comparisons', e);
    }
  }, [comparisons]);

  // Maintain valid compare selection when expenses change
  useEffect(() => {
    setSelectedCompareIds((prev) => {
      const validIds = prev.filter((id) => expenses.some((e) => e.id === id));
      if (validIds.length >= 2) return validIds;
      return expenses.slice(0, Math.min(3, expenses.length)).map((e) => e.id);
    });
  }, [expenses]);

  // Reset timeline filter if selected expense was deleted
  useEffect(() => {
    if (timelineExpenseId !== 'all' && !expenses.some((e) => e.id === timelineExpenseId)) {
      setTimelineExpenseId('all');
    }
  }, [expenses, timelineExpenseId]);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast((current) => (current?.message === message ? null : current));
    }, 3200);
  };

  // --- Core Aggregated Calculations (Unrounded intermediate sums) ---
  const enrichedExpenses = useMemo(() => {
    return expenses.map((exp) => {
      const metrics = calculateExpenseMetrics(exp);
      return {
        ...exp,
        yearlyCost: metrics.yearly,
        monthlyCost: metrics.monthly,
        weeklyCost: metrics.weekly,
        projectedCost: metrics.forYears(selectedHorizon),
      };
    });
  }, [expenses, selectedHorizon]);

  const totals = useMemo(() => {
    const totalYearly = enrichedExpenses.reduce((acc, item) => acc + item.yearlyCost, 0);
    const totalMonthly = totalYearly / 12;
    const totalWeekly = totalYearly / 52;
    const totalProjected = totalYearly * selectedHorizon;

    return {
      weekly: totalWeekly,
      monthly: totalMonthly,
      yearly: totalYearly,
      projected: totalProjected,
    };
  }, [enrichedExpenses, selectedHorizon]);

  // Filtered & sorted expense list
  const filteredExpenses = useMemo(() => {
    return enrichedExpenses
      .filter((item) => {
        const matchesSearch = item.name.toLowerCase().includes(searchQuery.trim().toLowerCase());
        const matchesCat = selectedCategoryFilter === 'All' || item.category === selectedCategoryFilter;
        return matchesSearch && matchesCat;
      })
      .sort((a, b) => {
        if (sortBy === 'highest') return b.yearlyCost - a.yearlyCost;
        if (sortBy === 'lowest') return a.yearlyCost - b.yearlyCost;
        return a.name.localeCompare(b.name);
      });
  }, [enrichedExpenses, searchQuery, selectedCategoryFilter, sortBy]);

  // Cost Over Time chart series
  const timelineData = useMemo(() => {
    const targetYearly =
      timelineExpenseId === 'all'
        ? totals.yearly
        : enrichedExpenses.find((e) => e.id === timelineExpenseId)?.yearlyCost || 0;

    if (selectedHorizon === 1) {
      // Show 12 monthly points for 1-Year view for high granularity
      const points = [];
      for (let m = 0; m <= 12; m++) {
        points.push({
          label: m === 0 ? 'Now' : `Mo ${m}`,
          tooltipLabel: m === 0 ? 'Start (Month 0)' : `Month ${m}`,
          cumulative: (targetYearly / 12) * m,
        });
      }
      return points;
    }

    const points = [];
    for (let y = 0; y <= selectedHorizon; y++) {
      points.push({
        label: y === 0 ? 'Now' : `Yr ${y}`,
        tooltipLabel: y === 0 ? 'Start (Year 0)' : `Year ${y}`,
        cumulative: targetYearly * y,
      });
    }
    return points;
  }, [totals.yearly, enrichedExpenses, timelineExpenseId, selectedHorizon]);

  // Category breakdown data
  const categoryBreakdown = useMemo(() => {
    const map = new Map();
    enrichedExpenses.forEach((exp) => {
      const current = map.get(exp.category) || {
        category: exp.category,
        yearly: 0,
        monthly: 0,
        projected: 0,
        count: 0,
        items: [],
      };
      current.yearly += exp.yearlyCost;
      current.monthly += exp.monthlyCost;
      current.projected += exp.projectedCost;
      current.count += 1;
      current.items.push(exp);
      map.set(exp.category, current);
    });

    const list = Array.from(map.values())
      .map((entry) => {
        const meta = getCategoryMeta(entry.category);
        const percentage = totals.yearly > 0 ? (entry.yearly / totals.yearly) * 100 : 0;
        return {
          ...entry,
          color: meta.color,
          percentage,
        };
      })
      .sort((a, b) => b.yearly - a.yearly);

    return list;
  }, [enrichedExpenses, totals.yearly]);

  // Compare Expenses chart data
  const compareChartData = useMemo(() => {
    const selectedItems = enrichedExpenses.filter((e) => selectedCompareIds.includes(e.id));
    if (selectedItems.length === 0) return [];

    const periods = [
      { period: 'Monthly', multiplier: 1 / 12 },
      { period: '1 Year', multiplier: 1 },
      { period: '5 Years', multiplier: 5 },
      { period: '10 Years', multiplier: 10 },
    ];

    return periods.map((p) => {
      const row = { period: p.period };
      selectedItems.forEach((item) => {
        row[item.id] = item.yearlyCost * p.multiplier;
      });
      return row;
    });
  }, [enrichedExpenses, selectedCompareIds]);

  // --- CRUD Handlers ---
  const handleSaveExpense = (expenseData) => {
    if (editingExpense) {
      setExpenses((prev) =>
        prev.map((item) => (item.id === editingExpense.id ? { ...expenseData, id: editingExpense.id } : item))
      );
      showToast(`Updated "${expenseData.name}"`);
    } else {
      const newItem = {
        ...expenseData,
        id: `exp-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      };
      setExpenses((prev) => [newItem, ...prev]);
      showToast(`Added "${expenseData.name}"`);
    }
    setIsExpenseModalOpen(false);
    setEditingExpense(null);
  };

  const handleDeleteExpense = (id, name) => {
    setExpenses((prev) => prev.filter((item) => item.id !== id));
    showToast(`Removed "${name}"`, 'neutral');
  };

  const handleLoadSamples = () => {
    setExpenses(SAMPLE_EXPENSES);
    showToast('Loaded sample recurring habits');
  };

  const handleClearAllData = () => {
    setExpenses([]);
    setComparisons(DEFAULT_COMPARISONS);
    setExpandedCategory(null);
    setTimelineExpenseId('all');
    showToast('All saved expenses cleared', 'neutral');
  };

  // --- Theme Tokens ---
  const theme = isDark
    ? {
        bg: 'bg-[#09090B]',
        text: 'text-[#FAFAFA]',
        textMuted: 'text-[#A1A1AA]',
        textSubtle: 'text-[#71717A]',
        card: 'bg-[#121215]',
        cardElevated: 'bg-[#18181B]',
        border: 'border-[#27272A]',
        borderSubtle: 'border-[#1F1F23]',
        hoverCard: 'hover:bg-[#18181B]',
        inputBg: 'bg-[#09090B]',
        pillInactive: 'bg-[#18181B] text-[#A1A1AA] hover:text-[#FAFAFA] border-[#27272A]',
        pillActive: 'bg-[#FAFAFA] text-[#09090B] border-[#FAFAFA]',
        gridStroke: '#27272A',
        axisTick: '#71717A',
      }
    : {
        bg: 'bg-[#FAFAFA]',
        text: 'text-[#09090B]',
        textMuted: 'text-[#52525B]',
        textSubtle: 'text-[#71717A]',
        card: 'bg-[#FFFFFF]',
        cardElevated: 'bg-[#F4F4F5]',
        border: 'border-[#E4E4E7]',
        borderSubtle: 'border-[#F4F4F5]',
        hoverCard: 'hover:bg-[#F4F4F5]/70',
        inputBg: 'bg-[#FFFFFF]',
        pillInactive: 'bg-[#FFFFFF] text-[#52525B] hover:text-[#09090B] border-[#E4E4E7]',
        pillActive: 'bg-[#09090B] text-[#FFFFFF] border-[#09090B]',
        gridStroke: '#E4E4E7',
        axisTick: '#71717A',
      };

  return (
    <div
      className={`min-h-screen ${theme.bg} ${theme.text} transition-colors duration-200 selection:bg-emerald-500/20 selection:text-emerald-400`}
      style={{
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Inter", system-ui, sans-serif',
      }}
    >
      {/* Inline Utility Styles for SF Pro Tabular Numbers & Subtle Scrollbars */}
      <style>{`
        .tabular-nums {
          font-variant-numeric: tabular-nums;
          font-feature-settings: "tnum" 1, "cv05" 1;
        }
        ::-webkit-scrollbar {
          width: 6px;
          height: 6px;
        }
        ::-webkit-scrollbar-track {
          background: transparent;
        }
        ::-webkit-scrollbar-thumb {
          background: rgba(113, 113, 122, 0.3);
          border-radius: 9999px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: rgba(113, 113, 122, 0.5);
        }
      `}</style>

      {/* ====================================================================
          TOP NAVIGATION HEADER
      ==================================================================== */}
      <header
        className={`sticky top-0 z-30 border-b ${theme.border} backdrop-blur-xl ${
          isDark ? 'bg-[#09090B]/85' : 'bg-[#FAFAFA]/85'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          {/* Brand Logo */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-500 shadow-sm">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-semibold tracking-tight text-lg">CostLens</span>
                <span
                  className={`hidden sm:inline-flex items-center px-2 py-0.5 text-[11px] font-medium rounded-full border ${theme.border} ${theme.textSubtle}`}
                >
                  Local-First
                </span>
              </div>
              <p className={`hidden md:block text-xs ${theme.textSubtle}`}>
                Recurring habit & subscription horizon visualizer
              </p>
            </div>
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Quick Currency Indicator */}
            <button
              onClick={() => setIsSettingsOpen(true)}
              title="Change currency or preferences"
              className={`hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border ${theme.border} ${theme.card} ${theme.hoverCard} transition-colors tabular-nums`}
            >
              <span className="text-emerald-500 font-semibold">{settings.currency}</span>
            </button>

            {/* Theme Toggle */}
            <button
              onClick={() =>
                setSettings((prev) => ({
                  ...prev,
                  theme: prev.theme === 'dark' ? 'light' : 'dark',
                }))
              }
              aria-label="Toggle color theme"
              className={`p-2 rounded-lg border ${theme.border} ${theme.card} ${theme.hoverCard} ${theme.textMuted} hover:${theme.text} transition-colors`}
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Settings Button */}
            <button
              onClick={() => setIsSettingsOpen(true)}
              aria-label="Open settings"
              className={`p-2 rounded-lg border ${theme.border} ${theme.card} ${theme.hoverCard} ${theme.textMuted} hover:${theme.text} transition-colors`}
            >
              <Settings className="w-4 h-4" />
            </button>

            {/* Primary Add CTA */}
            <button
              onClick={() => {
                setEditingExpense(null);
                setIsExpenseModalOpen(true);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-600 active:scale-[0.99] text-zinc-950 font-semibold text-sm transition-all shadow-sm"
            >
              <Plus className="w-4 h-4 stroke-[2.5]" />
              <span>Add Expense</span>
            </button>
          </div>
        </div>
      </header>

      {/* ====================================================================
          MAIN CONTENT CONTAINER
      ==================================================================== */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8">
        {/* ------------------------------------------------------------------
            SECTION A: TIME HORIZON BAR & OVERVIEW METRICS
        ------------------------------------------------------------------ */}
        <section aria-label="Recurring Cost Overview" className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-xl sm:text-2xl font-semibold tracking-tight">
                Long-Term Cost Overview
              </h1>
              <p className={`text-sm ${theme.textMuted} mt-0.5`}>
                See how small everyday habits compound across your chosen time horizon.
              </p>
            </div>

            {/* Time Horizon Segmented Control */}
            <div
              role="group"
              aria-label="Select projection time horizon"
              className={`inline-flex p-1 rounded-xl border ${theme.border} ${theme.card} self-start sm:self-auto`}
            >
              {HORIZONS.map((h) => {
                const active = selectedHorizon === h.years;
                return (
                  <button
                    key={h.years}
                    onClick={() => setSelectedHorizon(h.years)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all tabular-nums ${
                      active
                        ? 'bg-emerald-500 text-zinc-950 font-semibold shadow-sm'
                        : `${theme.textMuted} hover:${theme.text}`
                    }`}
                  >
                    {h.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* KPI Metric Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* Hero Projected Cost Card */}
            <div
              className={`lg:col-span-6 rounded-2xl border ${theme.border} ${theme.card} p-6 flex flex-col justify-between relative overflow-hidden`}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-emerald-500">
                    <TrendingUp className="w-3.5 h-3.5" />
                    {selectedHorizon}-Year Projected Total
                  </span>
                  <div className="mt-3 text-4xl sm:text-5xl font-bold tracking-tight tabular-nums">
                    {formatCurrency(totals.projected, settings.currency)}
                  </div>
                </div>
                <span
                  className={`px-2.5 py-1 rounded-full text-xs font-medium border ${theme.border} ${theme.cardElevated} ${theme.textMuted} tabular-nums`}
                >
                  {expenses.length} {expenses.length === 1 ? 'item' : 'items'}
                </span>
              </div>

              <div className={`mt-6 pt-4 border-t ${theme.borderSubtle} flex items-center justify-between text-xs ${theme.textSubtle}`}>
                <span>
                  Cumulative spend over {selectedHorizon} {selectedHorizon === 1 ? 'year' : 'years'} at current pace
                </span>
                <span className="font-medium text-emerald-500 tabular-nums">
                  {formatCurrency(totals.yearly / 365, settings.currency)} / day
                </span>
              </div>
            </div>

            {/* Secondary Cadence Cards (Weekly, Monthly, Yearly) */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* Weekly */}
              <div className={`rounded-2xl border ${theme.border} ${theme.card} p-5 flex flex-col justify-between`}>
                <div>
                  <p className={`text-xs font-medium uppercase tracking-wider ${theme.textSubtle}`}>
                    Weekly Pace
                  </p>
                  <p className="mt-3 text-2xl sm:text-[26px] font-semibold tracking-tight tabular-nums">
                    {formatCurrency(totals.weekly, settings.currency)}
                  </p>
                </div>
                <p className={`mt-4 text-xs ${theme.textMuted}`}>
                  Annual ÷ 52 weeks
                </p>
              </div>

              {/* Monthly */}
              <div className={`rounded-2xl border ${theme.border} ${theme.card} p-5 flex flex-col justify-between`}>
                <div>
                  <p className={`text-xs font-medium uppercase tracking-wider ${theme.textSubtle}`}>
                    Monthly Pace
                  </p>
                  <p className="mt-3 text-2xl sm:text-[26px] font-semibold tracking-tight tabular-nums">
                    {formatCurrency(totals.monthly, settings.currency)}
                  </p>
                </div>
                <p className={`mt-4 text-xs ${theme.textMuted}`}>
                  Annual ÷ 12 months
                </p>
              </div>

              {/* Annual */}
              <div className={`rounded-2xl border ${theme.border} ${theme.card} p-5 flex flex-col justify-between`}>
                <div>
                  <p className={`text-xs font-medium uppercase tracking-wider ${theme.textSubtle}`}>
                    Annual Total
                  </p>
                  <p className="mt-3 text-2xl sm:text-[26px] font-semibold tracking-tight tabular-nums">
                    {formatCurrency(totals.yearly, settings.currency)}
                  </p>
                </div>
                <p className={`mt-4 text-xs ${theme.textMuted}`}>
                  Base 1-year baseline
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------------
            NAVIGATION TABS FOR WORKSPACE MODULES
        ------------------------------------------------------------------ */}
        <nav
          aria-label="Analysis Views"
          className={`flex items-center gap-1.5 overflow-x-auto pb-1 border-b ${theme.border}`}
        >
          {[
            { id: 'overview', label: 'All Insights & Habits', icon: Layers },
            { id: 'timeline', label: 'Cost Over Time', icon: TrendingUp },
            { id: 'purchases', label: 'What Else Could You Buy?', icon: ShoppingBag },
            { id: 'compare', label: 'Compare Expenses', icon: ArrowUpDown },
            { id: 'categories', label: 'Categories', icon: PieChartIcon },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-3.5 py-2.5 text-sm font-medium rounded-t-lg border-b-2 whitespace-nowrap transition-colors ${
                  isActive
                    ? 'border-emerald-500 text-emerald-500'
                    : `border-transparent ${theme.textMuted} hover:${theme.text}`
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>

        {/* ------------------------------------------------------------------
            EMPTY STATE BANNER (When user has 0 expenses)
        ------------------------------------------------------------------ */}
        {expenses.length === 0 ? (
          <div className={`rounded-2xl border ${theme.border} ${theme.card} p-10 sm:p-14 text-center max-w-2xl mx-auto`}>
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 flex items-center justify-center mx-auto mb-4">
              <Coffee className="w-6 h-6" />
            </div>
            <h2 className="text-xl font-semibold tracking-tight">No recurring expenses yet</h2>
            <p className={`text-sm ${theme.textMuted} mt-2 max-w-md mx-auto leading-relaxed`}>
              Add a daily coffee, streaming subscription, or weekly habit to see its true 1, 5, 10, and 20-year impact. Everything stays privately in your browser.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={() => {
                  setEditingExpense(null);
                  setIsExpenseModalOpen(true);
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-zinc-950 font-semibold text-sm transition-colors"
              >
                <Plus className="w-4 h-4 stroke-[2.5]" />
                Add Your First Expense
              </button>
              <button
                onClick={handleLoadSamples}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border ${theme.border} ${theme.cardElevated} hover:opacity-90 text-sm font-medium transition-colors`}
              >
                <Sparkles className="w-4 h-4 text-emerald-500" />
                Load Sample Habits
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            {/* ==============================================================
                MODULE 1: COST OVER TIME CHART
            ============================================================== */}
            {(activeTab === 'overview' || activeTab === 'timeline') && (
              <section
                aria-label="Cost Over Time Visualization"
                className={`rounded-2xl border ${theme.border} ${theme.card} p-5 sm:p-6`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                  <div>
                    <h2 className="text-lg font-semibold tracking-tight">Cumulative Cost Over Time</h2>
                    <p className={`text-xs sm:text-sm ${theme.textMuted} mt-0.5`}>
                      {selectedHorizon === 1
                        ? 'Month-by-month accumulation over 1 year'
                        : `Year-by-year accumulation across ${selectedHorizon} years`}
                    </p>
                  </div>

                  {/* Individual vs All Expenses Filter */}
                  <div className="flex items-center gap-2">
                    <label htmlFor="timeline-select" className={`text-xs ${theme.textSubtle}`}>
                      Scope:
                    </label>
                    <select
                      id="timeline-select"
                      value={timelineExpenseId}
                      onChange={(e) => setTimelineExpenseId(e.target.value)}
                      className={`px-3 py-1.5 rounded-lg border ${theme.border} ${theme.inputBg} ${theme.text} text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500/40`}
                    >
                      <option value="all">All Expenses Combined ({expenses.length})</option>
                      {enrichedExpenses.map((exp) => (
                        <option key={exp.id} value={exp.id}>
                          {exp.name} ({formatCurrency(exp.yearlyCost, settings.currency)}/yr)
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="h-72 sm:h-80 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={timelineData} margin={{ top: 10, right: 12, left: 0, bottom: 0 }}>
                      <defs>
                        <linearGradient id="costGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#10B981" stopOpacity={0.28} />
                          <stop offset="95%" stopColor="#10B981" stopOpacity={0.0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke={theme.gridStroke} vertical={false} />
                      <XAxis
                        dataKey="label"
                        stroke={theme.axisTick}
                        tick={{ fontSize: 12 }}
                        tickLine={false}
                        axisLine={false}
                      />
                      <YAxis
                        stroke={theme.axisTick}
                        tick={{ fontSize: 12 }}
                        tickLine={false}
                        axisLine={false}
                        width={76}
                        tickFormatter={(val) =>
                          formatCurrency(val, settings.currency, { compact: true, decimals: 0 })
                        }
                      />
                      <Tooltip
                        content={({ active, payload }) => {
                          if (!active || !payload || !payload.length) return null;
                          const data = payload[0].payload;
                          return (
                            <div
                              className={`rounded-xl border ${theme.border} ${theme.card} px-3.5 py-2.5 shadow-xl`}
                            >
                              <p className={`text-xs font-medium ${theme.textMuted}`}>{data.tooltipLabel}</p>
                              <p className="text-base font-bold text-emerald-500 tabular-nums mt-0.5">
                                {formatCurrency(data.cumulative, settings.currency)}
                              </p>
                            </div>
                          );
                        }}
                      />
                      <Area
                        type="monotone"
                        dataKey="cumulative"
                        stroke="#10B981"
                        strokeWidth={2.5}
                        fillOpacity={1}
                        fill="url(#costGradient)"
                        activeDot={{ r: 5, fill: '#10B981', strokeWidth: 2, stroke: isDark ? '#09090B' : '#FFFFFF' }}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </section>
            )}

            {/* ==============================================================
                MODULE 2: WHAT ELSE COULD YOU BUY? (SIGNATURE FEATURE)
            ============================================================== */}
            {(activeTab === 'overview' || activeTab === 'purchases') && (
              <WhatElseCouldYouBuySection
                projectedTotal={totals.projected}
                selectedHorizon={selectedHorizon}
                currency={settings.currency}
                comparisons={comparisons}
                setComparisons={setComparisons}
                theme={theme}
                isDark={isDark}
                showToast={showToast}
              />
            )}

            {/* ==============================================================
                MODULE 3: CATEGORIES & SPENDING BREAKDOWN
            ============================================================== */}
            {(activeTab === 'overview' || activeTab === 'categories') && (
              <section
                aria-label="Category Breakdown"
                className={`rounded-2xl border ${theme.border} ${theme.card} p-5 sm:p-6`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
                  <div>
                    <h2 className="text-lg font-semibold tracking-tight">Spending by Category</h2>
                    <p className={`text-xs sm:text-sm ${theme.textMuted} mt-0.5`}>
                      Click any category row to inspect the habits inside it.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  {/* Donut Chart */}
                  <div className="lg:col-span-5 h-64 relative flex items-center justify-center">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={categoryBreakdown}
                          dataKey="yearly"
                          nameKey="category"
                          cx="50%"
                          cy="50%"
                          innerRadius={68}
                          outerRadius={96}
                          paddingAngle={3}
                          stroke="none"
                        >
                          {categoryBreakdown.map((entry) => (
                            <Cell
                              key={entry.category}
                              fill={entry.color}
                              className="cursor-pointer transition-opacity hover:opacity-85"
                              onClick={() =>
                                setExpandedCategory((prev) =>
                                  prev === entry.category ? null : entry.category
                                )
                              }
                            />
                          ))}
                        </Pie>
                        <Tooltip
                          content={({ active, payload }) => {
                            if (!active || !payload || !payload.length) return null;
                            const d = payload[0].payload;
                            return (
                              <div className={`rounded-xl border ${theme.border} ${theme.card} px-3.5 py-2.5 shadow-xl`}>
                                <div className="flex items-center gap-2">
                                  <span
                                    className="w-2.5 h-2.5 rounded-full"
                                    style={{ backgroundColor: d.color }}
                                  />
                                  <span className="text-xs font-semibold">{d.category}</span>
                                </div>
                                <p className="text-sm font-bold tabular-nums mt-1">
                                  {formatCurrency(d.yearly, settings.currency)} / yr
                                </p>
                                <p className={`text-xs ${theme.textMuted} tabular-nums`}>
                                  {d.percentage.toFixed(1)}% of total
                                </p>
                              </div>
                            );
                          }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                    {/* Center Donut Label */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center px-4">
                      <span className={`text-[11px] uppercase tracking-wider ${theme.textSubtle}`}>
                        Annual
                      </span>
                      <span className="text-base font-bold tabular-nums mt-0.5">
                        {formatCurrency(totals.yearly, settings.currency, { compact: true, decimals: 0 })}
                      </span>
                    </div>
                  </div>

                  {/* Interactive Category List */}
                  <div className="lg:col-span-7 space-y-2.5">
                    {categoryBreakdown.map((cat) => {
                      const isExpanded = expandedCategory === cat.category;
                      return (
                        <div
                          key={cat.category}
                          className={`rounded-xl border ${theme.border} ${
                            isExpanded ? theme.cardElevated : ''
                          } transition-colors overflow-hidden`}
                        >
                          <button
                            onClick={() =>
                              setExpandedCategory((prev) => (prev === cat.category ? null : cat.category))
                            }
                            className="w-full p-3.5 flex items-center justify-between gap-3 text-left"
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <span
                                className="w-3 h-3 rounded-full shrink-0"
                                style={{ backgroundColor: cat.color }}
                              />
                              <div className="min-w-0">
                                <div className="flex items-center gap-2">
                                  <span className="font-medium text-sm truncate">{cat.category}</span>
                                  <span className={`text-xs ${theme.textSubtle} tabular-nums`}>
                                    ({cat.percentage.toFixed(1)}%)
                                  </span>
                                </div>
                                <div className="w-32 sm:w-44 h-1.5 rounded-full bg-zinc-500/15 mt-1.5 overflow-hidden">
                                  <div
                                    className="h-full rounded-full transition-all duration-300"
                                    style={{
                                      width: `${Math.min(100, cat.percentage)}%`,
                                      backgroundColor: cat.color,
                                    }}
                                  />
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center gap-4 shrink-0">
                              <div className="text-right tabular-nums">
                                <div className="text-sm font-semibold">
                                  {formatCurrency(cat.yearly, settings.currency)}
                                  <span className={`text-xs font-normal ${theme.textSubtle}`}>/yr</span>
                                </div>
                                <div className={`text-xs ${theme.textMuted}`}>
                                  {formatCurrency(cat.monthly, settings.currency)}/mo
                                </div>
                              </div>
                              <ChevronRight
                                className={`w-4 h-4 ${theme.textSubtle} transition-transform ${
                                  isExpanded ? 'rotate-90' : ''
                                }`}
                              />
                            </div>
                          </button>

                          {/* Expanded Expenses in Category */}
                          {isExpanded && (
                            <div className={`px-4 pb-3.5 pt-2 border-t ${theme.borderSubtle} space-y-2`}>
                              {cat.items.map((item) => (
                                <div
                                  key={item.id}
                                  className="flex items-center justify-between text-xs py-1"
                                >
                                  <span className={theme.textMuted}>
                                    {item.name}{' '}
                                    <span className={theme.textSubtle}>
                                      ({getFrequencyDisplay(item, settings.currency)})
                                    </span>
                                  </span>
                                  <span className="font-medium tabular-nums">
                                    {formatCurrency(item.yearlyCost, settings.currency)}/yr
                                  </span>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </section>
            )}

            {/* ==============================================================
                MODULE 4: COMPARE EXPENSES TOOL
            ============================================================== */}
            {(activeTab === 'overview' || activeTab === 'compare') && (
              <section
                aria-label="Compare Expenses Side-by-Side"
                className={`rounded-2xl border ${theme.border} ${theme.card} p-5 sm:p-6`}
              >
                <div className="mb-5">
                  <h2 className="text-lg font-semibold tracking-tight">Compare Expenses Side-by-Side</h2>
                  <p className={`text-xs sm:text-sm ${theme.textMuted} mt-0.5`}>
                    Toggle two or more recurring expenses to contrast their multi-year trajectories.
                  </p>
                </div>

                {/* Multi-select Toggle Pills */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {enrichedExpenses.map((exp) => {
                    const selectedIndex = selectedCompareIds.indexOf(exp.id);
                    const isSelected = selectedIndex !== -1;
                    const pillColor = isSelected
                      ? COMPARE_COLORS[selectedIndex % COMPARE_COLORS.length]
                      : null;

                    return (
                      <button
                        key={exp.id}
                        onClick={() => {
                          setSelectedCompareIds((prev) =>
                            prev.includes(exp.id)
                              ? prev.filter((id) => id !== exp.id)
                              : [...prev, exp.id]
                          );
                        }}
                        className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                          isSelected
                            ? `${theme.cardElevated} ${theme.text} shadow-sm`
                            : `${theme.pillInactive} opacity-75 hover:opacity-100`
                        }`}
                        style={isSelected ? { borderColor: pillColor } : undefined}
                      >
                        <span
                          className="w-2.5 h-2.5 rounded-full"
                          style={{
                            backgroundColor: isSelected ? pillColor : '#71717A',
                          }}
                        />
                        <span>{exp.name}</span>
                      </button>
                    );
                  })}
                </div>

                {selectedCompareIds.length < 2 ? (
                  <div className={`rounded-xl border border-dashed ${theme.border} p-8 text-center text-sm ${theme.textMuted}`}>
                    Select at least 2 expenses above to compare their long-term costs.
                  </div>
                ) : (
                  <div className="space-y-6">
                    {/* Grouped Bar Chart */}
                    <div className="h-72 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={compareChartData} margin={{ top: 10, right: 12, left: 0, bottom: 0 }}>
                          <CartesianGrid strokeDasharray="3 3" stroke={theme.gridStroke} vertical={false} />
                          <XAxis
                            dataKey="period"
                            stroke={theme.axisTick}
                            tick={{ fontSize: 12 }}
                            tickLine={false}
                            axisLine={false}
                          />
                          <YAxis
                            stroke={theme.axisTick}
                            tick={{ fontSize: 12 }}
                            tickLine={false}
                            axisLine={false}
                            width={76}
                            tickFormatter={(val) =>
                              formatCurrency(val, settings.currency, { compact: true, decimals: 0 })
                            }
                          />
                          <Tooltip
                            cursor={{ fill: isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.03)' }}
                            content={({ active, payload, label }) => {
                              if (!active || !payload || !payload.length) return null;
                              return (
                                <div className={`rounded-xl border ${theme.border} ${theme.card} p-3.5 shadow-xl space-y-1.5`}>
                                  <p className={`text-xs font-semibold ${theme.textMuted}`}>{label} Cost</p>
                                  {payload.map((entry) => {
                                    const expObj = enrichedExpenses.find((e) => e.id === entry.dataKey);
                                    return (
                                      <div key={entry.dataKey} className="flex items-center justify-between gap-4 text-xs">
                                        <span className="flex items-center gap-1.5">
                                          <span
                                            className="w-2 h-2 rounded-full"
                                            style={{ backgroundColor: entry.color }}
                                          />
                                          <span>{expObj?.name}</span>
                                        </span>
                                        <span className="font-bold tabular-nums">
                                          {formatCurrency(entry.value, settings.currency)}
                                        </span>
                                      </div>
                                    );
                                  })}
                                </div>
                              );
                            }}
                          />
                          {selectedCompareIds.map((id, idx) => (
                            <Bar
                              key={id}
                              dataKey={id}
                              fill={COMPARE_COLORS[idx % COMPARE_COLORS.length]}
                              radius={[6, 6, 0, 0]}
                              maxBarSize={44}
                            />
                          ))}
                        </BarChart>
                      </ResponsiveContainer>
                    </div>

                    {/* Side-by-Side Comparison Table */}
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className={`border-b ${theme.border} text-xs uppercase tracking-wider ${theme.textSubtle}`}>
                            <th className="py-2.5 pr-4 font-medium">Expense</th>
                            <th className="py-2.5 px-3 font-medium text-right">Monthly</th>
                            <th className="py-2.5 px-3 font-medium text-right">1 Year</th>
                            <th className="py-2.5 px-3 font-medium text-right">5 Years</th>
                            <th className="py-2.5 pl-3 font-medium text-right">10 Years</th>
                          </tr>
                        </thead>
                        <tbody className={`divide-y ${theme.borderSubtle} text-sm tabular-nums`}>
                          {selectedCompareIds.map((id, idx) => {
                            const item = enrichedExpenses.find((e) => e.id === id);
                            if (!item) return null;
                            return (
                              <tr key={id}>
                                <td className="py-3 pr-4 font-medium">
                                  <div className="flex items-center gap-2">
                                    <span
                                      className="w-2.5 h-2.5 rounded-full shrink-0"
                                      style={{ backgroundColor: COMPARE_COLORS[idx % COMPARE_COLORS.length] }}
                                    />
                                    <span>{item.name}</span>
                                  </div>
                                </td>
                                <td className={`py-3 px-3 text-right ${theme.textMuted}`}>
                                  {formatCurrency(item.monthlyCost, settings.currency)}
                                </td>
                                <td className="py-3 px-3 text-right font-medium">
                                  {formatCurrency(item.yearlyCost, settings.currency)}
                                </td>
                                <td className="py-3 px-3 text-right font-medium">
                                  {formatCurrency(item.yearlyCost * 5, settings.currency)}
                                </td>
                                <td className="py-3 pl-3 text-right font-semibold text-emerald-500">
                                  {formatCurrency(item.yearlyCost * 10, settings.currency)}
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </section>
            )}

            {/* ==============================================================
                MODULE 5: RECURRING EXPENSE LIST & MANAGEMENT
            ============================================================== */}
            <section aria-label="Recurring Expenses List" className="space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg font-semibold tracking-tight">Your Recurring Expenses</h2>
                  <p className={`text-xs sm:text-sm ${theme.textMuted}`}>
                    Manage your habits and subscriptions. Click any item to edit or adjust cadence.
                  </p>
                </div>

                {/* Search, Filter, Sort Controls */}
                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="relative flex-1 sm:flex-initial min-w-[190px]">
                    <Search className={`w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 ${theme.textSubtle}`} />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search expenses..."
                      className={`w-full pl-9 pr-3 py-1.5 rounded-lg border ${theme.border} ${theme.inputBg} text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/40`}
                    />
                  </div>

                  <select
                    aria-label="Filter by category"
                    value={selectedCategoryFilter}
                    onChange={(e) => setSelectedCategoryFilter(e.target.value)}
                    className={`px-3 py-1.5 rounded-lg border ${theme.border} ${theme.inputBg} text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/40`}
                  >
                    <option value="All">All Categories</option>
                    {CATEGORIES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.id}
                      </option>
                    ))}
                  </select>

                  <select
                    aria-label="Sort expenses"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className={`px-3 py-1.5 rounded-lg border ${theme.border} ${theme.inputBg} text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/40`}
                  >
                    <option value="highest">Highest Cost</option>
                    <option value="lowest">Lowest Cost</option>
                    <option value="name">Name (A–Z)</option>
                  </select>
                </div>
              </div>

              {filteredExpenses.length === 0 ? (
                <div className={`rounded-2xl border ${theme.border} ${theme.card} p-8 text-center`}>
                  <p className={`text-sm ${theme.textMuted}`}>No expenses match your current filter.</p>
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategoryFilter('All');
                    }}
                    className="mt-3 text-xs font-medium text-emerald-500 hover:underline"
                  >
                    Reset search & filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {filteredExpenses.map((expense) => {
                    const catMeta = getCategoryMeta(expense.category);
                    return (
                      <div
                        key={expense.id}
                        className={`group rounded-2xl border ${theme.border} ${theme.card} ${theme.hoverCard} p-4 sm:p-5 transition-all flex items-center justify-between gap-4`}
                      >
                        <div className="min-w-0 space-y-1.5">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="font-semibold text-base truncate">{expense.name}</h3>
                            <span
                              className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-medium"
                              style={{
                                backgroundColor: isDark ? catMeta.badgeBgDark : catMeta.badgeBgLight,
                                color: catMeta.color,
                              }}
                            >
                              {expense.category}
                            </span>
                          </div>
                          <p className={`text-xs sm:text-sm ${theme.textMuted} tabular-nums`}>
                            {getFrequencyDisplay(expense, settings.currency)}
                          </p>
                        </div>

                        <div className="flex items-center gap-4 shrink-0">
                          <div className="text-right tabular-nums">
                            <div className="text-base font-bold">
                              {formatCurrency(expense.yearlyCost, settings.currency)}
                              <span className={`text-xs font-normal ${theme.textSubtle}`}>/yr</span>
                            </div>
                            <div className={`text-xs ${theme.textMuted}`}>
                              {formatCurrency(expense.monthlyCost, settings.currency)}/mo
                            </div>
                          </div>

                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => {
                                setEditingExpense(expense);
                                setIsExpenseModalOpen(true);
                              }}
                              aria-label={`Edit ${expense.name}`}
                              className={`p-2 rounded-lg ${theme.textMuted} hover:${theme.text} hover:bg-zinc-500/10 transition-colors`}
                            >
                              <Edit3 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteExpense(expense.id, expense.name)}
                              aria-label={`Delete ${expense.name}`}
                              className={`p-2 rounded-lg ${theme.textMuted} hover:text-rose-500 hover:bg-rose-500/10 transition-colors`}
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          </div>
        )}

        {/* ====================================================================
            FOOTER: ASSUMPTIONS & LOCAL-FIRST PRIVACY STATEMENT
        ==================================================================== */}
        <footer className={`pt-6 border-t ${theme.border} flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs ${theme.textSubtle}`}>
          <div className="flex items-start sm:items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5 sm:mt-0" />
            <span>
              <strong className={theme.textMuted}>100% Local-First Privacy:</strong> All expense data stays exclusively on your device in browser localStorage. No accounts, no bank logins, and zero external servers.
            </span>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <Info className="w-3.5 h-3.5 shrink-0" />
            <span>Projections assume constant expense & frequency (no inflation modeled).</span>
          </div>
        </footer>
      </main>

      {/* ====================================================================
          ADD / EDIT EXPENSE MODAL
      ==================================================================== */}
      {isExpenseModalOpen && (
        <ExpenseModal
          isOpen={isExpenseModalOpen}
          onClose={() => {
            setIsExpenseModalOpen(false);
            setEditingExpense(null);
          }}
          onSave={handleSaveExpense}
          initialData={editingExpense}
          currency={settings.currency}
          theme={theme}
          isDark={isDark}
        />
      )}

      {/* ====================================================================
          SETTINGS & DATA BACKUP MODAL
      ==================================================================== */}
      {isSettingsOpen && (
        <SettingsModal
          isOpen={isSettingsOpen}
          onClose={() => setIsSettingsOpen(false)}
          settings={settings}
          setSettings={setSettings}
          setSelectedHorizon={setSelectedHorizon}
          expenses={expenses}
          setExpenses={setExpenses}
          comparisons={comparisons}
          setComparisons={setComparisons}
          onClearAll={handleClearAllData}
          onLoadSamples={handleLoadSamples}
          theme={theme}
          showToast={showToast}
        />
      )}

      {/* ====================================================================
          SUBTLE TOAST FEEDBACK
      ==================================================================== */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 animate-fade-in">
          <div
            className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl border ${theme.border} ${theme.card} shadow-2xl text-sm font-medium`}
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>{toast.message}</span>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// SUB-COMPONENT: "WHAT ELSE COULD YOU BUY?" SECTION
// ============================================================================

function WhatElseCouldYouBuySection({
  projectedTotal,
  selectedHorizon,
  currency,
  comparisons,
  setComparisons,
  theme,
  isDark,
  showToast,
}) {
  const [editingId, setEditingId] = useState(null);
  const [editPriceValue, setEditPriceValue] = useState('');
  const [isAddingCustom, setIsAddingCustom] = useState(false);
  const [newName, setNewName] = useState('');
  const [newPrice, setNewPrice] = useState('');
  const [addError, setAddError] = useState('');

  const handleStartEditPrice = (item) => {
    setEditingId(item.id);
    setEditPriceValue(String(item.price));
  };

  const handleSaveEditPrice = (id) => {
    const parsed = parseFloat(editPriceValue);
    if (!isNaN(parsed) && parsed > 0) {
      setComparisons((prev) =>
        prev.map((item) => (item.id === id ? { ...item, price: parsed } : item))
      );
      showToast('Updated illustrative estimate');
    }
    setEditingId(null);
  };

  const handleAddComparison = (e) => {
    e.preventDefault();
    const trimmed = newName.trim();
    const parsedPrice = parseFloat(newPrice);
    if (!trimmed) {
      setAddError('Please enter an item name.');
      return;
    }
    if (isNaN(parsedPrice) || parsedPrice <= 0) {
      setAddError('Estimate price must be greater than 0.');
      return;
    }

    const newItem = {
      id: `comp-${Date.now()}`,
      name: trimmed,
      price: parsedPrice,
      unitSingular: 'item',
      unitPlural: 'items',
    };
    setComparisons((prev) => [...prev, newItem]);
    setNewName('');
    setNewPrice('');
    setAddError('');
    setIsAddingCustom(false);
    showToast(`Added "${trimmed}" comparison`);
  };

  return (
    <section
      aria-label="What Else Could You Buy"
      className={`rounded-2xl border ${theme.border} ${theme.card} p-5 sm:p-6 space-y-5`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-semibold tracking-tight">What Else Could This Buy?</h2>
            <span
              className={`px-2 py-0.5 text-[11px] font-medium rounded-full border ${theme.border} ${theme.textSubtle}`}
            >
              Illustrative Estimates
            </span>
          </div>
          <p className={`text-xs sm:text-sm ${theme.textMuted} mt-0.5`}>
            Your {selectedHorizon}-year projected spend of{' '}
            <span className="font-semibold text-emerald-500 tabular-nums">
              {formatCurrency(projectedTotal, currency)}
            </span>{' '}
            translated into tangible equivalents. Click any price to customize.
          </p>
        </div>

        <button
          onClick={() => {
            setIsAddingCustom((prev) => !prev);
            setAddError('');
          }}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border ${theme.border} ${theme.cardElevated} hover:opacity-90 text-xs font-medium self-start sm:self-auto transition-colors`}
        >
          <Plus className="w-3.5 h-3.5 text-emerald-500" />
          <span>Add Custom Item</span>
        </button>
      </div>

      {/* Inline Custom Item Form */}
      {isAddingCustom && (
        <form
          onSubmit={handleAddComparison}
          className={`p-4 rounded-xl border ${theme.border} ${theme.cardElevated} flex flex-col sm:flex-row items-stretch sm:items-end gap-3`}
        >
          <div className="flex-1">
            <label className={`block text-xs font-medium ${theme.textMuted} mb-1`}>
              Purchase or Experience Name
            </label>
            <input
              type="text"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="e.g., Weekend Spa Retreat"
              className={`w-full px-3 py-1.5 rounded-lg border ${theme.border} ${theme.inputBg} text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/40`}
            />
          </div>
          <div className="sm:w-44">
            <label className={`block text-xs font-medium ${theme.textMuted} mb-1`}>
              Est. Price ({currency})
            </label>
            <input
              type="number"
              step="any"
              min="0.01"
              value={newPrice}
              onChange={(e) => setNewPrice(e.target.value)}
              placeholder="600"
              className={`w-full px-3 py-1.5 rounded-lg border ${theme.border} ${theme.inputBg} text-sm tabular-nums focus:outline-none focus:ring-2 focus:ring-emerald-500/40`}
            />
          </div>
          <div className="flex items-center gap-2">
            <button
              type="submit"
              className="px-3.5 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-zinc-950 font-semibold text-sm transition-colors"
            >
              Add
            </button>
            <button
              type="button"
              onClick={() => setIsAddingCustom(false)}
              className={`px-3 py-1.5 rounded-lg border ${theme.border} text-sm ${theme.textMuted}`}
            >
              Cancel
            </button>
          </div>
          {addError && <p className="text-xs text-rose-500 sm:col-span-3">{addError}</p>}
        </form>
      )}

      {/* Comparison Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
        {comparisons.map((item) => {
          const ratio = item.price > 0 ? projectedTotal / item.price : 0;
          const progressPct = Math.min(100, ratio * 100);
          const isEditing = editingId === item.id;

          return (
            <div
              key={item.id}
              className={`rounded-xl border ${theme.border} ${
                isDark ? 'bg-[#151519]' : 'bg-[#FAFAFA]'
              } p-4 flex flex-col justify-between gap-3 transition-colors`}
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-medium text-sm leading-snug">{item.name}</h3>
                {comparisons.length > 1 && (
                  <button
                    onClick={() =>
                      setComparisons((prev) => prev.filter((c) => c.id !== item.id))
                    }
                    aria-label={`Remove ${item.name}`}
                    className={`p-1 rounded ${theme.textSubtle} hover:text-rose-500 transition-colors`}
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-2xl font-bold tracking-tight text-emerald-500 tabular-nums">
                    {ratio >= 10 ? ratio.toFixed(1) : ratio.toFixed(2)}×
                  </span>
                  <span className={`text-xs ${theme.textMuted} tabular-nums`}>
                    {ratio >= 1
                      ? `~${ratio.toFixed(1)} ${ratio >= 1.95 ? item.unitPlural : item.unitSingular}`
                      : `${Math.round(ratio * 100)}% funded`}
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="w-full h-1.5 rounded-full bg-zinc-500/15 mt-2 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-emerald-500 transition-all duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>

              {/* Editable Illustrative Price */}
              <div className={`pt-2.5 border-t ${theme.borderSubtle} flex items-center justify-between text-xs`}>
                <span className={theme.textSubtle}>Est. price:</span>
                {isEditing ? (
                  <div className="flex items-center gap-1">
                    <input
                      type="number"
                      step="any"
                      min="0.01"
                      autoFocus
                      value={editPriceValue}
                      onChange={(e) => setEditPriceValue(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') handleSaveEditPrice(item.id);
                        if (e.key === 'Escape') setEditingId(null);
                      }}
                      className={`w-20 px-1.5 py-0.5 rounded border ${theme.border} ${theme.inputBg} text-right tabular-nums text-xs`}
                    />
                    <button
                      onClick={() => handleSaveEditPrice(item.id)}
                      className="p-0.5 text-emerald-500 hover:opacity-80"
                    >
                      <Check className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => handleStartEditPrice(item)}
                    title="Click to edit illustrative price"
                    className={`inline-flex items-center gap-1 font-medium ${theme.textMuted} hover:text-emerald-500 tabular-nums transition-colors`}
                  >
                    <span>{formatCurrency(item.price, currency, { decimals: 0 })}</span>
                    <Edit3 className="w-3 h-3 opacity-60" />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <p className={`text-[11px] ${theme.textSubtle}`}>
        Note: Item prices shown above are illustrative estimates for comparison only and do not reflect guaranteed retail prices.
      </p>
    </section>
  );
}

// ============================================================================
// SUB-COMPONENT: ADD / EDIT EXPENSE MODAL
// ============================================================================

function ExpenseModal({ isOpen, onClose, onSave, initialData, currency, theme, isDark }) {
  const [name, setName] = useState(initialData?.name || '');
  const [amount, setAmount] = useState(initialData ? String(initialData.amount) : '');
  const [frequency, setFrequency] = useState(initialData?.frequency || 'monthly');
  const [occurrencesPerWeek, setOccurrencesPerWeek] = useState(
    initialData?.occurrencesPerWeek ? String(initialData.occurrencesPerWeek) : '3'
  );
  const [category, setCategory] = useState(initialData?.category || 'Food & Drinks');
  const [errors, setErrors] = useState({});

  if (!isOpen) return null;

  // Live preview calculation inside modal
  const parsedAmount = parseFloat(amount);
  const parsedOcc = parseFloat(occurrencesPerWeek);
  const previewMetrics =
    !isNaN(parsedAmount) && parsedAmount > 0
      ? calculateExpenseMetrics({
          amount: parsedAmount,
          frequency,
          occurrencesPerWeek: !isNaN(parsedOcc) && parsedOcc > 0 ? parsedOcc : 1,
        })
      : null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};

    if (!name.trim()) {
      nextErrors.name = 'Expense name is required.';
    }
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      nextErrors.amount = 'Enter an amount greater than 0.';
    }
    if (!frequency) {
      nextErrors.frequency = 'Please select a frequency.';
    }
    if (frequency === 'multiple_weekly' && (isNaN(parsedOcc) || parsedOcc <= 0 || parsedOcc > 50)) {
      nextErrors.occurrencesPerWeek = 'Enter how many times per week (e.g. 2 to 7).';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    onSave({
      name: name.trim(),
      amount: parsedAmount,
      frequency,
      occurrencesPerWeek: frequency === 'multiple_weekly' ? parsedOcc : 1,
      category,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="expense-modal-title"
    >
      <div
        className={`w-full max-w-md rounded-2xl border ${theme.border} ${theme.card} p-6 shadow-2xl space-y-5`}
      >
        <div className="flex items-center justify-between">
          <h2 id="expense-modal-title" className="text-lg font-semibold tracking-tight">
            {initialData ? 'Edit Recurring Expense' : 'Add Recurring Expense'}
          </h2>
          <button
            onClick={onClose}
            aria-label="Close modal"
            className={`p-1.5 rounded-lg ${theme.textMuted} hover:${theme.text}`}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          {/* Expense Name */}
          <div>
            <label htmlFor="exp-name" className={`block text-xs font-medium ${theme.textMuted} mb-1.5`}>
              Expense Name
            </label>
            <input
              id="exp-name"
              type="text"
              autoFocus
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
              }}
              placeholder="e.g., Iced Latte, Music Streaming, Gym"
              className={`w-full px-3.5 py-2 rounded-xl border ${
                errors.name ? 'border-rose-500' : theme.border
              } ${theme.inputBg} text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/40`}
            />
            {errors.name && <p className="text-xs text-rose-500 mt-1">{errors.name}</p>}
          </div>

          {/* Amount & Category Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label htmlFor="exp-amount" className={`block text-xs font-medium ${theme.textMuted} mb-1.5`}>
                Cost per Occurrence ({currency})
              </label>
              <input
                id="exp-amount"
                type="number"
                step="any"
                min="0.01"
                value={amount}
                onChange={(e) => {
                  setAmount(e.target.value);
                  if (errors.amount) setErrors((prev) => ({ ...prev, amount: undefined }));
                }}
                placeholder="6.00"
                className={`w-full px-3.5 py-2 rounded-xl border ${
                  errors.amount ? 'border-rose-500' : theme.border
                } ${theme.inputBg} text-sm tabular-nums focus:outline-none focus:ring-2 focus:ring-emerald-500/40`}
              />
              {errors.amount && <p className="text-xs text-rose-500 mt-1">{errors.amount}</p>}
            </div>

            <div>
              <label htmlFor="exp-category" className={`block text-xs font-medium ${theme.textMuted} mb-1.5`}>
                Category
              </label>
              <select
                id="exp-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className={`w-full px-3 py-2 rounded-xl border ${theme.border} ${theme.inputBg} text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/40`}
              >
                {CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.id}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Frequency */}
          <div>
            <label htmlFor="exp-frequency" className={`block text-xs font-medium ${theme.textMuted} mb-1.5`}>
              Frequency
            </label>
            <select
              id="exp-frequency"
              value={frequency}
              onChange={(e) => {
                setFrequency(e.target.value);
                if (errors.frequency) setErrors((prev) => ({ ...prev, frequency: undefined }));
              }}
              className={`w-full px-3.5 py-2 rounded-xl border ${theme.border} ${theme.inputBg} text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/40`}
            >
              {FREQUENCIES.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.label}
                </option>
              ))}
            </select>
            {errors.frequency && <p className="text-xs text-rose-500 mt-1">{errors.frequency}</p>}
          </div>

          {/* Conditional: Times per week */}
          {frequency === 'multiple_weekly' && (
            <div>
              <label htmlFor="exp-occ" className={`block text-xs font-medium ${theme.textMuted} mb-1.5`}>
                How many times per week?
              </label>
              <input
                id="exp-occ"
                type="number"
                step="any"
                min="0.5"
                max="50"
                value={occurrencesPerWeek}
                onChange={(e) => {
                  setOccurrencesPerWeek(e.target.value);
                  if (errors.occurrencesPerWeek) {
                    setErrors((prev) => ({ ...prev, occurrencesPerWeek: undefined }));
                  }
                }}
                placeholder="4"
                className={`w-full px-3.5 py-2 rounded-xl border ${
                  errors.occurrencesPerWeek ? 'border-rose-500' : theme.border
                } ${theme.inputBg} text-sm tabular-nums focus:outline-none focus:ring-2 focus:ring-emerald-500/40`}
              />
              {errors.occurrencesPerWeek && (
                <p className="text-xs text-rose-500 mt-1">{errors.occurrencesPerWeek}</p>
              )}
            </div>
          )}

          {/* Live Impact Preview Box */}
          {previewMetrics && (
            <div
              className={`rounded-xl border ${theme.border} ${
                isDark ? 'bg-[#16161A]' : 'bg-[#F4F4F5]'
              } p-3.5 flex items-center justify-between text-xs tabular-nums`}
            >
              <div>
                <span className={theme.textSubtle}>Monthly equiv:</span>
                <p className="font-semibold text-sm mt-0.5">
                  {formatCurrency(previewMetrics.monthly, currency)}
                </p>
              </div>
              <div className="text-right">
                <span className={theme.textSubtle}>10-Year cumulative:</span>
                <p className="font-semibold text-sm text-emerald-500 mt-0.5">
                  {formatCurrency(previewMetrics.forYears(10), currency)}
                </p>
              </div>
            </div>
          )}

          {/* Modal Actions */}
          <div className="pt-2 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className={`px-4 py-2 rounded-xl border ${theme.border} text-sm font-medium ${theme.textMuted} hover:${theme.text} transition-colors`}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-zinc-950 font-semibold text-sm transition-colors"
            >
              {initialData ? 'Save Changes' : 'Add Expense'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ============================================================================
// SUB-COMPONENT: SETTINGS & PRIVACY DATA MODAL
// ============================================================================

function SettingsModal({
  isOpen,
  onClose,
  settings,
  setSettings,
  setSelectedHorizon,
  expenses,
  setExpenses,
  comparisons,
  setComparisons,
  onClearAll,
  onLoadSamples,
  theme,
  showToast,
}) {
  const [confirmClear, setConfirmClear] = useState(false);
  const [importError, setImportError] = useState('');
  const fileInputRef = useRef(null);

  if (!isOpen) return null;

  const handleExportJSON = () => {
    const payload = {
      app: 'CostLens',
      version: 1,
      exportedAt: new Date().toISOString(),
      settings,
      expenses,
      comparisons,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `costlens-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast('Exported CostLens JSON backup');
  };

  const handleImportJSON = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImportError('');

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target?.result);
        if (!parsed || !Array.isArray(parsed.expenses)) {
          setImportError('Invalid backup file: missing expenses array.');
          return;
        }
        const sanitizedExpenses = parsed.expenses.filter(
          (item) => item && typeof item.name === 'string' && Number(item.amount) > 0
        );
        setExpenses(sanitizedExpenses);
        if (Array.isArray(parsed.comparisons) && parsed.comparisons.length > 0) {
          setComparisons(parsed.comparisons);
        }
        if (parsed.settings && typeof parsed.settings === 'object') {
          setSettings((prev) => ({ ...prev, ...parsed.settings }));
          if (parsed.settings.defaultHorizon) {
            setSelectedHorizon(parsed.settings.defaultHorizon);
          }
        }
        showToast(`Imported ${sanitizedExpenses.length} expenses`);
        onClose();
      } catch {
        setImportError('Could not parse JSON file. Please select a valid CostLens backup.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-modal-title"
    >
      <div
        className={`w-full max-w-lg rounded-2xl border ${theme.border} ${theme.card} p-6 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto`}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-emerald-500" />
            <h2 id="settings-modal-title" className="text-lg font-semibold tracking-tight">
              Preferences & Local Data
            </h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close settings"
            className={`p-1.5 rounded-lg ${theme.textMuted} hover:${theme.text}`}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Appearance & Formatting */}
        <div className="space-y-4">
          {/* Theme */}
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium">Appearance</p>
              <p className={`text-xs ${theme.textSubtle}`}>Switch between dark and light surfaces</p>
            </div>
            <div className={`inline-flex p-1 rounded-xl border ${theme.border} ${theme.cardElevated}`}>
              <button
                onClick={() => setSettings((prev) => ({ ...prev, theme: 'dark' }))}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  settings.theme === 'dark'
                    ? 'bg-emerald-500 text-zinc-950 font-semibold'
                    : theme.textMuted
                }`}
              >
                <Moon className="w-3.5 h-3.5" />
                Dark
              </button>
              <button
                onClick={() => setSettings((prev) => ({ ...prev, theme: 'light' }))}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  settings.theme === 'light'
                    ? 'bg-emerald-500 text-zinc-950 font-semibold'
                    : theme.textMuted
                }`}
              >
                <Sun className="w-3.5 h-3.5" />
                Light
              </button>
            </div>
          </div>

          {/* Currency */}
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium">Display Currency</p>
              <p className={`text-xs ${theme.textSubtle}`}>Updates formatting across all charts & totals</p>
            </div>
            <select
              value={settings.currency}
              onChange={(e) => setSettings((prev) => ({ ...prev, currency: e.target.value }))}
              className={`px-3 py-2 rounded-xl border ${theme.border} ${theme.inputBg} text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500/40`}
            >
              {CURRENCIES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          {/* Default Time Horizon */}
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium">Default Time Horizon</p>
              <p className={`text-xs ${theme.textSubtle}`}>Initial projection period on launch</p>
            </div>
            <select
              value={settings.defaultHorizon}
              onChange={(e) => {
                const years = Number(e.target.value);
                setSettings((prev) => ({ ...prev, defaultHorizon: years }));
                setSelectedHorizon(years);
              }}
              className={`px-3 py-2 rounded-xl border ${theme.border} ${theme.inputBg} text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500/40`}
            >
              {HORIZONS.map((h) => (
                <option key={h.years} value={h.years}>
                  {h.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Local-First Data Management */}
        <div className={`pt-5 border-t ${theme.border} space-y-3`}>
          <div>
            <p className="text-sm font-medium">Local Backup & Portability</p>
            <p className={`text-xs ${theme.textSubtle}`}>
              Export or restore your habits as a portable JSON file.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              onClick={handleExportJSON}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border ${theme.border} ${theme.cardElevated} hover:opacity-90 text-xs sm:text-sm font-medium transition-colors`}
            >
              <Download className="w-4 h-4 text-emerald-500" />
              Export JSON
            </button>

            <button
              onClick={() => fileInputRef.current?.click()}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border ${theme.border} ${theme.cardElevated} hover:opacity-90 text-xs sm:text-sm font-medium transition-colors`}
            >
              <Upload className="w-4 h-4 text-blue-500" />
              Import JSON
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json,application/json"
              onChange={handleImportJSON}
              className="hidden"
            />

            <button
              onClick={() => {
                onLoadSamples();
                onClose();
              }}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border ${theme.border} ${theme.cardElevated} hover:opacity-90 text-xs sm:text-sm font-medium transition-colors`}
            >
              <RotateCcw className="w-4 h-4 text-amber-500" />
              Restore Sample Data
            </button>
          </div>

          {importError && <p className="text-xs text-rose-500">{importError}</p>}
        </div>

        {/* Danger Zone: Clear All Data */}
        <div className={`pt-5 border-t ${theme.border}`}>
          {!confirmClear ? (
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-rose-500">Clear All Saved Data</p>
                <p className={`text-xs ${theme.textSubtle}`}>
                  Permanently remove all recurring expenses from this browser.
                </p>
              </div>
              <button
                onClick={() => setConfirmClear(true)}
                className="px-3.5 py-2 rounded-xl border border-rose-500/30 bg-rose-500/10 hover:bg-rose-500/20 text-rose-500 text-xs sm:text-sm font-medium transition-colors"
              >
                Clear Data
              </button>
            </div>
          ) : (
            <div className="p-3.5 rounded-xl border border-rose-500/40 bg-rose-500/10 space-y-3">
              <div className="flex items-start gap-2 text-xs text-rose-400">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>
                  Are you sure? This will delete all {expenses.length} saved recurring expenses from browser storage.
                </span>
              </div>
              <div className="flex items-center justify-end gap-2">
                <button
                  onClick={() => setConfirmClear(false)}
                  className={`px-3 py-1.5 rounded-lg border ${theme.border} ${theme.card} text-xs font-medium`}
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    onClearAll();
                    setConfirmClear(false);
                    onClose();
                  }}
                  className="px-3 py-1.5 rounded-lg bg-rose-500 hover:bg-rose-600 text-white text-xs font-semibold"
                >
                  Yes, Delete Everything
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
