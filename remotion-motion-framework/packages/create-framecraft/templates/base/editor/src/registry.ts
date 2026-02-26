import React from 'react'
import { InjectTheme } from '@framecraft/core'
import { brandTokens } from '@brand/tokens'

import { TitleScene } from '@compositions/TitleScene'
import { FlickerText } from '@compositions/FlickerText'
import { LetterRevealText } from '@compositions/LetterRevealText'
import { FarmFlickerText } from '@compositions/FarmFlickerText'
import { GreenhouseReveal } from '@compositions/GreenhouseReveal'
import { DataPulseText } from '@compositions/DataPulseText'
import { ActivityCloseup } from '@compositions/ActivityCloseup'
import { CriticalAlertCloseup } from '@compositions/CriticalAlertCloseup'
import { SmartWalletCloseup } from '@compositions/SmartWalletCloseup'
import { RevenueChartCloseup } from '@compositions/RevenueChartCloseup'
import { CreditCardCloseup } from '@compositions/CreditCardCloseup'
import { StatCardsCloseup } from '@compositions/StatCardsCloseup'
import { GreenhouseDashboard } from '@screens/GreenhouseDashboard'
import { MonetraDashboard } from '@screens/MonetraDashboard'
import { MonetraSequence } from '@sequences/MonetraSequence'
import { ExampleSequence } from '@sequences/ExampleSequence'
import { MonetraSequence as FinanceSequence } from '@sequences/FinanceSequence'
import { Finance } from '@sequences/Finance'
import { FinanceV2 } from '@sequences/FinanceV2'
import { TextShowcase } from '@compositions/TextShowcase'
import { TransitionShowcase } from '@compositions/TransitionShowcase'
import { EffectShowcase } from '@compositions/EffectShowcase'
import { SaasProductHero } from '@compositions/SaasProductHero'
import { FeatureAnnouncement } from '@compositions/FeatureAnnouncement'
import { BeforeAfter } from '@compositions/BeforeAfter'
import { MetricHighlight } from '@compositions/MetricHighlight'

import type { CompositionRegistry } from './types'

const themed = (
  C: React.ComponentType<any>,
): React.FC<Record<string, unknown>> => {
  const ThemedComponent: React.FC<Record<string, unknown>> = (props) =>
    React.createElement(
      InjectTheme,
      { vars: brandTokens, children: React.createElement(C, props) },
    )
  return ThemedComponent
}

