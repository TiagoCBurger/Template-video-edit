import React from 'react';
import { Composition } from 'remotion';
import { InjectTheme } from '@framecraft/core';
import { brandTokens } from './brand/tokens';
import { formats, defaultFormat } from './brand/formats';

// Sequences and their components
import { IntroSequence, TitleScene, FlickerText, LetterRevealText } from './sequences/IntroSequence';
import { GreenhouseSequence, GreenhouseReveal, FarmFlickerText, ActivityCloseup } from './sequences/GreenhouseSequence';
import {
  MonetraSequence,
  RevenueChartCloseup,
  StatCardsCloseup,
  CreditCardCloseup,
  SmartWalletCloseup,
  CriticalAlertCloseup,
  DataPulseText
} from './sequences/MonetraSequence';

// Screens
import { GreenhouseDashboard } from './screens/GreenhouseDashboard';
import { MonetraDashboard } from './screens/MonetraDashboard';

const format = formats[defaultFormat];

const ThemedIntroSequence: React.FC = () => (
  <InjectTheme vars={brandTokens}>
    <IntroSequence />
  </InjectTheme>
);

const ThemedGreenhouseSequence: React.FC = () => (
  <InjectTheme vars={brandTokens}>
    <GreenhouseSequence />
  </InjectTheme>
);

const ThemedTitleScene: React.FC = () => (
  <InjectTheme vars={brandTokens}>
    <TitleScene />
  </InjectTheme>
);

const ThemedGreenhouseDashboard: React.FC = () => (
  <InjectTheme vars={brandTokens}>
    <GreenhouseDashboard />
  </InjectTheme>
);

const ThemedCriticalAlertCloseup: React.FC = () => (
  <InjectTheme vars={brandTokens}>
    <CriticalAlertCloseup />
  </InjectTheme>
);

const ThemedActivityCloseup: React.FC = () => (
  <InjectTheme vars={brandTokens}>
    <ActivityCloseup />
  </InjectTheme>
);

const ThemedFlickerText: React.FC = () => (
  <InjectTheme vars={brandTokens}>
    <FlickerText />
  </InjectTheme>
);

const ThemedLetterRevealText: React.FC = () => (
  <InjectTheme vars={brandTokens}>
    <LetterRevealText />
  </InjectTheme>
);

const ThemedFarmFlickerText: React.FC = () => (
  <InjectTheme vars={brandTokens}>
    <FarmFlickerText />
  </InjectTheme>
);

const ThemedGreenhouseReveal: React.FC = () => (
  <InjectTheme vars={brandTokens}>
    <GreenhouseReveal />
  </InjectTheme>
);

const ThemedDataPulseText: React.FC = () => (
  <InjectTheme vars={brandTokens}>
    <DataPulseText />
  </InjectTheme>
);

const ThemedMonetraDashboard: React.FC = () => (
  <InjectTheme vars={brandTokens}>
    <MonetraDashboard />
  </InjectTheme>
);

const ThemedMonetraSequence: React.FC = () => (
  <InjectTheme vars={brandTokens}>
    <MonetraSequence />
  </InjectTheme>
);

const ThemedSmartWalletCloseup: React.FC = () => (
  <InjectTheme vars={brandTokens}>
    <SmartWalletCloseup />
  </InjectTheme>
);

const ThemedRevenueChartCloseup: React.FC = () => (
  <InjectTheme vars={brandTokens}>
    <RevenueChartCloseup />
  </InjectTheme>
);

const ThemedCreditCardCloseup: React.FC = () => (
  <InjectTheme vars={brandTokens}>
    <CreditCardCloseup />
  </InjectTheme>
);

const ThemedStatCardsCloseup: React.FC = () => (
  <InjectTheme vars={brandTokens}>
    <StatCardsCloseup />
  </InjectTheme>
);

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Sequences */}
      <Composition
        id="IntroSequence"
        component={ThemedIntroSequence}
        durationInFrames={210}
        fps={format.fps}
        width={format.width}
        height={format.height}
      />
      <Composition
        id="GreenhouseSequence"
        component={ThemedGreenhouseSequence}
        durationInFrames={210}
        fps={format.fps}
        width={format.width}
        height={format.height}
      />
      <Composition
        id="MonetraSequence"
        component={ThemedMonetraSequence}
        durationInFrames={600}
        fps={format.fps}
        width={format.width}
        height={format.height}
      />

      {/* Screens */}
      <Composition
        id="GreenhouseDashboard"
        component={ThemedGreenhouseDashboard}
        durationInFrames={300}
        fps={format.fps}
        width={format.width}
        height={format.height}
      />
      <Composition
        id="MonetraDashboard"
        component={ThemedMonetraDashboard}
        durationInFrames={300}
        fps={format.fps}
        width={format.width}
        height={format.height}
      />

      {/* Intro Components */}
      <Composition
        id="TitleScene"
        component={ThemedTitleScene}
        durationInFrames={150}
        fps={format.fps}
        width={format.width}
        height={format.height}
      />
      <Composition
        id="FlickerText"
        component={ThemedFlickerText}
        durationInFrames={60}
        fps={format.fps}
        width={format.width}
        height={format.height}
      />
      <Composition
        id="LetterRevealText"
        component={ThemedLetterRevealText}
        durationInFrames={60}
        fps={format.fps}
        width={format.width}
        height={format.height}
      />

      {/* Greenhouse Components */}
      <Composition
        id="GreenhouseReveal"
        component={ThemedGreenhouseReveal}
        durationInFrames={90}
        fps={format.fps}
        width={format.width}
        height={format.height}
      />
      <Composition
        id="FarmFlickerText"
        component={ThemedFarmFlickerText}
        durationInFrames={60}
        fps={format.fps}
        width={format.width}
        height={format.height}
      />
      <Composition
        id="ActivityCloseup"
        component={ThemedActivityCloseup}
        durationInFrames={60}
        fps={format.fps}
        width={format.width}
        height={format.height}
      />

      {/* Monetra Components */}
      <Composition
        id="RevenueChartCloseup"
        component={ThemedRevenueChartCloseup}
        durationInFrames={100}
        fps={format.fps}
        width={format.width}
        height={format.height}
      />
      <Composition
        id="StatCardsCloseup"
        component={ThemedStatCardsCloseup}
        durationInFrames={100}
        fps={format.fps}
        width={format.width}
        height={format.height}
      />
      <Composition
        id="CreditCardCloseup"
        component={ThemedCreditCardCloseup}
        durationInFrames={100}
        fps={format.fps}
        width={format.width}
        height={format.height}
      />
      <Composition
        id="SmartWalletCloseup"
        component={ThemedSmartWalletCloseup}
        durationInFrames={100}
        fps={format.fps}
        width={format.width}
        height={format.height}
      />
      <Composition
        id="CriticalAlertCloseup"
        component={ThemedCriticalAlertCloseup}
        durationInFrames={100}
        fps={format.fps}
        width={format.width}
        height={format.height}
      />
      <Composition
        id="DataPulseText"
        component={ThemedDataPulseText}
        durationInFrames={100}
        fps={format.fps}
        width={format.width}
        height={format.height}
      />
    </>
  );
};
