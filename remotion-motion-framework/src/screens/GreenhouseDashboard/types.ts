/* ── Subcomponent data types ─────────────────────────────── */

export interface NavItemData {
  icon: string
  active?: boolean
}

export interface MetricCardData {
  icon: string
  label: string
  value: number
  unit: string
  desc: string
}

export interface AlertItemData {
  icon: string
  lbl: string
  desc: string
  ok: boolean
}

export interface HeroCardData {
  date: string
  value: number
  unit: string
  weatherIcon: string
  weatherDetail: string
  location: string
  /** URL or staticFile path for the hero image */
  image?: string
  imageLabel?: string
}

export interface ScheduleItemData {
  title: string
  time: string
  buttonLabel: string
}

export interface ActivityCardData {
  title: string
  subtitle: string
  days: string[]
  activeDay: string
  timeLabels: string[]
  scheduleItems: ScheduleItemData[]
}

export interface AlertCardData {
  title: string
  subtitle: string
  items: AlertItemData[]
}

/* ── Full dashboard data ────────────────────────────────── */

export interface DashboardData {
  /** Header title */
  title: string
  /** Search input placeholder */
  searchPlaceholder: string
  /** Avatar image URL (omit for no avatar) */
  avatarUrl?: string
  /** Sidebar logo icon name (Material Icons) */
  logoIcon: string
  /** Sidebar nav items */
  navItems: NavItemData[]
  /** Large hero/feature card (top-left) */
  heroCard: HeroCardData
  /** Metric cards row (below hero) */
  metrics: MetricCardData[]
  /** Alert/CTA card (top-right) */
  alertCard: AlertCardData
  /** Activity/timeline card (bottom-right) */
  activityCard: ActivityCardData
}

/* ── Wireframe defaults ─────────────────────────────────── */

export const DEFAULT_DASHBOARD_DATA: DashboardData = {
  title: 'Dashboard Title',
  searchPlaceholder: 'Search...',
  logoIcon: 'dashboard',
  navItems: [
    { icon: 'home', active: true },
    { icon: 'grid_view' },
    { icon: 'description' },
    { icon: 'smartphone' },
    { icon: 'pie_chart' },
    { icon: 'videocam' },
  ],
  heroCard: {
    date: 'Mon, 01 Jan',
    value: 0,
    unit: '°',
    weatherIcon: 'thermostat',
    weatherDetail: 'Detail text here',
    location: 'Location, Country',
  },
  metrics: [
    { icon: 'speed', label: 'Metric A', value: 0, unit: 'u', desc: 'Metric description.' },
    { icon: 'analytics', label: 'Metric B', value: 0, unit: 'u', desc: 'Metric description.' },
    { icon: 'trending_up', label: 'Metric C', value: 0, unit: 'u', desc: 'Metric description.' },
  ],
  alertCard: {
    title: 'Alert Card',
    subtitle: 'Alert description text.',
    items: [
      { icon: 'check_circle', lbl: 'Status A', desc: 'Status description.', ok: true },
      { icon: 'check_circle', lbl: 'Status B', desc: 'Status description.', ok: true },
      { icon: 'warning', lbl: 'Status C', desc: 'Status description.', ok: false },
    ],
  },
  activityCard: {
    title: 'Activity Overview',
    subtitle: 'Activity description text.',
    days: ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'],
    activeDay: 'THU',
    timeLabels: ['08:00', '09:00', '10:00', '11:00'],
    scheduleItems: [
      { title: 'Scheduled task', time: '09:00 - 10:00', buttonLabel: 'Schedule' },
      { title: 'Scheduled task', time: '10:00 - 11:00', buttonLabel: 'Schedule' },
    ],
  },
}

/* ── Component props ────────────────────────────────────── */

export interface GreenhouseDashboardProps {
  /** When true, renders all elements without entry animations (for closeup scenes) */
  isStatic?: boolean
  /** Dashboard content — merged with DEFAULT_DASHBOARD_DATA */
  data?: Partial<DashboardData>
}
