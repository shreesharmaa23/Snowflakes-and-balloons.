/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SnowflakeParticle, BalloonParticle, SpeedPreset } from '../types';

// Sophisticated corporate-ready palettes for formal styling
export const BALLOON_COLORS = [
  '#2563eb', // Indigo Blue
  '#0d9488', // Deep Sage Teal
  '#d97706', // Warm Amber Gold
  '#dc2626', // Classic Madder Red
  '#7c3aed', // Slate Purple
  '#db2777', // Soft Rose Pink
  '#0284c7', // Steel Blue
];

/**
 * Generates an array of medium-sized snowflakes
 */
export function generateSnowflakes(count: number, speed: SpeedPreset): SnowflakeParticle[] {
  const snowflakes: SnowflakeParticle[] = [];
  
  // Base fall duration corresponding to speed preset
  let baseDuration = 4.0;
  if (speed === 'slow') baseDuration = 6.0;
  if (speed === 'fast') baseDuration = 2.5;

  for (let i = 0; i < count; i++) {
    const id = `snow-${Math.random().toString(36).substring(2, 11)}`;
    const left = Math.random() * 100; // 0 to 100% of viewport
    
    // Medium size snowflakes: strictly in the range of 18px to 26px
    const size = 18 + Math.random() * 8; 
    
    // Stagger start delays so snowflakes continue entering screen dynamically
    // Keep max delay at 2.5s so they have plenty of time to finish transition within 5s cycle
    const delay = Math.random() * 2.5; 
    
    // Slight deviation in duration generates a lifelike parallax depth
    const duration = baseDuration + (Math.random() * 1.2 - 0.6); 
    const opacity = 0.45 + Math.random() * 0.5;
    const swayAmplitude = 12 + Math.random() * 18;

    snowflakes.push({
      id,
      left,
      size,
      delay,
      duration,
      opacity,
      swayAmplitude,
    });
  }

  return snowflakes;
}

/**
 * Generates an array of medium-sized balloons
 */
export function generateBalloons(count: number, speed: SpeedPreset): BalloonParticle[] {
  const balloons: BalloonParticle[] = [];

  // Base float duration corresponding to speed preset
  let baseDuration = 4.5;
  if (speed === 'slow') baseDuration = 6.5;
  if (speed === 'fast') baseDuration = 2.8;

  for (let i = 0; i < count; i++) {
    const id = `balloon-${Math.random().toString(36).substring(2, 11)}`;
    // Keep balloons slightly away from screen margins for a clean presentation
    const left = 5 + Math.random() * 90; 
    
    // Medium sized balloons: width ranges strictly between 38px and 48px
    const width = 38 + Math.random() * 10;
    const height = width * 1.25; // Perfect formal oval aspect ratio
    
    const color = BALLOON_COLORS[Math.floor(Math.random() * BALLOON_COLORS.length)];
    const delay = Math.random() * 2.2; 
    const duration = baseDuration + (Math.random() * 1.4 - 0.7);
    const swayAmplitude = 18 + Math.random() * 22;

    balloons.push({
      id,
      left,
      width,
      height,
      color,
      delay,
      duration,
      swayAmplitude,
    });
  }

  return balloons;
}
