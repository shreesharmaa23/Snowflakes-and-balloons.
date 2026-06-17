/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { BalloonParticle, WindDirection } from '../types';

interface Props {
  particles: BalloonParticle[];
  windDirection: WindDirection;
}

export function BalloonRenderer({ particles, windDirection }: Props) {
  return (
    <div className="fixed inset-0 pointer-events-none z-40 overflow-hidden select-none">
      {particles.map((p) => {
        // Compute horizontal wind displacement values
        let windOffset = 0;
        if (windDirection === 'east') windOffset = 180;
        if (windDirection === 'west') windOffset = -180;

        return (
          <motion.div
            key={p.id}
            initial={{ 
              y: '110vh', 
              x: 0, 
              opacity: 0,
              rotate: 0 
            }}
            animate={{
              y: '-25vh',
              x: [
                -p.swayAmplitude, 
                p.swayAmplitude + windOffset / 3, 
                -p.swayAmplitude / 2 + windOffset / 1.5, 
                p.swayAmplitude / 2 + windOffset,
                windOffset
              ],
              opacity: [0, 0.95, 1, 1, 0.85, 0],
              rotate: [
                -6 + windOffset / 35, 
                6 + windOffset / 35, 
                -4 + windOffset / 22, 
                4 + windOffset / 22, 
                -5 + windOffset / 18
              ],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              ease: "easeOut",
              repeat: 0,
            }}
            className="absolute animate-pulse-slow"
            style={{
              left: `${p.left}%`,
              width: p.width,
              height: p.height + 60, // Account for string space
            }}
          >
            <div className="relative w-full h-full">
              {/* Balloon main body vector */}
              <svg 
                viewBox="0 0 40 50" 
                className="w-full" 
                style={{ height: p.height }}
              >
                {/* Visual shadow and outline definitions */}
                <defs>
                  <filter id={`balloon-glow-${p.id}`} x="-15%" y="-15%" width="130%" height="130%">
                    <feDropShadow dx="0" dy="5" stdDeviation="3.5" floodColor="#0f172a" floodOpacity="0.14" />
                  </filter>
                </defs>
                
                {/* Main 3D spherical body */}
                <ellipse 
                  cx="20" 
                  cy="22" 
                  rx="16" 
                  ry="20" 
                  fill={p.color} 
                  filter={`url(#balloon-glow-${p.id})`}
                />
                
                {/* Secondary 3D diffuse sheen mapping */}
                <ellipse 
                  cx="14" 
                  cy="14" 
                  rx="4.5" 
                  ry="7.5" 
                  fill="rgba(255, 255, 255, 0.38)" 
                  transform="rotate(-15 14 14)" 
                />
                
                {/* Specular pinpoint spotlight reflection */}
                <circle
                  cx="12"
                  cy="11"
                  r="2"
                  fill="rgba(255, 255, 255, 0.65)"
                />
                
                {/* Elegant polygon string knot */}
                <polygon 
                  points="18,42 22,42 20,39" 
                  fill={p.color} 
                />
              </svg>

              {/* Physical cord hanging below the structural knot */}
              <svg 
                className="absolute left-1/2 -translate-x-1/2 overflow-visible"
                style={{ 
                  top: `${p.height - 2}px`, 
                  width: '20px', 
                  height: '50px' 
                }}
              >
                <path
                  d="M10,0 Q6,12 14,24 T10,48"
                  fill="none"
                  stroke="#334155"
                  strokeWidth="1.25"
                  strokeOpacity="0.4"
                />
              </svg>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
