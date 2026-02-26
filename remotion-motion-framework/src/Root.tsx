import React from 'react';
import { Composition } from 'remotion';
import { InjectTheme } from '@framecraft/core';
import { brandTokens } from './brand/tokens';
import { formats, defaultFormat } from './brand/formats';
import { ExampleSequence } from './sequences/ExampleSequence';
import { TitleScene } from './compositions/TitleScene';
import { GreenhouseDashboard } from './screens/GreenhouseDashboard';
import { CriticalAlertCloseup } from './compositions/CriticalAlertCloseup';
import { ActivityCloseup } from './compositions/ActivityCloseup';
import { FlickerText } from './compositions/FlickerText';
import { LetterRevealText } from './compositions/LetterRevealText';
import { FarmFlickerText } from './compositions/FarmFlickerText';
import { GreenhouseReveal } from './compositions/GreenhouseReveal';
import { DataPulseText } from './compositions/DataPulseText';
import { MonetraDashboard } from './screens/MonetraDashboard';
import { MonetraSequence } from './sequences/MonetraSequence';
import { SmartWalletCloseup } from './compositions/SmartWalletCloseup';
import { RevenueChartCloseup } from './compositions/RevenueChartCloseup';
import { CreditCardCloseup } from './compositions/CreditCardCloseup';
import { StatCardsCloseup } from './compositions/StatCardsCloseup';

const format = formats[defaultFormat];

const ThemedExampleSequence: React.FC = () => (
  <InjectTheme vars={brandTokens}>
    <ExampleSequence />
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
      <Composition
        id="GreenhouseDashboard"
        component={ThemedGreenhouseDashboard}
        durationInFrames={300}
        fps={format.fps}
        width={format.width}
        height={format.height}
      />
      <Composition
        id="CriticalAlertCloseup"
        component={ThemedCriticalAlertCloseup}
        durationInFrames={180}
        fps={format.fps}
        width={format.width}
        height={format.height}
      />
      <Composition
        id="ActivityCloseup"
        component={ThemedActivityCloseup}
        durationInFrames={180}
        fps={format.fps}
        width={format.width}
        height={format.height}
      />
      <Composition
        id="FlickerText"
        component={ThemedFlickerText}
        durationInFrames={150}
        fps={format.fps}
        width={format.width}
        height={format.height}
      />
      <Composition
        id="LetterRevealText"
        component={ThemedLetterRevealText}
        durationInFrames={150}
        fps={format.fps}
        width={format.width}
        height={format.height}
      />
      <Composition
        id="FarmFlickerText"
        component={ThemedFarmFlickerText}
        durationInFrames={150}
        fps={format.fps}
        width={format.width}
        height={format.height}
      />
      <Composition
        id="GreenhouseReveal"
        component={ThemedGreenhouseReveal}
        durationInFrames={150}
        fps={format.fps}
        width={format.width}
        height={format.height}
      />
      <Composition
        id="DataPulseText"
        component={ThemedDataPulseText}
        durationInFrames={150}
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
      <Composition
        id="MonetraSequence"
        component={ThemedMonetraSequence}
        durationInFrames={600}
        fps={format.fps}
        width={format.width}
        height={format.height}
      />
      <Composition
        id="SmartWalletCloseup"
        component={ThemedSmartWalletCloseup}
        durationInFrames={240}
        fps={format.fps}
        width={format.width}
        height={format.height}
      />
      <Composition
        id="RevenueChartCloseup"
        component={ThemedRevenueChartCloseup}
        durationInFrames={240}
        fps={format.fps}
        width={format.width}
        height={format.height}
      />
      <Composition
        id="CreditCardCloseup"
        component={ThemedCreditCardCloseup}
        durationInFrames={240}
        fps={format.fps}
        width={format.width}
        height={format.height}
      />
      <Composition
        id="StatCardsCloseup"
        component={ThemedStatCardsCloseup}
        durationInFrames={240}
        fps={format.fps}
        width={format.width}
        height={format.height}
      />
    </>
  );
};
