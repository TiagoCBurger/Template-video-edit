/* ── Subcomponent data types ─────────────────────────────── */

export interface NavItemData {
  icon: string
  active?: boolean
}

export interface StatCardData {
  icon: string
  label: string
  value: string
  change: string
  positive: boolean
}

export interface WalletDistSegment {
  label: string
  percent: number
}

export interface WalletData {
  title: string
  subtitle: string
  balance: number
  balanceDecimal: string
  currency: string
  totalLabel: string
  distribution: WalletDistSegment[]
}

export interface BarData {
  label: string
  /** 0-1 fraction of max height */
  height: number
  highlighted?: boolean
  value?: string
}

export interface ChartData {
  title: string
  totalValue: string
  bars: BarData[]
}

export interface CreditCardInfo {
  last4a: string
  last4b: string
  holderName: string
  expires: string
  network: string
}

export interface QuickAction {
  icon: string
  label: string
}

export interface ContactData {
  name: string
  image?: string
  isYou?: boolean
}

export interface TransactionData {
  icon: string
  label: string
  date: string
  amount: string
  positive: boolean
}

/* ── Full dashboard data ────────────────────────────────── */

export interface MonetraDashboardData {
  brandName: string
  /** Header avatar image (staticFile path or URL) */
  avatarUrl?: string
  navItems: NavItemData[]
  navTabs: string[]
  greeting: string
  greetingSubtitle: string
  searchPlaceholder: string
  wallet: WalletData
  stats: StatCardData[]
  chart: ChartData
  creditCard: CreditCardInfo
  contacts: ContactData[]
  quickActions: QuickAction[]
  transactions: TransactionData[]
}

/* ── Wireframe defaults ─────────────────────────────────── */

export const DEFAULT_MONETRA_DATA: MonetraDashboardData = {
  brandName: 'Vesper Finance',
  avatarUrl: 'avatar-header.jpg',
  navItems: [
    { icon: 'dashboard', active: true },
    { icon: 'insert_chart' },
    { icon: 'account_balance_wallet' },
    { icon: 'credit_card' },
    { icon: 'pie_chart' },
  ],
  navTabs: ['Dashboard', 'Analytics', 'Transactions', 'Cards', 'Portfolio'],
  greeting: 'Good morning, Oripio',
  greetingSubtitle: "Here's what's happening with your portfolio today.",
  searchPlaceholder: 'Search assets, transactions...',
  wallet: {
    title: 'Smart Wallet',
    subtitle: 'High yield savings vault',
    balance: 19820,
    balanceDecimal: '.00',
    currency: 'USD',
    totalLabel: 'Total Asset Value',
    distribution: [
      { label: 'Fiat (45%)', percent: 45 },
      { label: 'Crypto (35%)', percent: 35 },
      { label: 'Stocks (20%)', percent: 20 },
    ],
  },
  stats: [
    { icon: 'account_balance', label: 'Total Balance', value: '$7,000.75', change: '+34.5%', positive: true },
    { icon: 'savings', label: 'Total Savings', value: '$5,300.50', change: '+12.01%', positive: true },
    { icon: 'monetization_on', label: 'Total Income', value: '$28,750.75', change: '+7.76%', positive: true },
    { icon: 'shopping_cart', label: 'Total Expenses', value: '$21,450.00', change: '-8.12%', positive: false },
  ],
  chart: {
    title: 'Cash Flow Analytics',
    totalValue: '$342,323.44',
    bars: [
      { label: 'Jan', height: 0.30 },
      { label: 'Feb', height: 0.45 },
      { label: 'Mar', height: 0.60 },
      { label: 'Apr', height: 0.40 },
      { label: 'May', height: 0.55 },
      { label: 'Jun', height: 0.65 },
      { label: 'Jul', height: 0.50 },
      { label: 'Aug', height: 0.80, highlighted: true, value: '$8,689.20' },
      { label: 'Sep', height: 0.45 },
      { label: 'Oct', height: 0.58 },
      { label: 'Nov', height: 0.45 },
      { label: 'Dec', height: 0.35 },
    ],
  },
  creditCard: {
    last4a: '3892',
    last4b: '7835',
    holderName: 'ROBART ESPERANZA',
    expires: '18/90',
    network: 'VISA',
  },
  contacts: [
    { name: 'Ana', image: 'avatar-ana.jpg' },
    { name: 'You', image: 'avatar-you.jpg', isYou: true },
    { name: 'Mike', image: 'avatar-mike.jpg' },
  ],
  quickActions: [
    { icon: 'south', label: 'Receive' },
    { icon: 'north', label: 'Send' },
    { icon: 'more_vert', label: 'More' },
  ],
  transactions: [
    { icon: 'shopping_bag', label: 'Apple Store', date: 'Today, 2:45 PM', amount: '-$124.00', positive: false },
    { icon: 'account_balance', label: 'Salary Deposit', date: 'Yesterday', amount: '+$4,200.00', positive: true },
    { icon: 'restaurant', label: 'Restaurant', date: 'Feb 16', amount: '-$68.50', positive: false },
  ],
}

/* ── Component props ────────────────────────────────────── */

export interface MonetraDashboardProps {
  isStatic?: boolean
  data?: Partial<MonetraDashboardData>
}