export const compositionRegistry: CompositionRegistry = {
  TitleScene: {
    id: 'TitleScene',
    component: themed(TitleScene),
    defaultDuration: 90,
    displayName: 'Title Scene',
    category: 'text-effect',
    color: '#a78bfa',
  },
  FlickerText: {
    id: 'FlickerText',
    component: themed(FlickerText),
    defaultDuration: 150,
    displayName: 'Flicker Text',
    category: 'text-effect',
    color: '#818cf8',
  },
  LetterRevealText: {
    id: 'LetterRevealText',
    component: themed(LetterRevealText),
    defaultDuration: 150,
    displayName: 'Letter Reveal',
    category: 'text-effect',
    color: '#a78bfa',
  },
  FarmFlickerText: {
    id: 'FarmFlickerText',
    component: themed(FarmFlickerText),
    defaultDuration: 150,
    displayName: 'Farm Flicker',
    category: 'text-effect',
    color: '#818cf8',
  },
  GreenhouseReveal: {
    id: 'GreenhouseReveal',
    component: themed(GreenhouseReveal),
    defaultDuration: 150,
    displayName: 'Greenhouse Reveal',
    category: 'text-effect',
    color: '#a78bfa',
  },
  DataPulseText: {
    id: 'DataPulseText',
    component: themed(DataPulseText),
    defaultDuration: 150,
    displayName: 'Data Pulse',
    category: 'text-effect',
    color: '#818cf8',
  },
  GreenhouseDashboard: {
    id: 'GreenhouseDashboard',
    component: themed(GreenhouseDashboard),
    defaultDuration: 300,
    displayName: 'Greenhouse Dashboard',
    category: 'dashboard',
    color: '#22c55e',
  },
  MonetraDashboard: {
    id: 'MonetraDashboard',
    component: themed(MonetraDashboard),
    defaultDuration: 300,
    displayName: 'Monetra Dashboard',
    category: 'dashboard',
    color: '#4ade80',
  },
  CriticalAlertCloseup: {
    id: 'CriticalAlertCloseup',
    component: themed(CriticalAlertCloseup),
    defaultDuration: 180,
    displayName: 'Critical Alert',
    category: 'closeup',
    color: '#38bdf8',
  },
  ActivityCloseup: {
    id: 'ActivityCloseup',
    component: themed(ActivityCloseup),
    defaultDuration: 180,
    displayName: 'Activity Closeup',
    category: 'closeup',
    color: '#7dd3fc',
  },
  SmartWalletCloseup: {
    id: 'SmartWalletCloseup',
    component: themed(SmartWalletCloseup),
    defaultDuration: 240,
    displayName: 'Smart Wallet',
    category: 'closeup',
    color: '#38bdf8',
  },
  RevenueChartCloseup: {
    id: 'RevenueChartCloseup',
    component: themed(RevenueChartCloseup),
    defaultDuration: 240,
    displayName: 'Revenue Chart',
    category: 'closeup',
    color: '#7dd3fc',
  },
  CreditCardCloseup: {
    id: 'CreditCardCloseup',
    component: themed(CreditCardCloseup),
    defaultDuration: 240,
    displayName: 'Credit Card',
    category: 'closeup',
    color: '#38bdf8',
  },
  StatCardsCloseup: {
    id: 'StatCardsCloseup',
    component: themed(StatCardsCloseup),
    defaultDuration: 240,
    displayName: 'Stat Cards',
    category: 'closeup',
    color: '#7dd3fc',
  },
  MonetraSequence: {
    id: 'MonetraSequence',
    component: themed(MonetraSequence),
    defaultDuration: 600,
    displayName: 'Monetra Sequence',
    category: 'sequence',
    color: '#fb923c',
  },
  ExampleSequence: {
    id: 'ExampleSequence',
    component: themed(ExampleSequence),
    defaultDuration: 90,
    displayName: 'Example Sequence',
    category: 'sequence',
    color: '#fdba74',
  },
  FinanceSequence: {
    id: 'FinanceSequence',
    component: themed(FinanceSequence),
    defaultDuration: 600,
    displayName: 'Finance Sequence',
    category: 'sequence',
    color: '#f97316',
  },
  Finance: {
    id: 'Finance',
    component: themed(Finance),
    defaultDuration: 1087,
    displayName: 'Finance (Full)',
    category: 'sequence',
    color: '#ea580c',
  },
  FinanceV2: {
    id: 'FinanceV2',
    component: themed(FinanceV2),
    defaultDuration: 900,
    displayName: 'Finance V2',
    category: 'sequence',
    color: '#f97316',
  },
  TextShowcase: {
    id: 'TextShowcase',
    component: themed(TextShowcase),
    defaultDuration: 240,
    displayName: 'Text & Components',
    category: 'showcase',
    color: '#06b6d4',
  },
  TransitionShowcase: {
    id: 'TransitionShowcase',
    component: themed(TransitionShowcase),
    defaultDuration: 180,
    displayName: 'Transitions',
    category: 'showcase',
    color: '#8b5cf6',
  },
  EffectShowcase: {
    id: 'EffectShowcase',
    component: themed(EffectShowcase),
    defaultDuration: 180,
    displayName: 'Effects',
    category: 'showcase',
    color: '#ec4899',
  },
  SaasProductHero: {
    id: 'SaasProductHero',
    component: themed(SaasProductHero),
    defaultDuration: 300,
    displayName: 'SaaS Product Hero',
    category: 'template',
    color: '#f43f5e',
  },
  FeatureAnnouncement: {
    id: 'FeatureAnnouncement',
    component: themed(FeatureAnnouncement),
    defaultDuration: 300,
    displayName: 'Feature Announcement',
    category: 'template',
    color: '#e11d48',
  },
  BeforeAfter: {
    id: 'BeforeAfter',
    component: themed(BeforeAfter),
    defaultDuration: 270,
    displayName: 'Before / After',
    category: 'template',
    color: '#be123c',
  },
  MetricHighlight: {
    id: 'MetricHighlight',
    component: themed(MetricHighlight),
    defaultDuration: 300,
    displayName: 'Metric Highlight',
    category: 'template',
    color: '#f43f5e',
  },
}

export const registryEntries = Object.values(compositionRegistry)

export const categorizedEntries = {
  template: registryEntries.filter((e) => e.category === 'template'),
  showcase: registryEntries.filter((e) => e.category === 'showcase'),
  'text-effect': registryEntries.filter((e) => e.category === 'text-effect'),
  dashboard: registryEntries.filter((e) => e.category === 'dashboard'),
  closeup: registryEntries.filter((e) => e.category === 'closeup'),
  sequence: registryEntries.filter((e) => e.category === 'sequence'),
}

export const categoryLabels: Record<string, string> = {
  template: 'Templates',
  showcase: 'Showcases',
  'text-effect': 'Text Effects',
  dashboard: 'Dashboards',
  closeup: 'Closeups',
  sequence: 'Sequences',
}
