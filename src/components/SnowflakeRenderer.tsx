/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Snowflake } from 'lucide-react';
import { SnowflakeParticle, WindDirection } from '../types';

interface Props {
  particles: SnowflakeParticle[];
  windDirection: WindDirection;
}

export function SnowflakeRenderer({ particles, windDirection }: Props) {
  return (
    <div className="fixed inset-0 pointer-events-none z-40 overflow-hidden select-none">
      {particles.map((p) => {
        // Compute horizontal wind displacement values
        let windOffset = 0;
        if (windDirection === 'east') windOffset = 220;
        if (windDirection === 'west') windOffset = -220;

        return (
          <motion.div
            key={p.id}
            initial={{ 
              y: '-10vh', 
              x: 0, 
              opacity: 0,
              rotate: 0 
            }}
            animate={{
              y: '110vh',
              x: [
                -p.swayAmplitude, 
                p.swayAmplitude + windOffset / 3, 
                -p.swayAmplitude / 2 + windOffset / 1.5, 
                p.swayAmplitude / 2 + windOffset,
                windOffset
              ],
              opacity: [0, p.opacity, p.opacity, p.opacity, 0],
              rotate: [0, 90, 180, 270, 360],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              ease: "linear",
              repeat: 0,
            }}
            className="absolute"
            style={{
              left: `${p.left}%`,
              width: p.size,
              height: p.size,
            }}
          >
            <Snowflake 
              className="text-slate-100 drop-shadow-[0_2px_4px_rgba(255,255,255,0.45)] stroke-[1.25]"
              style={{ width: p.size, height: p.size }}
            />
          </motion.div>
        );
      })}
    </div>
  );
}
