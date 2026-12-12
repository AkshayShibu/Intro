import { useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, GitBranch, Network } from 'lucide-react';

type Mode = 'routing' | 'ml';

const graphNodes = [
  { id: 'n1', x: 58, y: 74, label: 'SRC' },
  { id: 'n2', x: 146, y: 44 },
  { id: 'n3', x: 158, y: 122 },
  { id: 'n4', x: 244, y: 66 },
  { id: 'n5', x: 256, y: 152 },
  { id: 'n6', x: 342, y: 98, label: 'DST' },
];

const graphEdges: Array<[number, number, boolean]> = [
  [0, 1, true],
  [0, 2, false],
  [1, 2, false],
  [1, 3, true],
  [2, 4, false],
  [3, 4, false],
  [3, 5, true],
  [4, 5, false],
];

export function HeroVisual() {
  const [mode, setMode] = useState<Mode>('routing');

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.15, ease: 'easeOut' }}
      className="relative rounded-2xl surface-card p-5 sm:p-6 shadow-2xl shadow-blue-950/10 dark:shadow-blue-950/30"
    >
      {/* Header bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-200/80 dark:border-slate-800/80">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-blue-500 animate-pulse" aria-hidden="true" />
          <span className="font-mono text-xs text-slate-600 dark:text-slate-300">
            system.topology // {mode === 'routing' ? 'parallel-dijkstra' : 'ann-inference'}
          </span>
        </div>
        <div
          role="tablist"
          aria-label="Technical visual mode"
          className="inline-flex rounded-lg bg-slate-100 dark:bg-slate-900/90 p-0.5 border border-slate-200 dark:border-slate-800"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'routing'}
            onClick={() => setMode('routing')}
            className={`px-2.5 py-1 text-[11px] font-mono rounded-md transition-colors ${
              mode === 'routing'
                ? 'bg-blue-600 text-white'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            Graph Routing
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'ml'}
            onClick={() => setMode('ml')}
            className={`px-2.5 py-1 text-[11px] font-mono rounded-md transition-colors ${
              mode === 'ml'
                ? 'bg-violet-600 text-white'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            ML Pipeline
          </button>
        </div>
      </div>

      {/* Interactive SVG Canvas */}
      <div className="mt-4 rounded-xl bg-slate-950/95 border border-slate-800/90 p-4 overflow-hidden">
        {mode === 'routing' ? (
          <svg
            viewBox="0 0 400 196"
            className="w-full h-48"
            role="img"
            aria-label="Abstract shortest-path graph visualization"
          >
            <defs>
              <linearGradient id="routeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#3B82F6" />
                <stop offset="100%" stopColor="#8B5CF6" />
              </linearGradient>
            </defs>

            {graphEdges.map(([fromIdx, toIdx, isShortest], idx) => {
              const from = graphNodes[fromIdx];
              const to = graphNodes[toIdx];
              return (
                <g key={idx}>
                  <line
                    x1={from.x}
                    y1={from.y}
                    x2={to.x}
                    y2={to.y}
                    stroke={isShortest ? 'url(#routeGrad)' : '#1E293B'}
                    strokeWidth={isShortest ? 2.8 : 1.5}
                    strokeDasharray={isShortest ? undefined : '4 4'}
                  />
                  {isShortest && (
                    <motion.circle
                      r="3.2"
                      fill="#60A5FA"
                      initial={{ cx: from.x, cy: from.y, opacity: 0.9 }}
                      animate={{ cx: [from.x, to.x], cy: [from.y, to.y] }}
                      transition={{
                        duration: 1.8,
                        repeat: Infinity,
                        delay: idx * 0.25,
                        ease: 'easeInOut',
                      }}
                    />
                  )}
                </g>
              );
            })}

            {graphNodes.map((node) => {
              const isTerminal = Boolean(node.label);
              return (
                <g key={node.id}>
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={isTerminal ? 11 : 7}
                    fill="#0F172A"
                    stroke={isTerminal ? '#60A5FA' : '#475569'}
                    strokeWidth={isTerminal ? 2.2 : 1.5}
                  />
                  {node.label && (
                    <text
                      x={node.x}
                      y={node.y + 3.5}
                      textAnchor="middle"
                      fill="#E2E8F0"
                      fontSize="7.5"
                      fontFamily="monospace"
                      fontWeight="700"
                    >
                      {node.label}
                    </text>
                  )}
                </g>
              );
            })}

            <text x="16" y="182" fill="#94A3B8" fontSize="10" fontFamily="monospace">
              OpenMP Multi-Query · Serial 0.797s → 4-Thread 0.195s (~4.1x)
            </text>
          </svg>
        ) : (
          <svg
            viewBox="0 0 400 196"
            className="w-full h-48"
            role="img"
            aria-label="Abstract neural inference pipeline visualization"
          >
            {/* Input -> Hidden -> Output layers */}
            {[42, 82, 122, 152].map((y1, i) =>
              [56, 100, 144].map((y2, j) => (
                <line
                  key={`l1-${i}-${j}`}
                  x1="76"
                  y1={y1}
                  x2="196"
                  y2={y2}
                  stroke="#1E293B"
                  strokeWidth="1.3"
                />
              ))
            )}
            {[56, 100, 144].map((y1, i) =>
              [76, 124].map((y2, j) => (
                <line
                  key={`l2-${i}-${j}`}
                  x1="196"
                  y1={y1}
                  x2="316"
                  y2={y2}
                  stroke="#312E81"
                  strokeWidth="1.5"
                />
              ))
            )}

            <motion.circle
              r="3.2"
              fill="#A78BFA"
              animate={{ cx: [76, 196, 316], cy: [82, 100, 76] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.circle
              r="3.2"
              fill="#38BDF8"
              animate={{ cx: [76, 196, 316], cy: [122, 56, 124] }}
              transition={{ duration: 2.4, repeat: Infinity, delay: 0.7, ease: 'easeInOut' }}
            />

            {[42, 82, 122, 152].map((y, i) => (
              <circle
                key={`in-${i}`}
                cx="76"
                cy={y}
                r="7"
                fill="#0F172A"
                stroke="#3B82F6"
                strokeWidth="1.8"
              />
            ))}
            {[56, 100, 144].map((y, i) => (
              <circle
                key={`hid-${i}`}
                cx="196"
                cy={y}
                r="8"
                fill="#0F172A"
                stroke="#8B5CF6"
                strokeWidth="1.8"
              />
            ))}
            {[76, 124].map((y, i) => (
              <circle
                key={`out-${i}`}
                cx="316"
                cy={y}
                r="9"
                fill="#0F172A"
                stroke="#22D3EE"
                strokeWidth="2"
              />
            ))}

            <text x="44" y="20" fill="#94A3B8" fontSize="9.5" fontFamily="monospace">
              22 Features
            </text>
            <text x="168" y="20" fill="#94A3B8" fontSize="9.5" fontFamily="monospace">
              ANN Layers
            </text>
            <text x="284" y="20" fill="#94A3B8" fontSize="9.5" fontFamily="monospace">
              Flask API
            </text>
            <text x="16" y="182" fill="#94A3B8" fontSize="10" fontFamily="monospace">
              Feature Scaling → TensorFlow Inference → Confidence Score
            </text>
          </svg>
        )}
      </div>

      {/* Technical Focus Cards */}
      <div className="mt-4 grid grid-cols-3 gap-2.5">
        <div className="rounded-xl bg-slate-100/80 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800/80 p-3">
          <GitBranch className="h-4 w-4 text-blue-500 mb-1.5" />
          <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">Backend</div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400">Django · Flask</div>
        </div>
        <div className="rounded-xl bg-slate-100/80 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800/80 p-3">
          <Cpu className="h-4 w-4 text-violet-500 mb-1.5" />
          <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">Parallel</div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400">C++ · OpenMP</div>
        </div>
        <div className="rounded-xl bg-slate-100/80 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800/80 p-3">
          <Network className="h-4 w-4 text-cyan-500 mb-1.5" />
          <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">AI / ML</div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400">TensorFlow · Sklearn</div>
        </div>
      </div>
    </motion.div>
  );
}
