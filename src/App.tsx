/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { SimulationEffect, WindDirection, SpeedPreset, SnowflakeParticle, BalloonParticle } from './types';
import { generateSnowflakes, generateBalloons } from './utils/particleGenerator';
import { ControlDashboard } from './components/ControlDashboard';
import { SnowflakeRenderer } from './components/SnowflakeRenderer';
import { BalloonRenderer } from './components/BalloonRenderer';
import { AnimatePresence, motion } from 'motion/react';
import { 
  Cpu, 
  Info, 
  RotateCcw, 
  Layers, 
  Terminal, 
  ShieldAlert, 
  Globe2, 
  HelpCircle 
} from 'lucide-react';

interface LogMessage {
  id: string;
  timestamp: string;
  message: string;
  type: 'info' | 'success' | 'warn';
}

export default function App() {
  const [activeEffect, setActiveEffect] = useState<SimulationEffect>(null);
  const [countdown, setCountdown] = useState<number>(0);
  
  const [windDirection, setWindDirection] = useState<WindDirection>('none');
  const [speedPreset, setSpeedPreset] = useState<SpeedPreset>('standard');
  const [density, setDensity] = useState<number>(35);

  const [snowflakes, setSnowflakes] = useState<SnowflakeParticle[]>([]);
  const [balloons, setBalloons] = useState<BalloonParticle[]>([]);
  const [logs, setLogs] = useState<LogMessage[]>([
    {
      id: 'init-1',
      timestamp: new Date().toLocaleTimeString(),
      message: 'Aether Fluid Simulation Engine loaded standard physics drivers.',
      type: 'info',
    },
    {
      id: 'init-2',
      timestamp: new Date().toLocaleTimeString(),
      message: 'Core GPU render threads online. Waiting for user payload...',
      type: 'success',
    },
  ]);

  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const startTimestampRef = useRef<number>(0);

  // Append new system logs dynamically based on real interactions
  const logSystem = (message: string, type: 'info' | 'success' | 'warn' = 'info') => {
    const timestamp = new Date().toLocaleTimeString();
    setLogs((prev) => [
      { id: Math.random().toString(36).substr(2, 9), timestamp, message, type },
      ...prev.slice(0, 8), // Keep only last 9 logs to prevent scrolling leaks
    ]);
  };

  // Main trigger callback
  const handleTriggerEffect = (effect: 'snowflakes' | 'balloons') => {
    // Stop any active countdown cycles
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    // Immediately flush outstanding states to guarantee accurate 5-second lifespan
    setSnowflakes([]);
    setBalloons([]);

    setActiveEffect(effect);
    setCountdown(5.0);
    startTimestampRef.current = Date.now();

    const particlesCount = density;
    const speedMessage = speedPreset === 'slow' ? 'Gentle Parallax' : speedPreset === 'standard' ? 'Standard gravity' : 'Accelerated velocity';
    const windMessage = windDirection === 'none' ? 'zero wind resist' : `${windDirection} drift`;

    if (effect === 'snowflakes') {
      logSystem(`Dispatched Cryo-precipitation grid. Nodes: ${particlesCount}. Speed: ${speedMessage}. Wind: ${windMessage}.`, 'success');
      const generated = generateSnowflakes(particlesCount, speedPreset);
      setSnowflakes(generated);
    } else {
      logSystem(`Inflated Latex-Buoyancy grid. Nodes: ${particlesCount}. Speed: ${speedMessage}. Wind: ${windMessage}.`, 'success');
      const generated = generateBalloons(particlesCount, speedPreset);
      setBalloons(generated);
    }

    // Precise high-frequency frame delta updates (every 40ms) for professional millisecond loaders
    intervalRef.current = setInterval(() => {
      const elapsed = (Date.now() - startTimestampRef.current) / 1000;
      const remaining = Math.max(0, 5.0 - elapsed);
      setCountdown(remaining);

      if (remaining <= 0) {
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
        }
        setActiveEffect(null);
        setSnowflakes([]);
        setBalloons([]);
        logSystem('Atmospheric event safely complete. Discharging particle grid.', 'info');
      }
    }, 40);
  };

  // Clear system states completely
  const handleResetSim = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    setActiveEffect(null);
    setCountdown(0);
    setSnowflakes([]);
    setBalloons([]);
    logSystem('Simulation aborted manually. Restoring standby drivers.', 'warn');
  };

  // Clean timers on exit
  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const totalActiveParticles = activeEffect === 'snowflakes' ? snowflakes.length : activeEffect === 'balloons' ? balloons.length : 0;

  return (
    <div className="relative min-h-screen bg-[#f8fafc] text-slate-800 flex flex-col justify-between overflow-hidden antialiased">
      
      {/* Background Architectural Grid Accent */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_80%,transparent_100%)] opacity-35 z-0 pointer-events-none" />

      {/* Decorative Top Air Quality / System Ambient Strip */}
      <div className="bg-slate-950 text-slate-400 text-[10px] font-mono tracking-widest uppercase py-2 px-6 flex justify-between items-center border-b border-slate-900 z-10 select-none">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping" />
          <span>System Cluster: Online & Secured</span>
        </div>
        <div className="hidden md:flex gap-6">
          <span>CO2 level: 382 ppm</span>
          <span>Ambient Temp: 21.4°C</span>
          <span>Humidity: 44.5%</span>
        </div>
        <span>Local Time: {new Date().toLocaleTimeString()}</span>
      </div>

      {/* Primary Header Segment */}
      <header className="py-6 px-6 max-w-7xl mx-auto w-full flex flex-col sm:flex-row justify-between items-center gap-4 border-b border-slate-100 z-10 select-none">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-slate-900 text-white rounded-xl shadow-md border border-slate-800">
            <Cpu className="w-5 h-5 text-indigo-400" />
          </div>
          <div>
            <h1 className="font-display font-extrabold text-lg tracking-tight uppercase text-slate-900">
              Aether Dynamics
            </h1>
            <p className="text-xs text-slate-500 font-medium">Fluid Particle Simulations Lab</p>
          </div>
        </div>

        {/* Diagnostic Metadata Block */}
        <div className="flex items-center gap-3 bg-white/70 backdrop-blur border border-slate-200/55 px-4 py-2 rounded-xl text-xs font-mono text-slate-500 shadow-sm">
          <Globe2 className="w-3.5 h-3.5 text-slate-400" />
          <span>Display Platform Ingress</span>
          <span className="text-slate-350">•</span>
          <span className="text-indigo-600 font-semibold">Ready</span>
        </div>
      </header>

      {/* Main Structural Layout (Bento Grid) */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start z-10 relative">
        
        {/* LEFT COLUMN: Controls Panel (Spans 7 blocks on desktop) */}
        <section className="lg:col-span-7 flex justify-center w-full">
          <ControlDashboard
            activeEffect={activeEffect}
            countdown={countdown}
            onTriggerEffect={handleTriggerEffect}
            windDirection={windDirection}
            setWindDirection={setWindDirection}
            speedPreset={speedPreset}
            setSpeedPreset={setSpeedPreset}
            density={density}
            setDensity={setDensity}
            particleCount={totalActiveParticles}
          />
        </section>

        {/* RIGHT COLUMN: Diagnostic Stats and Telemetry Logger (Spans 5 blocks) */}
        <section className="lg:col-span-5 space-y-6 w-full select-none">
          
          {/* Simulation Insights Informational Block */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-md">
            <h3 className="font-display font-bold text-sm text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-3 mb-4">
              <Info className="w-4 h-4 text-slate-500" />
              Dynamic Modelling Details
            </h3>
            
            <div className="space-y-3 text-xs text-slate-600 leading-relaxed">
              <p>
                This physics module utilizes a responsive, high-performance canvas engine to process 
                buoyancy and gravitational vectors within a localized environment.
              </p>
              
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="bg-indigo-50/50 rounded-lg p-3 border border-indigo-100/40">
                  <span className="font-semibold text-indigo-950 block">❄ Cryo-Presets</span>
                  <span className="text-[11px] text-indigo-800 mt-1 block">
                    Simulates dendritic crystallization falling down subject to standard gravity.
                  </span>
                </div>
                <div className="bg-pink-50/50 rounded-lg p-3 border border-pink-100/40">
                  <span className="font-semibold text-pink-950 block">🎈 Air-Latex Presets</span>
                  <span className="text-[11px] text-pink-800 mt-1 block">
                    Integrates gas expansion and standard buoyant lift pushing balloons up.
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Real-time Logger System */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg text-slate-300 font-mono text-xs">
            <div className="flex justify-between items-center border-b border-slate-800 pb-3 mb-3">
              <span className="font-bold flex items-center gap-2 text-slate-200 text-[11px] tracking-wider uppercase">
                <Terminal className="w-4 h-4 text-emerald-400" />
                Live Physics Telemetry
              </span>
              <button
                _id="reset-simulation-btn"
                onClick={handleResetSim}
                disabled={!activeEffect}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded text-[10px] font-semibold tracking-wide uppercase transition-all border ${
                  activeEffect 
                    ? 'bg-slate-800 hover:bg-red-950/40 border-slate-700 text-slate-200 hover:text-red-400 cursor-pointer'
                    : 'bg-slate-950 border-slate-900 text-slate-600 cursor-not-allowed'
                }`}
              >
                <RotateCcw className="w-3 h-3" />
                Abort
              </button>
            </div>

            {/* List of active simulation logs */}
            <div className="space-y-2 max-h-[145px] overflow-y-auto pr-1">
              {logs.map((log) => (
                <div key={log.id} className="leading-5 flex items-start gap-2 border-b border-slate-800/20 pb-1 last:border-0">
                  <span className="text-slate-500 font-light select-none">[{log.timestamp}]</span>
                  <span className={
                    log.type === 'success' ? 'text-emerald-400' :
                    log.type === 'warn' ? 'text-rose-400 font-semibold' : 'text-slate-300'
                  }>
                    {log.message}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Floating Passive Simulation Overlays */}
      <AnimatePresence>
        {activeEffect === 'snowflakes' && (
          <motion.div
            key="snowflakes-system"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.5 } }}
          >
            <SnowflakeRenderer particles={snowflakes} windDirection={windDirection} />
          </motion.div>
        )}
        {activeEffect === 'balloons' && (
          <motion.div
            key="balloons-system"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.5 } }}
          >
            <BalloonRenderer particles={balloons} windDirection={windDirection} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Footer Section */}
      <footer className="py-6 border-t border-slate-200 bg-white/50 backdrop-blur-md text-center text-xs text-slate-400 select-none z-10">
        <p className="font-mono text-[10px] tracking-widest uppercase">
          Aether Physics Systems © 2026. Certified Formal Engineering Console.
        </p>
      </footer>
    </div>
  );
}

