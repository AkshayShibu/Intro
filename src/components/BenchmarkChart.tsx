import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Info } from 'lucide-react';
import type { ProjectVisualization } from '../data/projects';

interface BenchmarkChartProps {
  visualization: ProjectVisualization;
}

export function BenchmarkChart({ visualization }: BenchmarkChartProps) {
  const [kochiView, setKochiView] = useState<'time' | 'speedup'>('time');
  const [regressionView, setRegressionView] = useState<'r2' | 'mae'>('r2');

  if (visualization.kind === 'kochi-benchmark') {
    const serialWidth = kochiView === 'time' ? 100 : (1 / visualization.speedup) * 100;
    const parallelWidth =
      kochiView === 'time'
        ? (visualization.parallel4ThreadsSeconds / visualization.serialSeconds) * 100
        : 100;

    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-[#070B14]/90 p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Recorded Benchmark Comparison
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {visualization.totalQueries.toLocaleString()} route queries · {visualization.graphScaleLabel}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Benchmark metric"
            className="inline-flex rounded-lg bg-slate-200/80 dark:bg-slate-900 p-0.5 border border-slate-300/70 dark:border-slate-800"
          >
            <button
              type="button"
              role="tab"
              aria-selected={kochiView === 'time'}
              onClick={() => setKochiView('time')}
              className={`px-3 py-1 text-xs font-mono rounded-md transition-colors ${
                kochiView === 'time'
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              Time (s)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={kochiView === 'speedup'}
              onClick={() => setKochiView('speedup')}
              className={`px-3 py-1 text-xs font-mono rounded-md transition-colors ${
                kochiView === 'speedup'
                  ? 'bg-violet-600 text-white'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              Speedup (×)
            </button>
          </div>
        </div>

        <div className="space-y-4">
          {/* Serial Dijkstra */}
          <div>
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="font-medium text-slate-700 dark:text-slate-300">
                Serial Dijkstra (1 thread)
              </span>
              <span className="font-mono font-semibold text-slate-800 dark:text-slate-200">
                {kochiView === 'time' ? `~${visualization.serialSeconds}s` : '1.0× baseline'}
              </span>
            </div>
            <div className="h-3.5 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${serialWidth}%` }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
                className="h-full rounded-full bg-slate-500 dark:bg-slate-500"
              />
            </div>
          </div>

          {/* 4-Thread OpenMP */}
          <div>
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="font-medium text-slate-900 dark:text-slate-100">
                OpenMP Multi-Query (4 threads)
              </span>
              <span className="font-mono font-semibold text-blue-600 dark:text-blue-400">
                {kochiView === 'time'
                  ? `~${visualization.parallel4ThreadsSeconds}s`
                  : `~${visualization.speedup}× speedup`}
              </span>
            </div>
            <div className="h-3.5 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${parallelWidth}%` }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
                className="h-full rounded-full bg-gradient-to-r from-blue-500 to-violet-500"
              />
            </div>
          </div>
        </div>

        {/* Verification Pills */}
        <div className="mt-5 pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 text-xs font-medium text-emerald-700 dark:text-emerald-400">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>
              {visualization.verificationMismatches} mismatches across{' '}
              {visualization.verificationQueries}-query verification tests
            </span>
          </div>
          <span className="font-mono text-[11px] px-2.5 py-1 rounded bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
            ~{visualization.speedup}× recorded speedup
          </span>
        </div>

        <p className="mt-3 flex items-start gap-2 text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
          <Info className="h-3.5 w-3.5 mt-0.5 shrink-0 text-slate-400" />
          <span>{visualization.disclaimer}</span>
        </p>
      </div>
    );
  }

  // Regression Comparison (Bike-Sharing Demand Prediction)
  const maxMae = Math.max(...visualization.models.map((m) => m.mae));

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-[#070B14]/90 p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            Model Evaluation ({visualization.datasetRecords.toLocaleString()} Hourly Records)
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {regressionView === 'r2'
              ? 'Coefficient of Determination (R² — higher is better)'
              : 'Mean Absolute Error (MAE — lower is better)'}
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Regression metric"
          className="inline-flex rounded-lg bg-slate-200/80 dark:bg-slate-900 p-0.5 border border-slate-300/70 dark:border-slate-800"
        >
          <button
            type="button"
            role="tab"
            aria-selected={regressionView === 'r2'}
            onClick={() => setRegressionView('r2')}
            className={`px-3 py-1 text-xs font-mono rounded-md transition-colors ${
              regressionView === 'r2'
                ? 'bg-blue-600 text-white'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            R² Score
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={regressionView === 'mae'}
            onClick={() => setRegressionView('mae')}
            className={`px-3 py-1 text-xs font-mono rounded-md transition-colors ${
              regressionView === 'mae'
                ? 'bg-cyan-600 text-white'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            MAE
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {visualization.models.map((model, idx) => {
          const width =
            regressionView === 'r2' ? model.r2 * 100 : (model.mae / maxMae) * 100;
          const isBest = idx === 0;
          return (
            <div key={model.name}>
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="font-medium text-slate-800 dark:text-slate-200">{model.name}</span>
                <span
                  className={`font-mono font-semibold ${
                    isBest ? 'text-blue-600 dark:text-blue-400' : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {regressionView === 'r2' ? `R² ${model.r2}` : `MAE ${model.mae}`}
                </span>
              </div>
              <div className="h-3.5 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${width}%` }}
                  transition={{ duration: 0.45, ease: 'easeOut' }}
                  className={`h-full rounded-full ${
                    isBest
                      ? 'bg-gradient-to-r from-blue-500 to-cyan-400'
                      : 'bg-slate-500 dark:bg-slate-600'
                  }`}
                />
              </div>
            </div>
          );
        })}
      </div>

      <p className="mt-4 flex items-start gap-2 text-[11px] text-slate-500 dark:text-slate-400">
        <Info className="h-3.5 w-3.5 mt-0.5 shrink-0 text-slate-400" />
        <span>{visualization.disclaimer}</span>
      </p>
    </div>
  );
}
