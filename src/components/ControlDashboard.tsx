/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Snowflake, Wind, Gauge, Layers, Activity, CalendarSync, ArrowUpCircle } from 'lucide-react';
import { SimulationEffect, WindDirection, SpeedPreset } from '../types';

interface Props {
  activeEffect: SimulationEffect;
  countdown: number;
  onTriggerEffect: (effect: 'snowflakes' | 'balloons') => void;
  windDirection: WindDirection;
  setWindDirection: (wind: WindDirection) => void;
  speedPreset: SpeedPreset;
  setSpeedPreset: (speed: SpeedPreset) => void;
  density: number;
  setDensity: (density: number) => void;
  particleCount: number;
}

export function ControlDashboard({
  activeEffect,
  countdown,
  onTriggerEffect,
  windDirection,
  setWindDirection,
  speedPreset,
  setSpeedPreset,
  density,
  setDensity,
  particleCount,
}: Props) {
  // Simple percentage calculation for the formal active countdown loader bar 
  const progressPercent = (countdown / 5.0) * 100;

  return (
    <div className="w-full max-w-xl bg-white/90 backdrop-blur-md border border-slate-200 shadow-xl rounded-2xl overflow-hidden transition-all duration-300">
      {/* Dashboard Top Accent Header */}
      <div className="bg-slate-900 px-6 py-5 text-white flex justify-between items-center border-b border-slate-800">
        <div>
          <span className="text-[10px] font-mono tracking-[0.2em] text-indigo-400 uppercase font-semibold">
            Atmo-Simulation Suite v2.4
          </span>
          <h2 className="font-display text-xl font-bold tracking-tight text-white mt-1">
            Display Engine Panel
          </h2>
        </div>
        <div className="flex items-center gap-2">
          {activeEffect ? (
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 animate-pulse">
              ● ACTIVE
            </span>
          ) : (
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium font-mono bg-slate-500/10 text-slate-400 border border-slate-700/30">
              ● STANDBY
            </span>
          )}
        </div>
      </div>

      {/* Primary Trigger Controls */}
      <div className="p-6 border-b border-slate-100 bg-slate-50/50">
        <label className="text-xs font-mono font-bold tracking-wider text-slate-400 uppercase block mb-3">
          Select Visual Generator
        </label>
        
        <div className="grid grid-cols-2 gap-4">
          {/* Snowflakes Trigger Button */}
          <button
            id="trigger-snowflakes-btn"
            onClick={() => onTriggerEffect('snowflakes')}
            className={`relative overflow-hidden group flex flex-col items-center justify-center p-5 rounded-xl border text-left transition-all duration-300 cursor-pointer ${
              activeEffect === 'snowflakes'
                ? 'bg-indigo-50 border-indigo-300 text-indigo-950 shadow-md shadow-indigo-100'
                : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-850 shadow-sm'
            }`}
          >
            {/* Visual element feedback */}
            <div className={`p-3 rounded-lg mb-2 transition-all duration-300 ${
              activeEffect === 'snowflakes' 
                ? 'bg-indigo-600 text-white rotate-45' 
                : 'bg-indigo-50 text-indigo-600 group-hover:scale-110'
            }`}>
              <Snowflake className="w-5 h-5" />
            </div>
            <span className="font-display font-semibold text-sm">Snowflakes</span>
            <span className="text-[10px] text-slate-400 mt-1 uppercase font-mono tracking-wider">
              Medium Fall
            </span>
            
            {/* Countdown Micro Slider for Snowflake button */}
            {activeEffect === 'snowflakes' && (
              <div className="absolute bottom-0 left-0 h-1 bg-indigo-500 transition-all duration-100" style={{ width: `${progressPercent}%` }} />
            )}
          </button>

          {/* Balloons Trigger Button */}
          <button
            id="trigger-balloons-btn"
            onClick={() => onTriggerEffect('balloons')}
            className={`relative overflow-hidden group flex flex-col items-center justify-center p-5 rounded-xl border text-left transition-all duration-300 cursor-pointer ${
              activeEffect === 'balloons'
                ? 'bg-pink-50 border-pink-300 text-pink-950 shadow-md shadow-pink-100'
                : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-850 shadow-sm'
            }`}
          >
            <div className={`p-3 rounded-lg mb-2 transition-all duration-300 ${
              activeEffect === 'balloons' 
                ? 'bg-pink-600 text-white -translate-y-1' 
                : 'bg-pink-50 text-pink-600 group-hover:scale-110'
            }`}>
              <ArrowUpCircle className="w-5 h-5" />
            </div>
            <span className="font-display font-semibold text-sm">Balloons</span>
            <span className="text-[10px] text-slate-400 mt-1 uppercase font-mono tracking-wider">
              Medium Rise
            </span>

            {/* Countdown Micro Slider for Balloon button */}
            {activeEffect === 'balloons' && (
              <div className="absolute bottom-0 left-0 h-1 bg-pink-500 transition-all duration-100" style={{ width: `${progressPercent}%` }} />
            )}
          </button>
        </div>
      </div>

      {/* Environmental & Fluid Physics Configuration */}
      <div className="p-6 space-y-5">
        <label className="text-xs font-mono font-bold tracking-wider text-slate-400 uppercase block mb-1">
          Fluid Simulation Variables (Next Spawn)
        </label>

        {/* Wind Vector Direction */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-xs font-medium text-slate-600 flex items-center gap-1.5">
              <Wind className="w-3.5 h-3.5 text-slate-400" />
              Wind Vector Offset
            </span>
            <span className="text-[11px] font-mono font-medium text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded capitalize">
              {windDirection === 'none' ? 'No Wind' : windDirection === 'east' ? 'East Drift' : 'West Drift'}
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {(['west', 'none', 'east'] as WindDirection[]).map((dir) => (
              <button
                key={dir}
                onClick={() => setWindDirection(dir)}
                className={`text-xs font-medium py-2 px-3 rounded-lg border transition-all cursor-pointer ${
                  windDirection === dir
                    ? 'border-slate-800 bg-slate-900 text-white shadow-sm'
                    : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-600'
                }`}
              >
                {dir === 'none' ? 'Neutral' : dir === 'east' ? 'East Breeze ➔' : '⬳ West Breeze'}
              </button>
            ))}
          </div>
        </div>

        {/* Physics Speed Vector */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-xs font-medium text-slate-600 flex items-center gap-1.5">
              <Gauge className="w-3.5 h-3.5 text-slate-400" />
              Velocity / Gravity
            </span>
            <span className="text-[11px] font-mono font-medium text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded capitalize">
              {speedPreset === 'slow' ? 'Gentle Parallax' : speedPreset === 'standard' ? 'Standard Physics' : 'Rapid Fluid'}
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {(['slow', 'standard', 'fast'] as SpeedPreset[]).map((preset) => (
              <button
                key={preset}
                onClick={() => setSpeedPreset(preset)}
                className={`text-xs font-medium py-2 px-3 rounded-lg border transition-all cursor-pointer ${
                  speedPreset === preset
                    ? 'border-slate-800 bg-slate-900 text-white shadow-sm'
                    : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-600'
                }`}
              >
                {preset === 'slow' ? 'Gentle' : preset === 'standard' ? 'Normal' : 'Accelerated'}
              </button>
            ))}
          </div>
        </div>

        {/* Particle Volume density slider */}
        <div className="space-y-2 pt-1">
          <div className="flex justify-between items-center">
            <span className="text-xs font-medium text-slate-600 flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-slate-400" />
              Particle Density volume
            </span>
            <span className="text-xs font-mono font-semibold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">
              {density} Particles
            </span>
          </div>
          <input
            type="range"
            min="10"
            max="80"
            step="5"
            value={density}
            onChange={(e) => setDensity(parseInt(e.target.value))}
            className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-slate-900"
          />
          <div className="flex justify-between text-[10px] font-mono text-slate-400">
            <span>Sparse (10)</span>
            <span>Balanced (35)</span>
            <span>Dense (80)</span>
          </div>
        </div>
      </div>

      {/* Interactive Logs & Metrics Footer */}
      <div className="bg-slate-50 px-6 py-4 border-t border-slate-100 flex justify-between items-center text-xs font-mono text-slate-500">
        <div className="flex items-center gap-2">
          <Activity className="w-3.5 h-3.5 text-slate-400" />
          <span>Active: {particleCount > 0 ? `${particleCount} nodes` : '0 instances'}</span>
        </div>
        <div className="flex items-center gap-1.5 text-slate-400">
          <CalendarSync className="w-3.5 h-3.5" />
          <span>Timer: {countdown > 0 ? `${countdown.toFixed(1)}s` : '0.0s idle'}</span>
        </div>
      </div>
    </div>
  );
}
