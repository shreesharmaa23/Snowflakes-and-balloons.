/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type SimulationEffect = 'snowflakes' | 'balloons' | null;

export type WindDirection = 'none' | 'east' | 'west';

export type SpeedPreset = 'slow' | 'standard' | 'fast';

export interface SnowflakeParticle {
  id: string;
  left: number; // 0 to 100 percentage
  size: number; // diameter in px
  delay: number; // delayed start in seconds
  duration: number; // velocity duration in seconds
  opacity: number; // standard visibility alpha
  swayAmplitude: number; // amplitude of horizontal sways
}

export interface BalloonParticle {
  id: string;
  left: number; // 0 to 100 percentage
  width: number; // balloon width in px
  height: number; // balloon height in px
  color: string; // solid custom hex code
  delay: number; // delayed start in seconds
  duration: number; // velocity duration in seconds
  swayAmplitude: number; // swing range
}
